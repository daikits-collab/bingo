# GitHub セットアップ完全ガイド

## 概要

GitHub を使って BINGO ゲームを公開・デプロイするための完全なガイドです。

GitHub は以下の用途で使います：

1. **コード管理** - ソースコードを保存・バージョン管理
2. **デプロイ連携** - Render / Railway などが GitHub から自動デプロイ
3. **コラボレーション** - 複数人での開発（オプション）

---

## ステップ 1: GitHub アカウント作成

### 1-1. GitHub にアクセス

```
https://github.com
```

右上の **Sign up** をクリック

### 1-2. アカウント情報を入力

```
Email:       your-email@gmail.com
Password:    安全なパスワード（大文字・小文字・数字・記号を含む）
Username:    your-username（ユーザー名）
```

### 1-3. 確認メール

登録したメールに確認メールが届きます。

```
メールを開く
→ Verify email address をクリック
```

### 1-4. 追加情報入力（スキップ可能）

```
年齢、職業、目的など
→ 空白でも問題ありません
→ Skip をクリック
```

### ✅ GitHub アカウント作成完了！

---

## ステップ 2: ローカルで Git を設定

### 2-1. Git をインストール

**Windows:**
1. https://git-scm.com/download/win にアクセス
2. インストーラーをダウンロード＆実行
3. デフォルト設定で進める

**Mac:**
```bash
brew install git
```

**Linux:**
```bash
sudo apt-get install git
```

### 2-2. Git に自分の情報を設定

ターミナル（またはコマンドプロンプト）で実行：

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

**確認コマンド：**
```bash
git config --global --list
```

出力例：
```
user.name=Your Name
user.email=your-email@gmail.com
```

### ✅ ローカル Git 設定完了！

---

## ステップ 3: GitHub で リポジトリを作成

### 3-1. GitHub にログイン

```
https://github.com にアクセス
ログイン
```

### 3-2. 新しいリポジトリを作成

```
右上のプロフィールアイコン
  ↓
Settings
  ↓
Repositories（左メニュー）
  ↓
New
```

または直接：
```
https://github.com/new
```

### 3-3. リポジトリ設定

```
Repository name:  bingo
Description:      Web BINGO Game（オプション）
Public/Private:   Public（外部公開できるように）
Add a README:     □ チェックなし（ローカルにあるので）
Add .gitignore:   □ チェックなし
```

**Create repository** をクリック

### ✅ GitHub リポジトリ作成完了！

---

## ステップ 4: ローカル BINGO ディレクトリを Git に接続

### 4-1. BINGO ディレクトリに移動

```bash
cd D:\BINGO
```

または、ファイルエクスプローラーで BINGO フォルダを右クリック：
```
Git Bash Here
```

### 4-2. Git リポジトリを初期化

```bash
git init
```

出力：
```
Initialized empty Git repository in D:\BINGO\.git
```

### 4-3. GitHub リポジトリを登録

GitHub のリポジトリページから、URL をコピー

```
https://github.com/YOUR_USERNAME/bingo.git
```

ターミナルで実行：

```bash
git remote add origin https://github.com/YOUR_USERNAME/bingo.git
```

**確認：**
```bash
git remote -v
```

出力：
```
origin  https://github.com/YOUR_USERNAME/bingo.git (fetch)
origin  https://github.com/YOUR_USERNAME/bingo.git (push)
```

### ✅ ローカルと GitHub を接続完了！

---

## ステップ 5: コードを GitHub にアップロード（Push）

### 5-1. すべてのファイルをステージング

```bash
git add .
```

確認：
```bash
git status
```

出力例：
```
On branch main
Changes to be committed:
  new file:   server.js
  new file:   package.json
  new file:   .env
  new file:   public/index.html
  ...
```

### 5-2. コミットを作成

```bash
git commit -m "Initial BINGO game commit"
```

出力例：
```
[main (root-commit) abc1234] Initial BINGO game commit
 15 files changed, 2500 insertions(+)
```

### 5-3. ブランチ名を main に変更（必要に応じて）

```bash
git branch -M main
```

### 5-4. GitHub にアップロード（Push）

```bash
git push -u origin main
```

初回は認証が必要な場合があります：

```
Username for 'https://github.com': YOUR_USERNAME
Password for 'https://YOUR_USERNAME@github.com': YOUR_TOKEN_OR_PASSWORD
```

#### ⚠️ パスワード入力でエラーが出た場合

GitHub は 2021年8月からパスワード認証を廃止。
**Personal Access Token（PAT）** を使用：

**PAT を作成する手順：**

1. GitHub にログイン
2. 右上プロフィール → Settings
3. 左メニュー → Developer settings
4. Personal access tokens → Tokens (classic)
5. Generate new token（classic）
6. 以下を設定：

```
Token name: BINGO Deploy Token
Expiration: 90 days（または No expiration）
Scopes: repo チェック
         workflow チェック
```

7. Generate token をクリック
8. トークンをコピー（二度と表示されません）

ターミナルで PAT を使用：

```bash
git push -u origin main
```

```
Password: [ここに PAT を貼り付け]
```

### ✅ GitHub にアップロード完了！

---

## ステップ 6: GitHub Web UI で確認

GitHub のリポジトリページにアクセス：

```
https://github.com/YOUR_USERNAME/bingo
```

以下が表示されていれば成功：

```
📁 bingo
  ├── server.js
  ├── package.json
  ├── .env
  ├── README.md
  ├── public/
  ├── node_modules/
  └── ...
```

---

## ステップ 7: コードを更新する（日常操作）

プログラムを変更したときは、以下を実行：

### 7-1. 変更を確認

```bash
git status
```

出力例：
```
On branch main
Changes not staged for commit:
  modified:   server.js
  new file:   new-feature.js
```

### 7-2. 変更をステージング

```bash
git add .
```

または特定ファイルのみ：
```bash
git add server.js
```

### 7-3. コミット

```bash
git commit -m "Fix: add rate limiting feature"
```

メッセージのコツ：
- `feat:` - 新機能
- `fix:` - バグ修正
- `docs:` - ドキュメント更新
- `refactor:` - コード整理

### 7-4. Push

```bash
git push origin main
```

### ✅ 更新完了！

GitHub に自動的に反映されます。

---

## ステップ 8: Render と GitHub を連携

### 8-1. Render に GitHub 権限を与える

Render でリポジトリ選択時に、GitHub との連携が自動で行われます。

初回のみ：
```
Authorize Render
→ インストール対象リポジトリを選択
→ Authorize
```

### 8-2. 自動デプロイの仕組み

GitHub に push すると：

```
git push origin main
     ↓
GitHub に新しいコードが反映
     ↓
Render が自動検知
     ↓
自動ビルド＆デプロイ開始
     ↓
新しい URL で公開
```

**確認方法：**

Render ダッシュボード → Deploys タブで自動デプロイの進行状況を確認

---

## よくある操作

### 過去のコミット履歴を確認

```bash
git log
```

出力例：
```
commit abc1234567890 (HEAD -> main, origin/main)
Author: Your Name <your-email@gmail.com>
Date:   Tue Dec 2 17:00:00 2025 +0900

    Fix: add rate limiting feature

commit def4567890123
Author: Your Name <your-email@gmail.com>
Date:   Tue Dec 2 16:30:00 2025 +0900

    Initial BINGO game commit
```

### 特定のコミットを確認

```bash
git show abc1234567890
```

### ファイルの変更履歴を確認

```bash
git log server.js
```

### 前のバージョンに戻す

```bash
git revert abc1234567890
git push origin main
```

### 最新のコードをダウンロード（他のPCから）

```bash
git clone https://github.com/YOUR_USERNAME/bingo.git
cd bingo
npm install
npm start
```

---

## ブランチの使い方（オプション）

### 新しい機能を開発するときは別ブランチを作成

```bash
# 新しいブランチを作成
git checkout -b feature/new-feature

# コードを編集

# コミット
git add .
git commit -m "Add new feature"

# ブランチに push
git push origin feature/new-feature

# GitHub で Pull Request を作成
# → Merge to main
```

---

## トラブルシューティング

### Q1: "fatal: not a git repository"

**A:** `git init` を実行していない

```bash
cd D:\BINGO
git init
```

### Q2: "Permission denied (publickey)"

**A:** SSH キーが設定されていない

**解決方法 1: HTTPS を使用**
```bash
git remote set-url origin https://github.com/YOUR_USERNAME/bingo.git
```

**解決方法 2: SSH キーを設定**
https://docs.github.com/ja/authentication/connecting-to-github-with-ssh

### Q3: ".env ファイルが GitHub にアップロードされてしまった"

**A:** すぐに削除

```bash
git rm --cached .env
git commit -m "Remove .env file"
git push origin main
```

⚠️ 重要：GitHub に push する前に `.gitignore` に `.env` を追加してください。

### Q4: 間違ってコミットしてしまった

**A:** 直前のコミットを取り消す

```bash
# コミットを戻す（変更は保持）
git reset --soft HEAD~1

# コミットを戻す（変更も削除）
git reset --hard HEAD~1

git push origin main --force
```

⚠️ `--force` は危険です。チームで使う場合は注意！

### Q5: GitHub に push できない

**A:** 以下をチェック

```bash
# リモート URL を確認
git remote -v

# ブランチを確認
git branch -a

# 接続をテスト
ssh -T git@github.com
```

---

## セキュリティのベストプラクティス

### ✅ してはいけないこと

```
❌ パスワードをコミットに含める
❌ API キーを GitHub に push
❌ 秘密情報を public にする
❌ node_modules/ をアップロード
❌ .env ファイルを push
```

### ✅ すべきこと

```
✅ .gitignore に秘密情報を登録
✅ .env.example を作成（値は記載しない）
✅ Personal Access Token を使用
✅ 定期的にセキュリティを確認
✅ パスワード管理ツールで管理
```

### .env.example を作成

```bash
# .env.example
PORT=3000
CORS_ORIGIN=https://your-domain.com
NODE_ENV=production
```

```bash
# .gitignore
.env
.env.local
```

---

## GitHub Pages でホスティング（静的サイト用）

⚠️ 注意：BINGO ゲームは Node.js が必須なので、GitHub Pages では動きません。
Render などのサービスを使用してください。

---

## 完全なワークフロー例

### 初回セットアップ

```bash
# 1. ローカルで初期化
cd D:\BINGO
git init

# 2. GitHub リモートを追加
git remote add origin https://github.com/YOUR_USERNAME/bingo.git

# 3. すべてのファイルを追加
git add .

# 4. 初回コミット
git commit -m "Initial BINGO game commit"

# 5. ブランチを main に設定
git branch -M main

# 6. GitHub にアップロード
git push -u origin main
```

### 日常的な開発

```bash
# 1. コードを編集
# server.js や script.js を編集

# 2. 変更を確認
git status

# 3. 変更をステージング
git add .

# 4. コミット
git commit -m "feat: add new game feature"

# 5. Push
git push origin main

# 6. Render が自動でデプロイ
# https://bingo-game.onrender.com で確認
```

---

## GitHub デスクトップ（GUI版）

ターミナルが苦手な場合は GUI ツールを使用：

### GitHub Desktop

https://desktop.github.com

メリット：
- 視覚的で分かりやすい
- ターミナル不要
- ブランチ管理が簡単

使い方：
1. ダウンロード＆インストール
2. GitHub アカウントでログイン
3. ローカルリポジトリを追加
4. ファイルを変更
5. Changes タブでコミット
6. Publish リポジトリで GitHub にアップロード

---

## 参考リンク

- [Git 公式ドキュメント](https://git-scm.com/book/ja/v2)
- [GitHub のドキュメント](https://docs.github.com/ja)
- [GitHub Personal Access Token](https://docs.github.com/ja/authentication/keeping-your-account-and-data-secure/creating-a-personal-access-token)

---

## まとめ

GitHub での流れ：

```
GitHub アカウント作成
    ↓
ローカルで git init
    ↓
GitHub でリポジトリ作成
    ↓
ローカルと GitHub を接続（git remote）
    ↓
コードを push（git push）
    ↓
Render が自動デプロイ
    ↓
https://bingo-game.onrender.com で公開！
```

これで完全な開発・デプロイワークフローが完成します！
