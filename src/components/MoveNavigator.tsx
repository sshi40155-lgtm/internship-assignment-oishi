"use client";

import { useState } from "react";
import type { Answers, Procedure } from "@/data/procedures";
import { formatDueDate, selectProcedures } from "@/lib/selectProcedures";
import { loadData, saveData, type SavedData } from "@/lib/storage";

const questions: { key: Exclude<keyof Answers, "moveDate">; label: string }[] = [
  { key: "otherCity", label: "今とは別の市区町村へ引っ越す" },
  { key: "hasMyNumberCard", label: "マイナンバーカードを持っている" },
  { key: "familyKokuho", label: "実家の国民健康保険に入っている" },
  { key: "hasLicense", label: "運転免許証を持っている" },
  { key: "hasTv", label: "新居にテレビなどを置く" },
];

export default function MoveNavigator() {
  // data が変わると、React がこの画面を描き直す
  const [data, setData] = useState<SavedData>(loadData);
  const { answers, doneIds } = data;

  const list = selectProcedures(answers);
  const remaining = list.filter((p) => !doneIds.includes(p.id)).length;

  function update(next: SavedData) {
    setData(next); // 画面を更新する
    saveData(next); // ブラウザに保存する
  }

  function changeAnswers(changed: Partial<Answers>) {
    update({ ...data, answers: { ...answers, ...changed } });
  }

  function toggleDone(id: string) {
    const nextIds = doneIds.includes(id)
      ? doneIds.filter((doneId) => doneId !== id)
      : [...doneIds, id];
    update({ ...data, doneIds: nextIds });
  }

  function renderSection(title: string, timing: Procedure["timing"]) {
    return (
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">{title}</h2>
        <ul className="flex flex-col gap-3">
          {list
            .filter((procedure) => procedure.timing === timing)
            .map((procedure) => (
              <ProcedureItem
                key={procedure.id}
                procedure={procedure}
                moveDate={answers.moveDate}
                done={doneIds.includes(procedure.id)}
                onToggle={() => toggleDone(procedure.id)}
              />
            ))}
        </ul>
      </section>
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <section className="flex flex-col gap-3 rounded-lg border border-zinc-400 p-4">
        <h2 className="text-xl font-bold">あなたの引っ越しについて</h2>
        <label className="flex flex-wrap items-center gap-2">
          引っ越し日
          <input
            type="date"
            value={answers.moveDate}
            onChange={(event) => changeAnswers({ moveDate: event.target.value })}
            className="rounded border border-zinc-400 px-2 py-1"
          />
        </label>
        <p className="text-sm">
          当てはまらないものはチェックを外してください。分からないものは、そのままで大丈夫です。
        </p>
        {questions.map(({ key, label }) => (
          <label key={key} className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={answers[key]}
              onChange={(event) => changeAnswers({ [key]: event.target.checked })}
              className="size-5"
            />
            {label}
          </label>
        ))}
      </section>

      <p className="text-lg font-bold" role="status">
        {remaining === 0
          ? "すべての手続きが終わりました"
          : `残り ${remaining} 件（全 ${list.length} 件）`}
      </p>

      {renderSection("引っ越し前にやること", "before")}
      {renderSection("引っ越し後にやること", "after")}
    </div>
  );
}

// 手続き1件分の表示
function ProcedureItem({
  procedure,
  moveDate,
  done,
  onToggle,
}: {
  procedure: Procedure;
  moveDate: string;
  done: boolean;
  onToggle: () => void;
}) {
  const dueDate =
    moveDate && procedure.dueDays !== undefined
      ? `${formatDueDate(moveDate, procedure.dueDays)} … `
      : "";

  return (
    <li className={`rounded-lg border border-zinc-400 p-4 ${done ? "opacity-60" : ""}`}>
      <label className="flex items-center gap-3 text-lg font-bold">
        <input type="checkbox" checked={done} onChange={onToggle} className="size-5" />
        <span className={done ? "line-through" : ""}>{procedure.name}</span>
      </label>
      <p className="mt-2">{procedure.purpose}</p>
      <ul className="mt-2 text-sm leading-6">
        <li>
          期限：<strong>{dueDate}</strong>
          {procedure.deadline}
        </li>
        <li>場所：{procedure.place}</li>
        <li>必要なもの：{procedure.items}</li>
      </ul>
      {procedure.sourceUrl && (
        <a
          href={procedure.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-block text-sm underline"
        >
          参考ページを開く
        </a>
      )}
    </li>
  );
}
