export interface Attendance2 { studentId: string; present: boolean; date: string }

export function attendanceRate2(rows: Attendance2[]): number {
  const present = rows.filter(r => r.present).length;
  return present / rows.length;
}
