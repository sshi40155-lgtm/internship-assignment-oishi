// このページは仮のトップページです。自由に書き換えてください。
export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <h1 className="text-3xl font-bold">ここからアプリを作り始めましょう</h1>
      <p className="leading-7 text-zinc-600 dark:text-zinc-400">
        このページは <code className="font-mono">src/app/page.tsx</code>{" "}
        です。課題の内容はリポジトリの README.md と docs/
        フォルダを、提出物の書き方は SUBMISSION.md を確認してください。
      </p>
    </main>
  );
}
