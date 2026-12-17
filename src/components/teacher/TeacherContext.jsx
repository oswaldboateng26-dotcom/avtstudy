import { createContext, useContext } from "react";

const TeacherContext = createContext(null);

/** The teacher account resolved once by the layout, shared with every screen under it. */
export function TeacherProvider({ value, children }) {
  return <TeacherContext.Provider value={value}>{children}</TeacherContext.Provider>;
}

export function useTeacher() {
  const value = useContext(TeacherContext);
  if (!value) throw new Error("useTeacher must be used inside the teacher layout");
  return value;
}