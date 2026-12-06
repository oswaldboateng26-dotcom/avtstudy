import { useQuery } from "@tanstack/react-query";
import { base44 } from "@/api/base44Client";
import { useAuth } from "@/lib/AuthContext";
import { asItems } from "@/lib/study";

export function useStudy() {
  const { user, isLoadingAuth } = useAuth();

  const query = useQuery({
    queryKey: ["study", user?.id],
    enabled: !!user && !isLoadingAuth,
    queryFn: async () => {
      const [profilePage, enrolmentPage] = await Promise.all([
        base44.entities.StudentProfile.filter({ user_id: user.id }, { limit: 1 }),
        base44.entities.Enrolment.filter({ user_id: user.id }, { sort: "created_date", limit: 50 }),
      ]);
      return {
        profile: asItems(profilePage)[0] || null,
        enrolments: asItems(enrolmentPage),
      };
    },
  });

  return {
    ...query,
    user,
    profile: query.data?.profile || null,
    enrolments: query.data?.enrolments || [],
  };
}

export function useCatalogue() {
  return useQuery({
    queryKey: ["catalogue"],
    staleTime: 1000 * 60 * 10,
    queryFn: async () => {
      const [subjectPage, specPage] = await Promise.all([
        base44.entities.Subject.list({ sort: "sort_order", limit: 400 }),
        base44.entities.Specification.list({ limit: 400 }),
      ]);
      const subjects = asItems(subjectPage);
      const specifications = asItems(specPage);
      const specsBySubject = {};
      specifications.forEach((s) => {
        if (!specsBySubject[s.subject_id]) specsBySubject[s.subject_id] = [];
        specsBySubject[s.subject_id].push(s);
      });
      Object.values(specsBySubject).forEach((list) =>
        list.sort((a, b) => (a.awarding_body + a.code).localeCompare(b.awarding_body + b.code)),
      );
      return { subjects, specifications, specsBySubject };
    },
  });
}