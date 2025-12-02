# 無料でデプロイする方法

## 推奨：Render（最も簡単・安全）

### ステップ 1: GitHub にリポジトリを作成

```bash
git init
git add .
git commit -m "Initial BINGO game commit"
git branch -M main
git remote add origin https://github.com/your-username/bingo.git
git push -u origin main
```

### ステップ 2: Render にサインアップ

1. https://render.com にアクセス
2. GitHub アカウントで サインアップ
3. 承認画面で "Authorize Render"

### ステップ 3: 新しい Web Service を作成

1. ダッシュボードで **New** → **Web Service**
2. GitHub リポジトリを選択（bingo）
3. 以下の設定を入力：

```
Name: bingo-game
Environment: Node
Region: Singapore (または最も近い地域)
Branch: main
Build Command: npm install
Start Command: npm start
```

### ステップ 4: 環境変数を設定

Environment セクションで以下を追加：

```
PORT=3000
CORS_ORIGIN=https://bingo-game.onrender.com
NODE_ENV=production
```

**注意**: `bingo-game.onrender.com` は Render が割り当てる URL です（後で確認）

### ステップ 5: デプロイ

1. **Create Web Service** をクリック
2. デプロイ開始（2～3分）
3. 完了後、URL が割り当てられます

例: `https://bingo-game.onrender.com`

### ステップ 6: CORS_ORIGIN を更新

デプロイ完了後、割り当てられた URL で CORS_ORIGIN を更新：

1. Environment → CORS_ORIGIN を編集
2. 完全な URL に変更（例：`https://bingo-game.onrender.com`）
3. Save & Deploy をクリック

### ✅ テスト

```
1. https://bingo-game.onrender.com にアクセス
2. プレイヤー名を入力
3. ゲーム作成
4. ゲームが動作することを確認
```

---

## 代替案 1: Railway（少し複雑）

### メリット
- 無料枠：$5/月相当のクレジット
- GitHub 連携
- 自動デプロイ

### セットアップ

1. https://railway.app にサインアップ
2. GitHub と接続
3. New Project → Deploy from GitHub repo
4. リポジトリを選択
5. 環境変数を設定
6. デプロイ開始

**注意**: 無料クレジットがなくなると止まります。長期利用には向きません。

---

## 代替案 2: Vercel（サーバーレス）

### メリット
- 完全無料
- デプロイが最速
- SSL 自動

### デメリット
- **サーバーレス** のため、ゲーム状態が失われる可能性
- 長時間接続に弱い

### セットアップ

```bash
npm i -g vercel
vercel
```

対話的に設定。ただし BINGO ゲームには向きません。

---

## 代替案 3: Heroku + 無料枠（廃止）

⚠️ **注意**: 2022年11月に無料枠が廃止されました。
新規ユーザーは無料でデプロイできません。

---

## 代替案 4: VPS + ngrok（テスト用）

### メリット
- 本当に無料（一時的なテスト用）
- セットアップ簡単

### デメリット
- URL が毎回変わる
- 常時接続できない
- テスト用のみ

### セットアップ

```bash
# ngrok をインストール
# https://ngrok.com からダウンロード

ngrok http 3000
```

URL が発行される（例：`https://abc123.ngrok.io`）

---

## 完全無料のおすすめ比較表

| サービス | 費用 | セットアップ | 永続実行 | 推奨度 |
|---------|------|------------|--------|-------|
| **Render** | ⭐ 無料 | ⭐⭐ 簡単 | ✅ 対応 | 🏆 最高 |
| Railway | 無料枠 $5 | ⭐⭐ 簡単 | ✅ 対応 | ⭐ 次点 |
| Vercel | ⭐ 無料 | ⭐ 最簡単 | ❌ 不向き | △ 非推奨 |
| ngrok | ⭐ 無料 | ⭐⭐ 簡単 | ❌ 限定 | △ テスト用 |

---

## 🎯 最終推奨手順（Render）

### 1. GitHub リポジトリ作成

```bash
git init
git add .
git commit -m "BINGO Game v1.0"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bingo.git
git push -u origin main
```

### 2. Render にデプロイ

```
1. render.com にアクセス
2. GitHub でサインイン
3. New Web Service
4. GitHub リポジトリ選択
5. 名前：bingo-game
6. Start Command: npm start
7. Create & Deploy
```

### 3. 環境変数設定

デプロイ完了後：

```
Environment → 編集
CORS_ORIGIN=https://bingo-game.onrender.com（割り当てられた URL）
NODE_ENV=production
PORT=3000
```

### 4. アクセス

```
https://bingo-game.onrender.com
```

---

## 🔍 トラブルシューティング

### Q: デプロイ後、CORS エラーが出る

**A:** CORS_ORIGIN を更新して再デプロイ

```
1. Environment タブで CORS_ORIGIN を編集
2. 割り当てられた URL に変更
3. Save & Deploy
```

### Q: "Build failed" エラー

**A:** ログを確認して npm 依存関係を再チェック

```bash
npm install
npm test  # ローカルテスト
```

### Q: ゲーム状態が保存されない

**A:** Render の無料枠では、インスタンスが再起動すると状態がリセットされます。
必要に応じてデータベース（MongoDB Atlas 無料枠）を追加してください。

---

## 将来の拡張（オプション）

### データベース追加（永続化）

MongoDB Atlas 無料枠：
1. https://www.mongodb.com/cloud/atlas にサインアップ
2. クラスタ作成（無料枠）
3. 接続文字列を .env に追加
4. server.js を修正してデータベース統合

```javascript
// 例
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI);
```

### メリット
- ゲーム履歴保存
- プレイヤー統計
- 再起動後も状態保持

---

## まとめ

✅ **完全無料で BINGO ゲーム を公開するなら Render を推奨**

- セットアップ：5分
- 費用：0円
- パフォーマンス：十分
- カスタムドメイン：オプション（有料）

GitHub にコードを push して、Render に接続するだけで完了です！
