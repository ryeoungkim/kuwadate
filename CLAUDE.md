# kuwadate — 間取りセカンドオピニオンサービス LP

注文住宅やマンション購入検討者向けの「間取りセカンドオピニオンサービス」のランディングページ。

- **公開URL**: https://ryeoungkim.github.io/kuwadate/
- **技術スタック**: React 19 + TypeScript + Vite 8 + Lucide React
- **デプロイ**: `npm run deploy` → GitHub Pages（gh-pages ブランチ）

## ビルド・開発コマンド

```bash
npm install
npm run dev          # ローカル開発サーバー
npm run build        # ビルド（dist/ に出力）
npm run deploy       # GitHub Pages にデプロイ
```

## 注意事項

- Vite 設定で `base: '/kuwadate/'` が必要（GitHub Pages サブディレクトリ配信のため）
- Task Workflow の開発は別リポ `ryeoungkim/task-workflow` に移動済み

## コミュニケーション

- 回答は日本語で行う
- 私は非エンジニアの経営者。技術用語は平易に補足すること
