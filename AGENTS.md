<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# プロジェクトのルール

このリポジトリはインターン選考課題のアプリです。AI コーディングエージェントは以下に従ってください。
（応募者の方へ: このファイルは自由に編集して構いません）

## 前提

- Next.js（App Router）+ TypeScript + Tailwind CSS。パッケージマネージャーは npm。
- 有料の API やサービスがなくても `npm install && npm run dev` で起動し、主要機能を試せる状態を保つ。
  外部 API を使う場合は、キーが未設定でも動くモックやフォールバックを用意する。

## 作業ルール

- 頼まれた範囲を最小限で実装し、頼まれていない機能やページを勝手に追加しない。
- 変更後は `npm run lint`、`npm run typecheck`、`npm run build` が通ることを確認する。
- API キーなどの秘密情報をコードに書かない。`.env.local` から読み込み、変数名を `.env.example` に追記する。
- 実在の個人情報や顧客データは使わず、ダミーデータを使う。
- 依存パッケージを追加するときは、目的と代替案を説明する。

## 人間との協働

- 設計上の判断（データの保存先、Server / Client Component の使い分け、認証の有無など）が必要なときは、
  選択肢とトレードオフを示し、最終判断は人間に委ねる。
- 重要な変更には「なぜそうしたか」を添え、人間が後で自分の言葉で説明できるようにする。
