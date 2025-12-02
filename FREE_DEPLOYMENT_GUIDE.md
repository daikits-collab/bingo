# 無料でのデプロイ完全ガイド

## 🎯 シナリオ別推奨方法

### シナリオ 1: 今すぐテストしたい（5分）

**→ ngrok を使用**

```bash
# ターミナル 1
npm start

# ターミナル 2
ngrok http 3000
```

メリット：セットアップが最速
デメリット：URL が毎回変わる、2時間制限

詳細：`QUICK_TEST.md` 参照

---

### シナリオ 2: 無料で永遠に公開したい

**→ Render を使用**（推奨）

メリット：
- ✅ 完全無料
- ✅ 永遠に無料枠利用可能
- ✅ SSL 自動化
- ✅ 自動デプロイ
- ✅ 長時間接続対応

所要時間：15分

詳細：`DEPLOY_FREE.md` 参照

---

### シナリオ 3: 一時的な無料クレジットで公開

**→ Railway または AWS を使用**

#### Railway（推奨）
- 無料クレジット：$5/月相当
- セットアップ：10分
- 注意：クレジット使い切り後は停止

#### AWS
- 無料枠：12ヶ月間（t2.micro）
- セットアップ：30分（少し複雑）
- 注意：セキュリティ設定が必須

---

## 🏆 ランキング：完全無料の方法

| 順位 | サービス | セットアップ | 永遠無料 | 推奨度 |
|------|---------|-----------|--------|-------|
| 1 | **Render** | ⭐⭐ 15分 | ✅ YES | 🏆🏆🏆 |
| 2 | ngrok | ⭐ 5分 | ⚠️ 2時間制限 | ⭐⭐⭐ |
| 3 | Railway | ⭐⭐ 10分 | ⚠️ 無料枠のみ | ⭐⭐ |

---

## 📖 詳細ガイド

### Render（最も推奨）

#### 前提条件
- GitHub アカウント
- BINGO コードを GitHub にアップロード

#### ステップバイステップ

##### Step 1: GitHub にコードをアップロード

```bash
# BINGO ディレクトリで実行
git init
git add .
git commit -m "BINGO Game - Initial commit"
git branch -M main

# GitHub で新しいリポジトリを作成
# https://github.com/new

git remote add origin https://github.com/YOUR_USERNAME/bingo.git
git push -u origin main
```

##### Step 2: Render にサインアップ

1. https://render.com にアクセス
2. **Sign up** をクリック
3. GitHub でログイン
4. 認可を確認

##### Step 3: Web Service を作成

1. ダッシュボード右上 **New +** をクリック
2. **Web Service** を選択
3. GitHub リポジトリを探す

```
検索窓で "bingo" を入力
↓
リポジトリ選択 "bingo"
↓
Connect をクリック
```

##### Step 4: 設定を入力

```
Name:           bingo-game
Environment:    Node
Region:         Singapore （最も近い地域でOK）
Branch:         main
Build Command:  npm install
Start Command:  npm start
```

**Instance Type**: Free を選択（デフォルト）

##### Step 5: 環境変数を設定

Add Environment Variable をクリック

```
KEY:   PORT
VALUE: 3000
```

もう1つ追加：

```
KEY:   NODE_ENV
VALUE: production
```

（CORS_ORIGIN は一旦省略）

##### Step 6: デプロイ

**Create Web Service** をクリック

デプロイが開始します（2～3分）

```
Building...
↓
Successfully built
↓
Deployment live
```

##### Step 7: 環境変数を更新

デプロイ完了後、割り当てられた URL を確認

例：`https://bingo-game.onrender.com`

Environment に追加：

```
KEY:   CORS_ORIGIN
VALUE: https://bingo-game.onrender.com
```

**Save** をクリック（自動で再デプロイ）

##### Step 8: 完成！

```
https://bingo-game.onrender.com
```

にアクセスしてプレイ開始！

---

### ngrok（クイックテスト）

#### インストール

**Windows:**
1. https://ngrok.com/download
2. exe をダウンロード＆実行

**Mac:**
```bash
brew install ngrok
```

#### セットアップ（初回のみ）

1. https://ngrok.com でサインアップ
2. Auth Token をコピー
3. ターミナルで実行：

```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

#### 使用方法（毎回）

```bash
# ターミナル 1
npm start

# ターミナル 2
ngrok http 3000
```

表示される URL にアクセス：

```
https://abc123def456.ngrok.io
```

---

### Railway（補充方法）

1. https://railway.app にサインアップ
2. GitHub と接続
3. New Project → Deploy from GitHub repo
4. リポジトリを選択
5. 自動デプロイ開始

6. 環境変数を設定

```
PORT=3000
CORS_ORIGIN=https://[project-url].up.railway.app
NODE_ENV=production
```

⚠️ **注意**: 無料クレジット $5/月を使い切ると停止

---

## 🔄 更新・再デプロイ方法

### Render（自動）

GitHub に push するだけで自動デプロイ

```bash
git add .
git commit -m "Fix bug"
git push origin main
```

Render が自動的に検知してデプロイ

### ngrok（手動）

```bash
git push origin main  # GitHub 更新
# → ローカルで npm start を再実行
```

---

## 💡 よくある質問

### Q1: どのサービスが最もおすすめですか？

**A:** **Render** が最もおすすめです。
- 完全無料
- 永遠に使える
- セットアップが簡単
- セキュリティが良い

### Q2: Render は本当に無料ですか？

**A:** はい、無料です。ただし：
- 15分以上アクティビティがないと自動停止（Spindown）
- 再度アクセスすると再起動（20秒程度）

### Q3: 高速にしたい場合は？

**A:** Render の有料プラン（月 $7～）を使用。
ただし無料でも十分実用的です。

### Q4: カスタムドメイン（example.com）を使いたい

**A:**
- Render：有料プラン($7～)から可能
- ngrok：Pro プラン（月 $5～）から可能

### Q5: ゲーム履歴を保存したい

**A:** MongoDB Atlas 無料枠を追加

1. https://www.mongodb.com/cloud/atlas
2. クラスタ作成（無料枠）
3. 接続文字列をコピー
4. .env に追加：`MONGODB_URI=mongodb+srv://...`

---

## 🚀 最終チェックリスト

### Render でデプロイする場合

```
□ GitHub アカウント作成
□ BINGO コードを GitHub にアップロード
□ Render にサインアップ
□ Web Service 作成
□ 環境変数設定
□ デプロイ完了
□ https://your-url.onrender.com にアクセス
□ ゲームが動作することを確認
□ GitHub に push すれば自動更新される
```

### ngrok でテストする場合

```
□ ngrok インストール
□ ngrok にサインアップ
□ Auth Token を設定
□ npm start 実行
□ ngrok http 3000 実行
□ 表示された URL にアクセス
□ テスト完了
```

---

## 📚 参考ドキュメント

- `DEPLOY_FREE.md` - Render 詳細ガイド
- `QUICK_TEST.md` - ngrok クイックガイド
- `README.md` - 全体的な情報

---

## まとめ

✅ **推奨：Render**
- 完全無料
- 15分でセットアップ
- 永遠に使える
- 最高のバランス

🚀 **今すぐ始めましょう！**
