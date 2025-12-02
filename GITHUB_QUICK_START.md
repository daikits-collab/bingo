# GitHub × Render デプロイ：クイックスタート

## 全体フロー（図解）

```
┌─────────────────────────────────────────────────────────────┐
│ STEP 1: GitHub アカウント作成                              │
│ https://github.com → Sign up                              │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 2: ローカル Git セットアップ                           │
│ git init → git remote add origin ...                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 3: GitHub にアップロード                              │
│ git add . → git commit → git push                         │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 4: Render に自動デプロイ                              │
│ GitHub リポジトリを接続                                    │
│ 自動ビルド＆デプロイ開始                                    │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│ STEP 5: 公開！                                             │
│ https://bingo-game.onrender.com でプレイ                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 最短 30 分でデプロイ完了

### STEP 1: GitHub アカウント（5分）

#### 1-1. GitHub にアクセス

```
https://github.com
```

#### 1-2. Sign up をクリック

```
メールアドレス: your-email@gmail.com
パスワード: ※安全なパスワード
ユーザー名: your-username
```

#### 1-3. 確認メールをクリック

完了！

---

### STEP 2: ローカル Git セットアップ（5分）

#### 2-1. Git をインストール

**Windows:**
```
https://git-scm.com/download/win
→ ダウンロード＆実行
→ デフォルトで進める
```

**確認コマンド:**
```bash
git --version
```

#### 2-2. ターミナルで Git を設定

Windows コマンドプロンプトまたは PowerShell で実行：

```bash
git config --global user.name "Your Name"
git config --global user.email "your-email@gmail.com"
```

確認：
```bash
git config --global --list
```

完了！

---

### STEP 3: GitHub リポジトリ作成（3分）

#### 3-1. GitHub にログイン

https://github.com

#### 3-2. 新しいリポジトリ作成

```
右上 プロフィールアイコン
  → New repository
```

#### 3-3. 設定

```
Repository name: bingo
Visibility: Public ✓
```

**Create repository** をクリック

完了！

---

### STEP 4: BINGO をアップロード（5分）

#### 4-1. BINGO フォルダを開く

ファイルエクスプローラーで `D:\BINGO` を右クリック

```
Git Bash Here
```

または、コマンドプロンプト＆PowerShell で：

```bash
cd D:\BINGO
```

#### 4-2. 以下のコマンドを実行

```bash
# 1. Git を初期化
git init

# 2. GitHub リポジトリを追加
git remote add origin https://github.com/YOUR_USERNAME/bingo.git

# 3. すべてのファイルを追加
git add .

# 4. コミット
git commit -m "Initial BINGO game commit"

# 5. ブランチを main に変更
git branch -M main

# 6. GitHub にアップロード
git push -u origin main
```

**認証が求められた場合：**

```
Username: YOUR_USERNAME
Password: YOUR_TOKEN（GitHub Personal Access Token）
```

Personal Access Token の作成方法：
1. GitHub ログイン
2. 右上 Settings
3. Developer settings
4. Personal access tokens (classic)
5. Generate new token
6. `repo` と `workflow` にチェック
7. Generate → トークンをコピー
8. ターミナルに貼り付け

完了！GitHub に BINGO コードがアップロードされました。

確認：
```
https://github.com/YOUR_USERNAME/bingo
```

を開いて、ファイルが表示されているか確認

---

### STEP 5: Render にデプロイ（10分）

#### 5-1. Render にアクセス

```
https://render.com
```

#### 5-2. サインアップ

```
GitHub でサインイン
  ↓
Authorize Render
```

#### 5-3. New Web Service

```
ダッシュボード → New +
  ↓
Web Service
```

#### 5-4. GitHub リポジトリを選択

```
Connect to GitHub

bingo を検索
  ↓
Connect をクリック
```

#### 5-5. 設定

```
Name: bingo-game
Environment: Node
Region: Singapore
Branch: main
Build Command: npm install
Start Command: npm start
```

**Instance Type**: Free ✓

#### 5-6. 環境変数を設定

```
Add Environment Variable

KEY: PORT
VALUE: 3000

+ Add Environment Variable

KEY: NODE_ENV
VALUE: production
```

#### 5-7. デプロイ開始

```
Create Web Service
```

デプロイが開始します（2～3分）

画面下部に進行状況が表示：

```
Building...
  ↓
Successfully built
  ↓
Deployment live at: https://bingo-game.onrender.com
```

#### 5-8. CORS_ORIGIN を更新

デプロイ完了後、Environment で追加：

```
KEY: CORS_ORIGIN
VALUE: https://bingo-game.onrender.com
```

Save をクリック（自動再デプロイ）

完了！

---

### STEP 6: テスト＆完成（2分）

```
https://bingo-game.onrender.com
```

にアクセス！

```
1. プレイヤー名を入力
2. 新しいゲームを作成
3. ゲームID を表示
4. 別ウィンドウで同じ URL にアクセス
5. ゲームID を入力して参加
6. ゲームをプレイ
```

🎉 **完成！**

---

## コマンド一覧（コピペ用）

### Git 初期化

```bash
cd D:\BINGO
git init
git remote add origin https://github.com/YOUR_USERNAME/bingo.git
git config user.name "Your Name"
git config user.email "your-email@gmail.com"
```

### アップロード

```bash
git add .
git commit -m "Initial BINGO game commit"
git branch -M main
git push -u origin main
```

### 更新時

```bash
git add .
git commit -m "feat: add new feature"
git push origin main
```

---

## よくある質問

### Q1: GitHub へのアップロードが失敗した

**A:** Personal Access Token を確認

1. GitHub → Settings → Developer settings
2. Personal access tokens (classic)
3. 新しいトークンを生成
4. コピーして ターミナルに貼り付け

### Q2: Render で "Build failed" エラー

**A:** 以下を確認

1. `npm install` がローカルで動くか確認
2. `node_modules` が `.gitignore` に含まれているか確認
3. `package.json` が正しいか確認

### Q3: ゲームが表示されない

**A:** 環境変数を確認

Render → Environment:
```
CORS_ORIGIN: https://bingo-game.onrender.com
NODE_ENV: production
PORT: 3000
```

すべて設定されているか確認

### Q4: URL を共有して友人にアクセスさせたい

**A:**

```
https://bingo-game.onrender.com
```

このままシェア可能です。

ただし、Render 無料枠は 15 分アクティビティなしで自動停止。
再度アクセスすると 20 秒程度で起動します。

### Q5: コードを更新したい

**A:** 以下を実行

```bash
# 1. ローカルで編集（例: server.js）

# 2. 変更をコミット
git add .
git commit -m "fix: bug fix"

# 3. Push
git push origin main

# 4. Render が自動でデプロイ（1～2分）
```

GitHub に push すれば、Render が自動デプロイします。

---

## トラブル解決フロー

```
デプロイに失敗した
  ↓
1. Render のログを確認
   → Logs タブで エラー内容を確認
  ↓
2. ローカルでテスト
   → npm install
   → npm start
   → http://localhost:3000 で確認
  ↓
3. GitHub に正しくアップロードされているか確認
   → https://github.com/YOUR_USERNAME/bingo
  ↓
4. 環境変数を確認
   → Render → Environment タブ
  ↓
5. それでもダメなら Render へお問い合わせ
```

---

## セキュリティチェック

デプロイする前に確認：

```
☑ .env ファイルが .gitignore に含まれている
☑ node_modules/ が .gitignore に含まれている
☑ パスワードやキーが GitHub にアップロードされていない
☑ CORS_ORIGIN が制限されている
☑ NODE_ENV=production に設定している
```

確認方法：

```bash
# .env が GitHub にアップロードされていないか確認
git ls-files | grep ".env"
```

出力がなければ OK

---

## 次のステップ（オプション）

### カスタムドメインを使用

Render → Settings → Custom Domain

- 独自ドメイン（example.com）を設定可能
- 有料プラン（月 $7～）が必要

### データベースを追加

MongoDB Atlas で無料データベースを追加：
https://www.mongodb.com/cloud/atlas

- ゲーム履歴保存
- プレイヤー統計
- 再起動後も状態保持

### CI/CD パイプラインを構築

GitHub Actions で自動テスト＆デプロイ：
https://github.com/features/actions

---

## まとめ

```
30 分で完全に無料で公開できます！

1. GitHub アカウント作成（5分）
2. ローカル Git セットアップ（5分）
3. GitHub リポジトリ作成＆アップロード（8分）
4. Render でデプロイ（10分）
5. テスト（2分）

完成！
```

**デプロイ後は、GitHub に push するだけで自動更新されます！**

🎉 楽しい BINGO ゲーム ！
