# cloudwatch-http-log-collector

CloudWatch Logs HTTPエンドポイントの4種類をBearerトークン認証で試してみた、のブログ記事と検証コードです。

## 構成

- `blog_content/` - ブログ記事のMarkdownファイル
- `packages/cdk/` - AWS CDKプロジェクト（ロググループ・IAMユーザーの作成）

## セットアップ

```bash
pnpm install
```

## CDKデプロイ

```bash
pnpm cdk:deploy
```

## CDKスタック削除

```bash
pnpm cdk:destroy
```
