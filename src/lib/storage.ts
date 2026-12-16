import type { Answers } from "@/data/procedures";

export type SavedData = {
  answers: Answers;
  doneIds: string[]; // 完了した手続きの id
};

const STORAGE_KEY = "hikkoshi-navi";

// 質問は最初すべて「はい」。分からないまま使っても、手続きが漏れないようにするため
const initialData: SavedData = {
  answers: {
    moveDate: "",
    otherCity: true,
    hasMyNumberCard: true,
    familyKokuho: true,
    hasLicense: true,
    hasTv: true,
  },
  doneIds: [],
};

export function loadData(): SavedData {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    // 保存データは利用者が書き換えられるので、形がおかしければ使わない
    if (typeof saved?.answers?.moveDate !== "string") return initialData;
    if (!Array.isArray(saved.doneIds)) return initialData;
    return saved;
  } catch {
    return initialData;
  }
}

export function saveData(data: SavedData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // 保存できない設定のブラウザでも、画面の操作は続けられるようにする
  }
}
