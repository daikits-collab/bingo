# GitHub アカウント作成後の次のステップ

GitHub アカウント作成完了おめでとうございます！

次は、ローカルの BINGO コードを GitHub にアップロードします。

---

## 現在地

✅ GitHub アカウント作成完了
⏳ これからのステップ：
   1. GitHub でリポジトリ作成
   2. ローカル Git セットアップ
   3. コードをアップロード
   4. Render でデプロイ

---

## ステップ 1: GitHub で新しいリポジトリを作成

### 1-1. GitHub にログイン

```
https://github.com
右上のプロフィールアイコン
```

### 1-2. 新しいリポジトリを作成

右上の **+** アイコン → **New repository**

または直接：
```
https://github.com/new
```

### 1-3. リポジトリ情報を入力

```
Repository name:    bingo
Description:        Web BINGO Game（オプション）
Visibility:         ⭕ Public
Add a README:       ☐ チェックなし
Add .gitignore:     ☐ チェックなし
Add license:        ☐ チェックなし
```

### 1-4. Create repository をクリック

新しいリポジトリが作成されます。

このページに表示される URL をコピー：
```
https://github.com/YOUR_USERNAME/bingo.git
```

**このURLは後で使うので記録しておきましょう！**

---

## ステップ 2: ローカル Git セットアップ

このステップでは、ローカルマシンで Git を設定します。

### 2-1. Git をインストール

**Windows:**

1. https://git-scm.com/download/win にアクセス
2. 64-bit Git for Windows Setup をダウンロード
3. インストーラーを実行
4. デフォルト設定で進める

**確認コマンド:**

コマンドプロンプトまたは PowerShell で：

```bash
git --version
```

出力例：
```
git version 2.42.0.windows.2
```

✅ OK ならインストール成功

### 2-2. Git にあなたの情報を設定

**重要：これを実行してください**

コマンドプロンプト、PowerShell、または Git Bash で実行：

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

**例:**
```bash
git config --global user.name "Taro Yamada"
git config --global user.email "taro@gmail.com"
```

### 2-3. 確認

```bash
git config --global --list
```

出力に以下が含まれていれば OK：

```
user.name=Your Name
user.email=your-email@gmail.com
```

✅ ステップ 2 完了！

---

## ステップ 3: BINGO フォルダを Git リポジトリに変更

### 3-1. BINGO フォルダを開く

**方法 1: File Explorer から**

ファイルエクスプローラーで `D:\BINGO` フォルダを右クリック

```
Git Bash Here
```

**方法 2: コマンドプロンプトから**

```bash
cd D:\BINGO
```

### 3-2. 以下のコマンドを実行

```bash
git init
```

出力：
```
Initialized empty Git repository in D:\BINGO\.git
```

### 3-3. GitHub リポジトリを登録

先ほどコピーした URL を使用：

```bash
git remote add origin https://github.com/YOUR_USERNAME/bingo.git
```

**例:**
```bash
git remote add origin https://github.com/taro-yamada/bingo.git
```

### 3-4. 確認

```bash
git remote -v
```

出力例：
```
origin  https://github.com/YOUR_USERNAME/bingo.git (fetch)
origin  https://github.com/YOUR_USERNAME/bingo.git (push)
```

✅ ステップ 3 完了！

---

## ステップ 4: ファイルを GitHub にアップロード

### 4-1. 変更を確認

```bash
git status
```

出力例：
```
On branch master

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
        .dockerignore
        .env
        .env.example
        ...
```

### 4-2. すべてのファイルをステージング

```bash
git add .
```

確認：
```bash
git status
```

出力：
```
On branch master

No commits yet

Changes to be committed:
  (use "rm --cached <file>..." to unstage)
        new file:   .dockerignore
        new file:   .env
        new file:   .env.example
        ...
```

### 4-3. 初回コミットを作成

```bash
git commit -m "Initial BINGO game commit"
```

出力例：
```
[master (root-commit) abc1234] Initial BINGO game commit
 30 files changed, 5000 insertions(+)
 create mode 100644 .dockerignore
 create mode 100644 server.js
 ...
```

### 4-4. ブランチ名を main に変更（重要）

```bash
git branch -M main
```

### 4-5. GitHub にアップロード

```bash
git push -u origin main
```

**初回は認証が必要な場合があります。**

認証画面が出た場合の対応は **ステップ 5** を参照してください。

成功時の出力：
```
Enumerating objects: 30, done.
Counting objects: 100% (30/30), done.
Delta compression using up to 8 threads
Compressing objects: 100% (25/25), done.
Writing objects: 100% (30/30), 50.5 KiB | 2.00 MiB/s, done.
Total 30 (delta 0), reused 0 (delta 0), pack-reused 0
To https://github.com/YOUR_USERNAME/bingo.git
 * [new branch]      main -> main
Branch 'main' is set up to track remote branch 'main' from 'origin'.
```

✅ ステップ 4 完了！

---

## ステップ 5: 認証エラーが出た場合

### エラー例

```
fatal: Authentication failed
remote: Support for password authentication was removed on August 13, 2021.
```

### 解決方法：Personal Access Token を使用

#### 5-1. GitHub で Personal Access Token を作成

1. GitHub にログイン
2. 右上 **プロフィールアイコン** → **Settings**
3. 左メニュー → **Developer settings**
4. **Personal access tokens** → **Tokens (classic)**
5. **Generate new token (classic)**

#### 5-2. トークン設定

```
Token name:         BINGO Deploy Token
Expiration:         90 days（または Custom: 1 year）
Scopes:            ✓ repo
                   ✓ workflow
```

#### 5-3. 生成

**Generate token** をクリック

トークンが表示されます。**コピーしてください！**（二度と表示されません）

例：
```
ghp_abc123def456ghi789jkl...
```

#### 5-4. ターミナルで使用

git push 時に認証画面が出たら：

```
Username for 'https://github.com': YOUR_USERNAME
Password for 'https://YOUR_USERNAME@github.com': [ここにトークンをペースト]
```

**Password の欄に、生成したトークンをペーストしてください。**

成功すると、ファイルが GitHub にアップロードされます！

---

## ステップ 6: GitHub Web UI で確認

アップロード完了後、以下にアクセス：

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
  ├── GITHUB_QUICK_START.md
  ├── public/
  │   ├── index.html
  │   ├── script.js
  │   └── style.css
  └── ... その他のファイル
```

✅ ステップ 6 完了！

---

## ステップ 7: 次は Render でデプロイ

GitHub へのアップロードが完了しました。

次は、Render を使って自動デプロイします。

詳細は以下を参照：
```
→ GITHUB_QUICK_START.md の「ステップ 5: Render にデプロイ」
```

または簡単ガイド：

### 7-1. Render にアクセス

```
https://render.com
```

### 7-2. サインアップ

```
GitHub でサインイン
  ↓
Authorize Render
```

### 7-3. New Web Service

```
ダッシュボード → New +
  ↓
Web Service
```

### 7-4. GitHub リポジトリを接続

```
Connect to GitHub

「bingo」を検索
  ↓
Connect をクリック
```

### 7-5. 設定を入力

```
Name:               bingo-game
Environment:        Node
Region:             Singapore
Branch:             main
Build Command:      npm install
Start Command:      npm start
Instance Type:      Free ✓
```

### 7-6. 環境変数を設定

```
Add Environment Variable

KEY:    PORT
VALUE:  3000

+ Add

KEY:    NODE_ENV
VALUE:  production
```

### 7-7. Create Web Service

**Create Web Service** をクリック

デプロイが開始します（2～3分）

---

## 完成！

デプロイ完了後、Render が自動で URL を割り当てます。

例：
```
https://bingo-game.onrender.com
```

このURLで世界中からアクセス可能になります！

---

## トラブルシューティング

### Q: git push で "fatal: not a git repository" エラー

**A:** `git init` を実行してください

```bash
cd D:\BINGO
git init
git remote add origin [URL]
```

### Q: "Permission denied" エラー

**A:** Personal Access Token を使用（ステップ 5 参照）

### Q: GitHub に .env ファイルが見える

⚠️ **危険です！**

すぐに削除してください：

```bash
git rm --cached .env
git commit -m "Remove .env file"
git push origin main
```

今後は `.gitignore` に `.env` が含まれているか確認（すでに含まれています）

### Q: コマンドの実行方法が分からない

**→ どのコマンドで問題が発生しているか教えてください。**

```
例：
git config --global user.name "Taro Yamada"
の実行で問題が出た
```

詳しく説明します。

---

## 次のステップ進め方

以下の順序で進めてください：

```
✅ ステップ 1: GitHub リポジトリ作成（完了）

⏳ ステップ 2: Git インストール＆設定
   → コマンドプロンプトで git --version を実行

⏳ ステップ 3: Git 初期化＆リモート設定
   → D:\BINGO で git init を実行

⏳ ステップ 4: ファイルをアップロード
   → git add . / git commit / git push を実行

⏳ ステップ 5: GitHub Web UI で確認
   → https://github.com/YOUR_USERNAME/bingo で確認

⏳ ステップ 6: Render でデプロイ
   → Render で GitHub リポジトリを接続
   → 自動ビルド＆デプロイ

✅ 完成！
   → https://bingo-game.onrender.com でプレイ
```

---

## 次は何をしますか？

以下から選んでください：

```
A. ステップ 2 の Git インストール方法を詳しく説明してほしい
B. ステップ 3-4 のコマンド実行を手伝ってほしい
C. GitHub リポジトリ作成がまだ → 詳しく説明してほしい
D. 全体の流れを再度確認したい
```

お返事いただければ、次に進みます！
