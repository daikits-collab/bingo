# GitHub リポジトリ作成ガイド

GitHub にログインして、BINGO 用の新しいリポジトリを作成します。

---

## ステップ 1: GitHub にログイン

### 1-1. ブラウザで GitHub を開く

```
https://github.com
```

### 1-2. ログイン

右上 **Sign in** をクリック

```
Username or email: あなたのメールアドレス
Password: あなたのパスワード
```

ログイン完了！

---

## ステップ 2: 新しいリポジトリを作成

### 2-1. リポジトリ作成画面を開く

**方法 A: 画面上部から**

右上の **+** アイコン をクリック

```
+ をクリック
  ↓
New repository
```

**方法 B: 直接アクセス**

```
https://github.com/new
```

をブラウザのアドレスバーに貼り付けてアクセス

### 2-2. リポジトリ情報を入力

以下の画面が表示されます：

```
┌─────────────────────────────────────┐
│ Create a new repository             │
└─────────────────────────────────────┘

Repository name *
  ↓ ここに入力: bingo

Description (optional)
  ↓ ここに入力: Web BINGO Game

Public or Private?
  ↓ ⭕ Public を選択

その他の選択肢（すべてチェックなし）
  ☐ Add a README file
  ☐ Add .gitignore
  ☐ Choose a license
```

### 2-3. 各項目の説明

#### Repository name（リポジトリ名）

```
入力: bingo
```

**ポイント:**
- 小文字を使用
- スペースは使わない
- URL に使われる

#### Description（説明）

```
入力: Web BINGO Game
```

**ポイント:**
- オプション（空白でもOK）
- GitHub のリポジトリページに表示される
- 何をするプロジェクトかを説明

#### Public or Private?

```
⭕ Public を選択
```

**意味:**
- **Public**: 誰もが見ることができる（推奨）
- **Private**: 自分だけが見ることができる

#### Add a README file

```
☐ チェックなし
```

**理由:**
- すでに README.md がローカルにある
- ローカルから push する方が簡単

#### Add .gitignore

```
☐ チェックなし
```

**理由:**
- すでに .gitignore がローカルにある
- ローカルから push する方が簡単

#### Choose a license

```
☐ チェックなし
```

**ポイント:**
- ライセンスはオプション
- 今は必要ない

---

## ステップ 3: Create repository をクリック

画面下の **Create repository** ボタンをクリック

```
🟦 Create repository
```

---

## ステップ 4: リポジトリ作成完了ページを確認

以下のような画面が表示されます：

```
┌──────────────────────────────────────────────┐
│ Quick setup — if you've done this kind of    │
│ thing before                                  │
└──────────────────────────────────────────────┘

…or create a new repository on the command line
echo "# bingo" >> README.md
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/bingo.git
git push -u origin main

…or push an existing repository from the command line
git remote add origin https://github.com/YOUR_USERNAME/bingo.git
git branch -M main
git push -u origin main
```

### 重要：HTTPS URL をコピー

以下の URL が表示されます：

```
https://github.com/YOUR_USERNAME/bingo.git
```

この URL を **コピー** してメモ帳などに保存しておいてください！

後で使用します。

---

## ステップ 5: リポジトリページを確認

リポジトリが作成されました。

```
https://github.com/YOUR_USERNAME/bingo
```

にアクセスすると、以下が表示されます：

```
📁 bingo
 └─ README.md（ローカルから push する前は空）
```

この時点では README.md だけが表示されています。
ローカルのコードを push すると、すべてのファイルが表示されます。

---

## 確認チェックリスト

以下が完了していれば、リポジトリ作成は成功です：

```
☑ GitHub にログインできた
☑ https://github.com/new にアクセスできた
☑ Repository name: bingo を入力した
☑ Public を選択した
☑ その他の項目はチェックなし
☑ Create repository をクリックした
☑ https://github.com/YOUR_USERNAME/bingo にアクセスできた
☑ HTTPS URL をコピーした
```

---

## 次のステップ

GitHub リポジトリ作成が完了しました！

次は、ローカルの BINGO コードをこのリポジトリに接続して、アップロードします。

以下のドキュメントに進んでください：

→ `NEXT_STEPS.md` の **ステップ 2: ローカル Git セットアップ**

---

## トラブル対応

### Q1: "Repository with that name already exists"

**A:** リポジトリ名 "bingo" はすでに使われています。

別の名前を使用：
```
bingo-game
bingo-app
my-bingo
```

### Q2: "You have reached your account repository limit"

**A:** GitHub 無料アカウントではリポジトリ数に制限がありません。
何度やっても大丈夫です。

### Q3: リポジトリページが表示されない

**A:** ページを再度読み込み

```
F5 キーを押す
または
Ctrl + R
```

### Q4: 間違えてリポジトリを作成した

**A:** 削除できます：

1. リポジトリページ → Settings
2. 下にスクロール → Danger Zone
3. **Delete this repository** をクリック
4. 確認画面で リポジトリ名を入力
5. 削除

---

## 次のステップへの準備

以下をメモしておいてください：

```
GitHub URL: https://github.com/YOUR_USERNAME/bingo
HTTPS URL: https://github.com/YOUR_USERNAME/bingo.git
```

**YOUR_USERNAME** は、あなたの GitHub ユーザー名です。

例：
```
GitHub URL: https://github.com/taro-yamada/bingo
HTTPS URL: https://github.com/taro-yamada/bingo.git
```

---

## 完了！

GitHub リポジトリ作成が完了しました。

次は、ローカルの BINGO コードをこのリポジトリに接続します。

→ `NEXT_STEPS.md` ステップ 2 に進んでください！
