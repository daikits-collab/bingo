# GitHub での公開・デプロイ完全ガイド

このドキュメントは、BINGO ゲームを GitHub に保存して、Render で自動公開する方法を説明しています。

---

## 📖 ドキュメント体系

### 1️⃣ クイックスタート（最初に読む）

**→ `GITHUB_QUICK_START.md`**

```
所要時間：30分
難易度：初心者向け
内容：
  - 全体フロー図
  - ステップバイステップ手順
  - コマンド一覧（コピペ用）
```

**このガイドの通りに進めば 30 分で完成します！**

---

### 2️⃣ 詳細な GitHub セットアップ

**→ `GITHUB_SETUP_GUIDE.md`**

```
所要時間：30～60分
難易度：中級
内容：
  - GitHub アカウント作成の詳細
  - Git の基本操作
  - ローカルと GitHub の連携方法
  - トラブルシューティング
  - ベストプラクティス
```

**細かい部分を理解したい場合に参照**

---

### 3️⃣ 無料デプロイガイド

**→ `FREE_DEPLOYMENT_GUIDE.md`**

```
所要時間：20分
難易度：初心者向け
内容：
  - Render での無料デプロイ
  - ngrok での クイックテスト
  - 複数の無料サービス比較
```

**デプロイ方法を選びたい場合に参照**

---

### 4️⃣ その他の詳細ガイド

| ファイル | 内容 |
|--------|------|
| `DEPLOY_FREE.md` | Render の詳細ステップバイステップ |
| `QUICK_TEST.md` | ngrok でのクイックテスト |
| `DEPLOYMENT_CHECKLIST.md` | デプロイ前のチェックリスト |
| `README.md` | プロジェクト全体の説明 |

---

## 🚀 推奨ワークフロー

### シナリオ 1: 完全初心者

```
1. GITHUB_QUICK_START.md を読む（30分）
2. その通りに実行（30分）
3. 完成！
   ↓
4. 必要に応じて GITHUB_SETUP_GUIDE.md で詳細を学ぶ
```

### シナリオ 2: すでに Git の知識がある

```
1. GITHUB_QUICK_START.md の「最短 30 分でデプロイ完了」を実行
2. 完成！
```

### シナリオ 3: 無料デプロイの方法を比較したい

```
1. FREE_DEPLOYMENT_GUIDE.md で各サービスを比較
2. GITHUB_QUICK_START.md で Render デプロイを実行
3. 完成！
```

---

## 🎯 GitHub での全体フロー

### 初回セットアップ（30分）

```
┌─────────────────────────────────────┐
│ 1. GitHub アカウント作成             │
│    → https://github.com             │
└─────────────────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 2. ローカル Git セットアップ         │
│    → git config --global user.name  │
└─────────────────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 3. GitHub でリポジトリ作成          │
│    → https://github.com/new         │
└─────────────────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 4. ローカルコードを GitHub にアップロード │
│    → git add .                      │
│    → git commit                     │
│    → git push origin main           │
└─────────────────────────────────────┘
           ↓
┌─────────────────────────────────────┐
│ 5. Render に自動デプロイ            │
│    → https://render.com             │
│    → GitHub リポジトリを接続       │
│    → 自動ビルド＆デプロイ          │
└─────────────────────────────────────┘
           ↓
🎉 完成！
https://bingo-game.onrender.com
```

---

## 📝 日常的な開発ワークフロー

### コードを更新したい場合

```bash
# 1. ローカルで編集
# server.js や script.js を変更

# 2. 変更を確認
git status

# 3. 変更をコミット
git add .
git commit -m "feat: add new feature"

# 4. GitHub にアップロード
git push origin main

# 5. Render が自動でデプロイ
# → https://bingo-game.onrender.com で確認
```

**所要時間：2～3分**

---

## 🔐 セキュリティのポイント

### 絶対にしてはいけないこと

```
❌ .env ファイルを GitHub に push
❌ API キーやパスワードをコミット
❌ node_modules/ をアップロード
❌ 秘密情報を public にする
```

### 確認方法

```bash
# .env が GitHub にアップロードされていないか確認
git ls-files | grep ".env"

# 出力がなければ OK
```

### 参考ファイル

```
.gitignore       - 除外ファイル一覧
.env             - 秘密情報（GitHub にアップロード禁止）
.env.example     - 例（GitHub にアップロード OK）
```

---

## 🆘 よくあるトラブル

### Q1: "fatal: not a git repository"

```bash
cd D:\BINGO
git init
```

### Q2: "Permission denied (publickey)"

Personal Access Token を使用：
1. GitHub → Settings → Developer settings
2. Personal access tokens (classic) → Generate new token
3. `repo` と `workflow` にチェック
4. トークンをコピー
5. ターミナルで push 時にパスワードとしてペースト

### Q3: GitHub への push が失敗

```bash
# ローカルとリモートの状態を確認
git status
git remote -v
git branch -a

# リモートを修正
git remote set-url origin https://github.com/YOUR_USERNAME/bingo.git
```

### Q4: Render で "Build failed"

1. Render → Logs タブでエラーを確認
2. ローカルで `npm install` と `npm start` がうまくいくか確認
3. `package.json` が正しいか確認

### Q5: ゲームが表示されない

Render → Environment で確認：
```
CORS_ORIGIN: https://bingo-game.onrender.com
NODE_ENV: production
PORT: 3000
```

---

## 📚 Git コマンドリファレンス

### 初期化

```bash
git init                    # リポジトリ初期化
git config --global user.name "Name"    # ユーザー名設定
git config --global user.email "email"  # メール設定
git remote add origin [URL] # リモート追加
```

### アップロード

```bash
git add .                   # 全ファイルをステージング
git commit -m "message"     # コミット
git branch -M main          # ブランチ名を main に変更
git push -u origin main     # GitHub にアップロード
```

### 更新

```bash
git status                  # 変更状態を確認
git add .                   # 全ファイルをステージング
git commit -m "message"     # コミット
git push origin main        # GitHub に push
```

### 確認

```bash
git log                     # コミット履歴を表示
git remote -v              # リモート URL を表示
git branch -a              # ブランチ一覧を表示
git status                 # 現在の状態を表示
```

---

## 🎯 次のステップ

### 基本が完成したら

```
✅ 無料で公開できている
✅ 友人とシェア可能
✅ GitHub に全コード保存
```

### さらに発展させたい場合

| 機能 | 方法 |
|------|------|
| データベース | MongoDB Atlas（無料） |
| カスタムドメイン | Render 有料プラン |
| 自動テスト | GitHub Actions |
| 複数環境管理 | Git ブランチ戦略 |

---

## 📞 困ったときのサポート

| 問題 | 参照先 |
|------|-------|
| GitHub 全般 | [GitHub ドキュメント](https://docs.github.com/ja) |
| Git コマンド | [Pro Git 日本語版](https://git-scm.com/book/ja/v2) |
| Render | [Render ドキュメント](https://render.com/docs) |
| Node.js | [Node.js 公式](https://nodejs.org/ja/) |

---

## ✅ チェックリスト

デプロイ前の確認：

```
[ ] GitHub アカウントを作成した
[ ] Git をインストールした
[ ] ローカルで git config を設定した
[ ] GitHub でリポジトリを作成した
[ ] ローカルコードを GitHub に push した
[ ] Render に GitHub リポジトリを接続した
[ ] 環境変数を設定した
[ ] デプロイが完了した
[ ] https://bingo-game.onrender.com にアクセスできた
[ ] ゲームが動作することを確認した
```

すべてチェックできたら完成！

---

## 🎉 完了

おめでとうございます！

BINGO ゲームが完全に公開されました。

```
GitHub  ← コード管理
  ↓
Render  ← 自動デプロイ＆ホスティング
  ↓
https://bingo-game.onrender.com
  ↓
世界中からアクセス可能！
```

---

## 参考ドキュメント一覧

```
📚 ドキュメント体系
│
├── 🚀 GITHUB_QUICK_START.md
│   └── 最短 30 分でデプロイ（まずはこれ！）
│
├── 📖 GITHUB_SETUP_GUIDE.md
│   └── GitHub セットアップの詳細
│
├── 💰 FREE_DEPLOYMENT_GUIDE.md
│   └── 無料デプロイの完全ガイド
│
├── 🔧 DEPLOY_FREE.md
│   └── Render 詳細ガイド
│
├── ⚡ QUICK_TEST.md
│   └── ngrok クイックテスト
│
├── ✅ DEPLOYMENT_CHECKLIST.md
│   └── デプロイ前チェックリスト
│
└── 📝 README.md
    └── プロジェクト全体の説明
```

**推奨読む順番：**
1. GITHUB_QUICK_START.md（実行）
2. GITHUB_SETUP_GUIDE.md（学習）
3. その他（必要に応じて）

---

Happy BINGO! 🎲
