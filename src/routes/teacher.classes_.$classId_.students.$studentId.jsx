import { createFileRoute } from "@tanstack/react-router";
import StudentProgressView from "@/components/teacher/StudentProgressView";

export const Route = createFileRoute("/teacher/classes_/$classId_/students/$studentId")({
  component: StudentProgressPage,
});

function StudentProgressPage() {
  const { classId, studentId } = Route.useParams();
  return <StudentProgressView classId={classId} studentId={studentId} />;
}