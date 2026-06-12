# B5自己紹介 謎解きサイト

仕様書 `codex_puzzle_site_spec.md` に沿った、静的SPAの機能プロトタイプです。

## 開発

```bash
npm install
npm run dev
npm test
npm run build
```

最終回答フォームをGoogleフォームに連携する場合は、 `.env` などで以下を設定してください。

```bash
VITE_GOOGLE_FORM_ACTION_URL="https://docs.google.com/forms/d/e/FORM_ID/formResponse"
VITE_GOOGLE_FORM_ENTRY_NAME="entry.xxxxxxxxx"
VITE_GOOGLE_FORM_ENTRY_GRADE="entry.xxxxxxxxx"
VITE_GOOGLE_FORM_ENTRY_PART="entry.xxxxxxxxx"
VITE_GOOGLE_FORM_ENTRY_THOUGHT="entry.xxxxxxxxx"
VITE_SITE_ACCESS_TOKEN="random-secret-token"
```

`entry.xxxxxxxxx` はGoogleフォームのプレビュー画面HTMLから各質問項目に対応する値を確認してください。

公開URLに `?access=VITE_SITE_ACCESS_TOKENの値` を付けるとサイト本体に入れます。QRコードにはそのURLを入れてください。

## 注意

この初期版は静的サイトのクライアント側判定です。許容解答や進行ロジックは開発者ツールから解析可能であり、完全な不正防止にはなりません。先着判定は外部フォームのタイムスタンプで管理してください。必要であれば、後からサーバーレスAPIによる判定へ差し替えられるよう、判定処理はコンポーネントから分離しています。

点字問題と小さな地図の盤面は本番未確定です。`src/config/braillePuzzle.ts` と `src/config/mapConfig.ts` の TODO を本番公開前に確認してください。
