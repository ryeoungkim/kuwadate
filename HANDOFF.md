# 引き継ぎ事項: task-workflow 開発再開時の注意

## プロジェクト構成

このリポジトリ（`kuwadate` ワークツリー）には独立した3つのコンポーネントが共存しています。

```
kuwadate/
├── src/                ① Vite + React の既存サイト（公開中）
│                         URL: https://ryeoungkim.github.io/kuwadate/
│                         GitHub: ryeoungkim/kuwadate
│                         → 今回の開発対象外。触らない。
│
├── task-workflow/      ② Task Workflow 本体（Next.js）
│                         → ★今回の作業対象★
│                         未デプロイ。API ルート（Claude / Notion / Google Tasks）あり。
│
└── tw-lp/              ③ Task Workflow の LP（独立 git リポジトリ）
                          URL: https://ryeoungkim.github.io/tw-lp/
                          GitHub: ryeoungkim/tw-lp
                          → 公開済み。本体開発では基本触らない。
```

**重要**: `tw-lp/` は親リポジトリとは別の独立 git リポジトリです（`origin = ryeoungkim/tw-lp`）。

---

## task-workflow（本体）の特性

- **フレームワーク**: Next.js 16 (App Router) + Turbopack
- **React**: 19.2.4
- **スタイル**: Tailwind CSS v4（`@import "tailwindcss"` 形式・`tailwind.config.js` 不要）
- **PWA 対応**: `public/manifest.json`、`public/sw.js`、`src/app/sw-register.tsx`
- **API ルート**:
  - `/api/analyze-screenshot` (Claude Vision で画像解析)
  - `/api/sync` (Google Tasks 同期)
  - `/api/tasks` (Notion CRUD)
- **データストア**: Notion データベース
- **依存外部API**: Anthropic Claude / Notion / Google Tasks

### 環境変数（`.env.local` に必要）

- `ANTHROPIC_API_KEY`
- `NOTION_API_KEY`
- `NOTION_DATABASE_ID`
- Google OAuth 関連（`scripts/sync-google-tasks.ts` 参照）

### デプロイ先

- **未デプロイ**。API ルートがあるので **静的書き出しは不可**。
- **推奨**: Vercel（API ルートと PWA の両方が動く）

### ローカル開発

```bash
cd task-workflow
npm install
npm run dev
# http://localhost:3000
```

---

## コアコンセプト（LP より引用・実装時の指針）

「タスク管理に、認知リソースを使わない」を目指すプロダクト。

### 解決する課題

1. ビジネスパーソンは常に認知リソースが不足している
2. その消費を極限まで軽減する
3. タスク管理そのものにリソースを割くべきではない

### 3フェーズ設計

| フェーズ | 内容 |
|---|---|
| **Input** | スクショ / 音声入力 / Google Tasks など、複数経路で投げ込める |
| **Organize** | AI（Claude Vision）がタイトル・期日・優先度・カテゴリを自動構造化 → Notion へ |
| **Execute** | AI が下書き作成・実行サジェスト・関連資料リンクを提示 |

### 目玉機能（実装予定）

1. **メッセージ返信タスク** → AI が下書きを自動作成
2. **その他のタスク** →
   - (a) コンテキストを読み込み「こういう方法はどうですか」とサジェスト
   - (b) 必要な資料へのアクセス方法を提示

### 実装ステータス

- スクショ → タスク登録: 実装済み
- 音声入力: **未実装**
- AI 実行サポート（下書き／サジェスト／資料提示）: **未実装**

---

## 触ってはいけないもの

- `/src` 配下（Vite 既存サイト）
- `vite.config.ts`, `index.html`, ルートの `package.json`（Vite 用）
- `tw-lp/` 配下（公開済み LP、別リポジトリ）

LP の文言修正が必要な場合は `tw-lp/` リポジトリで別途作業してください。

---

## LP の更新があれば

`tw-lp/` リポジトリで作業：

```bash
cd tw-lp
# 編集
git add . && git commit -m "..." && git push
# GitHub Actions が自動デプロイ（1〜2分）
```

本体アプリの公開 URL が決まったら、`tw-lp/src/app/page.tsx` の以下を差し替え：

- Header / Hero の `href="#cta"` → 本体アプリ URL
- Final CTA / Footer の `github.com/ryeoungkim/tw-lp` → 本体リポ URL

---

## 既存ファイル参照ポイント

- ブリーフ: `task-workflow/LP-BRIEF.md`（プロダクト概要を網羅）
- 進捗ログ: `task-workflow/PROGRESS.md`
- ガイドライン: `task-workflow/CLAUDE.md`, `task-workflow/AGENTS.md`
