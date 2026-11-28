# スタッキングシェルフ収納プランナー

無印良品のスタッキングシェルフの段数・列数・素材を選び、マスごとにチェスト・扉・ラタンバスケット・ソフトボックスを入れて、見た目と合計金額をシミュレーションできる非公式ツールです。

**https://stacking-shelf.bmth.dev/**

![OGP](public/ogp.png)

## できること

- 2・3・5段 × 1〜5列、オーク材／ウォールナット材の棚を正面図で表示
- マスごとに収納パーツを選び、本体（セット価格を含む）＋収納の合計金額を計算。割引率も2つまで重ねられる
- プランを URL のクエリパラメータで共有（X でシェア・リンクをコピー）
- 自分の部屋の写真に棚を置いたイメージを作るための、画像生成 AI（Gemini など）向けプロンプトをコピー
- 価格一覧から無印良品ネットストアの商品ページへ移動

## Claude で作りました

自分がスタッキングシェルフを買うときに、このようなプランナーを探しても見つからなかったので、[Claude](https://claude.ai/) で作りました。ワンショットで欲しいものが出てきたので、みんなに使ってもらおうと公開しています。公開に向けた SEO・共有機能・デプロイ設定なども Claude Code と一緒に作っています。

## 構成

ビルドツールなしの静的サイトです。Cloudflare Workers（静的アセット）で配信しています。

```
src/head.html        <head>（メタ情報・OGP・構造化データ）
src/body.html        本文・スタイル・スクリプト
build.sh             src/ を結合して public/index.html を作る
public/              配信するファイル（index.html・OGP 画像・robots.txt・sitemap.xml など）
og/og.html           OGP 画像の元データ
cloudflare.config.ts Cloudflare の設定（独自ドメイン）
```

```sh
npm install
npm run build    # public/index.html を作る
npm run deploy   # ビルドして cf deploy public
```

## 注意

- 個人が作成した非公式のツールで、株式会社良品計画とは関係ありません。「無印良品」は株式会社良品計画の商標です。
- 価格は 2026 年 11 月時点で確認できた税込価格の目安です。最新の価格と在庫は公式サイトや店頭で確認してください。

## 作者

じょうげん — [links.bmth.dev](https://links.bmth.dev/) ／ [X @j_ktwr](https://x.com/j_ktwr)

## ライセンス

[MIT](LICENSE)
