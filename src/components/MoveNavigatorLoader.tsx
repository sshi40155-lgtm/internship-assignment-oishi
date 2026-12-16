"use client";

import dynamic from "next/dynamic";

// 保存データ（localStorage）はブラウザにしかないので、
// サーバーでは描画せず、ブラウザでだけ MoveNavigator を動かす
const MoveNavigator = dynamic(() => import("./MoveNavigator"), {
  ssr: false,
  loading: () => <p>読み込み中です…</p>,
});

export default function MoveNavigatorLoader() {
  return <MoveNavigator />;
}
