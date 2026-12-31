# Web Applications

日本語のWebアプリ総合ポータル。外部ライブラリ・バックエンド不要。

- 公開: https://mabutics.github.io/
- リポジトリ: https://github.com/mabutics/mabutics.github.io
- 仕様: [SPEC.md](SPEC.md)
- AI引き継ぎ: [AGENTS.md](AGENTS.md)
- 変更履歴: [CHANGELOG.md](CHANGELOG.md)

## ローカル確認
Node.js 22以降で次を実行:
```sh
node --test tests/portal.test.cjs
node --check app.js
node scripts/serve.cjs
```
http://localhost:4173/ を開く。Ctrl+Cで終了。

## アプリ登録
1. 個別リポジトリを作成し、そのGitHub Pages公開を確認する。
2. apps.jsonの配列に次の形式のオブジェクトを追加する。これは説明用で、初期データには登録していない。
```json
{
  "id": "your-app",
  "name": "アプリ名",
  "description": "アプリの概要",
  "category": "仕事効率化",
  "version": "1.0.0",
  "status": "published",
  "url": "https://mabutics.github.io/your-app/",
  "githubUrl": "https://github.com/mabutics/your-app"
}
```
3. テストとブラウザ確認を行い、CHANGELOG.mdを更新してmainへ反映する。
4. Pagesのデプロイ成功と公開画面を確認する。

更新は同じidの項目を編集、削除は項目を配列から削除する。HTML編集は不要。
開発中はstatusをdevelopment、urlをnullにする。詳細な状態・必須項目はSPEC.md参照。
JSONにはコメントや末尾カンマを入れない。秘密情報や認証情報は含めない。

## 公開・自動デプロイ
GitHub Settings → Pages → Build and deployment で
Sourceを Deploy from a branch、Branchをmain、フォルダーを / (root) にする。
main更新時にGitHub Pages標準ワークフローが自動デプロイするため、独自デプロイワークフローは不要。
Actionsの pages build and deployment で結果を確認する。
公開ファイルは index.html、style.css、theme.js、app.js、apps.json。その他の文書も公開リポジトリ上の公開情報として扱う。

## ファイル
index.html: 画面、style.css: デザイン、theme.js: 初期テーマ、app.js: 一覧・検索・テーマ切替。
apps.json: アプリ登録情報。tests/portal.test.cjs: 自動テスト。scripts/serve.cjs: ローカル確認用サーバー。
