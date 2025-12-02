# デプロイメントチェックリスト

## 外部公開前に確認すべきこと

### セキュリティ チェック

- [ ] `.env` ファイルが `.gitignore` に含まれている
- [ ] 本番環境の `NODE_ENV` が `production` に設定されている
- [ ] `CORS_ORIGIN` が信頼できるドメインに制限されている
- [ ] レート制限が有効になっている（server.js 内）
- [ ] 入力検証が実装されている（プレイヤー名、ゲームID）
- [ ] XSS 対策が実装されている（HTML エスケープ）
- [ ] Helmet.js が有効になっている

### 本番環境設定

- [ ] SSL/TLS 証明書が設定されている（https://letsencrypt.org）
- [ ] HTTPS でのアクセスが強制されている
- [ ] ログ機能が実装されている（オプション）
- [ ] エラーハンドリングが実装されている

### パフォーマンス

- [ ] 本番用依存パッケージのみがインストールされている
- [ ] JSON ボディサイズが制限されている（10KB）
- [ ] ゲーム状態の メモリリークがない（定期クリーンアップ検討）
- [ ] デバッグ出力が削除されている

## サービス別チェックリスト

### Railway デプロイ

```
□ GitHub リポジトリに push
□ Railway にログイン
□ GitHub リポジトリを接続
□ 環境変数を設定
  - PORT=3000
  - CORS_ORIGIN=https://[project].up.railway.app
  - NODE_ENV=production
□ 自動デプロイ完了を確認
□ https://[project].up.railway.app にアクセスしてテスト
```

### Render デプロイ

```
□ GitHub リポジトリに push
□ Render にログイン
□ New Web Service を作成
□ GitHub リポジトリを選択
□ 設定:
  - Runtime: Node
  - Build: npm install
  - Start: npm start
□ 環境変数を設定
□ デプロイ完了を確認
□ https://[service].onrender.com にアクセスしてテスト
```

### Vercel デプロイ

```
□ GitHub リポジトリに push
□ Vercel CLI をインストール: npm i -g vercel
□ vercel コマンドで デプロイ
□ 質問に答える
□ https://[project].vercel.app にアクセスしてテスト
```

### AWS EC2 デプロイ

```
□ EC2 インスタンスを起動（Ubuntu 20.04 推奨）
□ セキュリティグループで必要なポートを開放
  - 22 (SSH)
  - 80 (HTTP)
  - 443 (HTTPS)
□ SSH で接続
□ Node.js をインストール
□ git clone でコードをダウンロード
□ npm install
□ PM2 でアプリを起動: pm2 start server.js
□ Nginx をインストール＆設定
□ Let's Encrypt で SSL を設定
□ https://your-domain.com にアクセスしてテスト
```

### Docker 利用（Cloud Run など）

```
□ Docker イメージをビルド: docker build -t bingo-game .
□ ローカルでテスト: docker run -p 3000:3000 bingo-game
□ Docker Hub または Cloud Registry に push
□ Cloud Run / ECS / Kubernetes でデプロイ
□ https://[service-url] にアクセスしてテスト
```

## 本番環境テスト

- [ ] 新しいゲームを作成できる
- [ ] ゲームID を共有してプレイヤーが参加できる
- [ ] 番号を引いて表示される
- [ ] BINGO を判定できる
- [ ] 複数ユーザーで同時プレイできる
- [ ] モバイルブラウザで動作する
- [ ] エラーが適切に処理される

## 運用

- [ ] 定期的にログを確認
- [ ] メモリ使用量を監視
- [ ] 不要なゲームデータをクリーンアップ（オプション）
- [ ] SSL 証明書の更新スケジュール確認
- [ ] バックアップ機能の検討

## トラブル対応

```
問題：外部からアクセスできない
→ ファイアウォール設定を確認
→ セキュリティグループ設定を確認
→ ポート転送設定を確認

問題：CORS エラー
→ .env の CORS_ORIGIN を確認
→ server.js の CORS 設定を確認

問題：ゲームが遅い
→ ネットワーク遅延を確認
→ ポーリング間隔を調整（script.js の 1000ms）

問題：SSL エラー
→ 証明書の有効期限を確認
→ https を強制しているか確認
```

## 推奨スケジュール

- **初回デプロイ前**: すべてチェック実施
- **毎月**: セキュリティアップデート確認
- **毎3ヶ月**: パフォーマンス監視
- **毎年**: SSL 証明書の更新確認
