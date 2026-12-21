export interface Attendance1 { studentId: string; present: boolean; date: string }

export function attendanceRate1(rows: Attendance1[]): number {
  const present = rows.filter(r => r.present).length;
  return present / rows.length;
}
