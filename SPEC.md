# Web Applications 仕様書

本文書はWeb Applicationsポータル自体の要求仕様を定義する。個別Webアプリに共通する開発・公開方針についてはDEVELOPMENT.mdを参照すること。

## 目的と構成
日本語の総合Webアプリポータル。公開先は https://mabutics.github.io/ 。
各アプリは原則独立リポジトリとGitHub Pagesプロジェクトサイトで運用する。
HTML/CSS/JavaScriptのみ。実行時外部ライブラリ・バックエンド不要。

## UI
レスポンシブなカード一覧。名前、概要、カテゴリ、バージョン、公開状態、GitHubリンクを表示。
公開中・ベータ版のみ公開ページリンクを表示する。開発中・保守中・公開終了では公開リンクを表示しない。
名前・概要・カテゴリをNFKC正規化し大文字小文字を区別せず部分一致検索する。カテゴリ完全一致とANDで絞り込む。
未登録、検索結果ゼロ、読込エラー、JavaScript無効時のメッセージを区別する。
テーマは初回OS設定、以後手動切替をローカル保存。ストレージ不可でも動作する。
キーボード操作、フォーカス表示、明示ラベル、ライブ件数通知に対応する。

## apps.json
トップレベルは配列。初期値は空配列。配列順で表示。
必須文字列: id, name, description, category, version, status, githubUrl。
idは小文字英数字・ハイフン、先頭英数字、全体で一意。
status: published（公開中）, beta（ベータ版）, development（開発中）, maintenance（メンテナンス中）, archived（公開終了）。
urlはHTTPSの絶対URLまたはnull/省略。publishedとbetaでは必須。
githubUrlはHTTPSかつホスト github.com。認証情報入りURLは不可。
versionは先頭vを除く表示用文字列。カテゴリは自由な日本語文字列。
不正なデータが1件でもあれば一覧全体をエラーとして扱い、誤った公開を防ぐ。

## 配信と検証
mainのルートをGitHub Pagesで配信する。.nojekyllで静的配信。
Node.js標準テストでデータ検証、検索、URL制限を検証。登録データも同時に検証する。
ローカルはHTTPサーバー経由で起動する（file://は非対応）。
