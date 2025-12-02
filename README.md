# BINGO Game - Web Version

Web ブラウザで遊べるマルチプレイヤー BINGO ゲームです。ローカルネットワーク、または外部公開してネット経由でプレイできます。

## 機能

- ✅ マルチプレイヤー対応
- ✅ リアルタイム番号表示
- ✅ 自動BINGO判定
- ✅ フリースペース対応
- ✅ セキュリティ対策実装
- ✅ モバイルフレンドリー

## セキュリティ機能

- **Helmet.js**: HTTP ヘッダーセキュリティ
- **CORS**: クロスオリジンリクエスト制御
- **レート制限**: IP ごとのリクエスト制限（1分間に100リクエスト）
- **入力検証**: プレイヤー名・ゲームID の検証
- **XSS対策**: HTML エスケープ処理

## インストール

### 必要な環境

- Node.js 14.0 以上
- npm または yarn

### セットアップ手順

1. リポジトリをクローンまたはダウンロード
```bash
cd BINGO
```

2. 依存パッケージをインストール
```bash
npm install
```

3. サーバーを起動
```bash
npm start
```

サーバーは `http://localhost:3000` で起動します。

## 📚 ドキュメント一覧

外部公開の詳細な手順については、以下のドキュメントをご参照ください：

| ドキュメント | 説明 |
|------------|------|
| **GITHUB_QUICK_START.md** | 🚀 GitHub × Render で最短 30 分でデプロイ |
| **GITHUB_SETUP_GUIDE.md** | 📖 GitHub セットアップの完全ガイド |
| **FREE_DEPLOYMENT_GUIDE.md** | 💰 無料デプロイの完全ガイド |
| **DEPLOY_FREE.md** | Render の詳細セットアップ |
| **QUICK_TEST.md** | ⚡ ngrok でのクイックテスト |

**推奨：まずは `GITHUB_QUICK_START.md` をご参照ください！**

## 使い方

### ローカルでプレイする場合

1. ブラウザで `http://localhost:3000` を開く
2. プレイヤー名を入力
3. 「新しいゲームを作成」をクリック
4. 生成されたゲームID を他のプレイヤーに共有
5. 他のプレイヤーはゲームID を入力して参加

### 外部公開する場合

複数の方法があります：

#### 1️⃣ **Vercel（最も簡単・無料）**

```bash
# Vercel CLI をインストール
npm i -g vercel

# デプロイ
vercel
```

- メリット：セットアップ簡単、SSL 自動、スケーリング無制限
- デメリット：サーバーレス（長時間接続に弱い）

#### 2️⃣ **Railway（おすすめ）**

https://railway.app

1. Railway にサインアップ
2. GitHub リポジトリを接続
3. 環境変数設定
4. 自動デプロイ開始

```
利点：
- シンプルな UI
- 無料枠あり（$5/月相当）
- 長時間接続対応
- SSL 自動
```

#### 3️⃣ **Render**

https://render.com

```bash
# GitHub と接続して自動デプロイ
# メリット：セットアップ簡単、永遠の無料枠あり
```

#### 4️⃣ **Heroku（有料化）**

```bash
# Procfile を作成
echo "web: npm start" > Procfile

# デプロイ
heroku login
heroku create your-app-name
git push heroku main
```

- メリット：信頼性高い、ドキュメント豊富
- デメリット：2022年11月より有料化（月 $7～）

#### 5️⃣ **AWS（クラウド）**

**EC2 インスタンス利用:**
```bash
# EC2 インスタンス起動（Ubuntu 推奨）
# SSH 接続後
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
git clone your-repo
cd BINGO
npm install
npm start
```

メリット：無料枠あり、スケーラビリティ高い
デメリット：セットアップ複雑、セキュリティ設定必須

#### 6️⃣ **Google Cloud Run（コンテナ利用）**

```bash
# Docker イメージで デプロイ
gcloud run deploy bingo --source .
```

メリット：スケーラビリティ高い、従量課金
デメリット：Docker の知識が必要

#### 7️⃣ **DigitalOcean（信頼性重視）**

```
方法：
1. Droplet（仮想サーバー）をセットアップ
2. Node.js をインストール
3. PM2 で永続実行
4. Nginx でリバースプロキシ
5. Let's Encrypt で SSL 設定
```

メリット：安い（月 $5～）、信頼性高い
デメリット：セットアップやや複雑

#### 8️⃣ **Cloudflare Pages（完全無料）**

- メリット：完全無料、CDN 高速
- デメリット：サーバーレスのため、常時実行不可

#### 比較表

| 方式 | 費用 | セットアップ | 実行方式 | 推奨 |
|------|------|------------|--------|------|
| Vercel | 無料 | ⭐⭐ | サーバーレス | 初心者向け |
| Railway | 無料～$5 | ⭐⭐ | Docker | ⭐おすすめ |
| Render | 無料 | ⭐⭐ | Docker | ⭐おすすめ |
| Heroku | $7～ | ⭐⭐⭐ | コンテナ | 不要 |
| AWS EC2 | 無料枠～ | ⭐⭐⭐⭐ | 仮想マシン | 学習向け |
| DigitalOcean | $5～ | ⭐⭐⭐ | 仮想マシン | 信頼性重視 |
| Google Cloud Run | 従量課金 | ⭐⭐⭐⭐ | コンテナ | スケール重視 |

#### 推奨ランキング

1. **Railway** - バランス最高
2. **Render** - シンプル＆安定
3. **Vercel** - 最も簡単（ただし長時間接続注意）
4. **DigitalOcean** - 安価で信頼性重視

## API エンドポイント

### ゲーム作成
```http
POST /api/games
```
レスポンス: `{ "gameId": "xxxxx" }`

### ゲーム情報取得
```http
GET /api/games/:gameId
```

### プレイヤー参加
```http
POST /api/games/:gameId/players
Content-Type: application/json

{ "playerName": "名前" }
```

### 番号を引く
```http
POST /api/games/:gameId/draw
```

### マーク更新
```http
POST /api/games/:gameId/players/:playerId/mark
Content-Type: application/json

{ "row": 0, "col": 0 }
```

### BINGO チェック
```http
GET /api/games/:gameId/players/:playerId/check-bingo
```

### ゲーム削除
```http
DELETE /api/games/:gameId
```

## 外部公開時のセキュリティ設定

### 環境変数設定 (.env)

```
PORT=3000
CORS_ORIGIN=https://your-domain.com
NODE_ENV=production
```

### CORS オリジン制限

`.env` の `CORS_ORIGIN` を特定のドメインに限定してください。

例）
```
CORS_ORIGIN=https://example.com
```

### Nginx リバースプロキシ設定例

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://localhost:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## ファイル構成

```
BINGO/
├── server.js              # Node.js バックエンドサーバー
├── package.json           # npm パッケージ設定
├── .env                   # 環境変数
├── README.md              # このファイル
└── public/
    ├── index.html         # メイン HTML
    ├── style.css          # スタイル
    └── script.js          # フロントエンド JavaScript
```

## デプロイガイド詳細

### Railway でのデプロイ手順（推奨）

1. **Railway にサインアップ**
   - https://railway.app にアクセス
   - GitHub アカウントで登録

2. **新しいプロジェクト作成**
   - "New Project" → "Deploy from GitHub repo"
   - このリポジトリを選択

3. **環境変数設定**
   ```
   PORT=3000
   CORS_ORIGIN=https://your-railway-url
   NODE_ENV=production
   ```

4. **デプロイ完了**
   - 自動的にビルド＆デプロイ開始
   - URL が発行される

### Render でのデプロイ手順

1. **Render にサインアップ**
   - https://render.com

2. **新しい Web Service 作成**
   - GitHub リポジトリを接続
   - Runtime: Node
   - Build Command: `npm install`
   - Start Command: `npm start`

3. **環境変数設定**
   - Environment タブで設定

### Vercel でのデプロイ手順

1. **Vercel CLI をインストール**
   ```bash
   npm i -g vercel
   ```

2. **デプロイ実行**
   ```bash
   vercel
   ```

3. **質問に答える**
   - プロジェクト名を入力
   - フレームワークは Node.js

4. **完了**
   - URL が発行される

### Docker を使ったデプロイ

Dockerfile を作成することで、どのプラットフォームでもデプロイ可能：

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 3000

CMD ["npm", "start"]
```

```bash
# Docker イメージをビルド
docker build -t bingo-game .

# ローカルでテスト
docker run -p 3000:3000 bingo-game
```

### PM2 を使った永続実行（VPS）

VPS で常時実行する場合：

```bash
npm install -g pm2

# アプリ起動
pm2 start server.js --name "bingo"

# 自動再起動設定
pm2 startup
pm2 save

# ログ確認
pm2 logs bingo
```

## トラブルシューティング

### ポート 3000 が既に使用されている場合

```bash
PORT=3001 npm start
```

### CORS エラーが出る場合

`.env` で CORS_ORIGIN を確認してください。

```
CORS_ORIGIN=http://localhost:3000
```

### 外部からアクセスできない場合

1. ファイアウォール設定を確認
2. VPS の場合、セキュリティグループ設定を確認
3. ポート転送設定を確認

## ライセンス

MIT

## 開発者

BINGO Game Web Version - 2025
