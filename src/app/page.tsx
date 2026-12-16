import MoveNavigatorLoader from "@/components/MoveNavigatorLoader";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-10">
      <h1 className="text-3xl font-bold">引っ越し手続きナビ</h1>
      <p>
        大学入学で一人暮らしを始める人のための、手続きチェックリストです。上から順に進めてください。
      </p>
      <p className="text-sm">
        これは学習用のデモです。申請の送信はできません。期限や必要なものは地域で違うことがあるので、参考ページや役所で確認してください。
      </p>
      <MoveNavigatorLoader />
    </main>
  );
}
