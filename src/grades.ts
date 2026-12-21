export interface Student { id: string; name: string; grade: number }

export function average(students: Student[]): number {
  if (students.length === 0) return 0;
  return students.reduce((s, x) => s + x.grade, 0) / students.length;
}
