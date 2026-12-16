import { procedures, type Answers, type Procedure } from "@/data/procedures";

// 回答に合う手続きだけを台帳から選ぶ
export function selectProcedures(answers: Answers): Procedure[] {
  return procedures.filter(
    (procedure) => !procedure.showIf || procedure.showIf(answers),
  );
}

// 引っ越し日に日数を足して、期限の日付を文字にする
// 例: ("2027-03-25", 14) → "4月8日(木)"
export function formatDueDate(moveDate: string, dueDays: number): string {
  const [year, month, day] = moveDate.split("-").map(Number);
  const due = new Date(year, month - 1, day + dueDays);
  return due.toLocaleDateString("ja-JP", {
    month: "long",
    day: "numeric",
    weekday: "short",
  });
}
