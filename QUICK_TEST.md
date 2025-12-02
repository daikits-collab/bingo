# クイックテスト：ngrok で無料公開（5分）

ローカル実行中のゲームを、すぐに外部に公開してテストしたい場合の方法です。

## 準備（初回のみ）

### 1. ngrok をダウンロード・インストール

**Windows:**
1. https://ngrok.com/download にアクセス
2. Windows 版をダウンロード
3. 解凍して、任意のフォルダに配置

**Mac/Linux:**
```bash
brew install ngrok
```

### 2. ngrok に登録（無料）

1. https://ngrok.com にアクセス
2. 無料アカウント作成
3. Auth Token をコピー

### 3. Auth Token を設定

```bash
ngrok config add-authtoken YOUR_AUTH_TOKEN
```

---

## 使用方法（毎回実行）

### ステップ 1: ローカルサーバーを起動

```bash
npm start
# http://localhost:3000 で起動
```

### ステップ 2: ngrok でトンネルを開く

別のターミナルで：

```bash
ngrok http 3000
```

出力例：
```
ngrok by @inconshrevable                   (Ctrl+C to quit)

Session Status                 online
Account                        your-email@example.com
Version                        3.3.0
Region                         United States (us)
Forwarding                     https://abc123def456.ngrok.io -> http://localhost:3000

Connections                    ttl    opn    rt1    rt5    p50     p90
                               0      0      0.00   0.00   0.00   0.00
```

### ステップ 3: 公開 URL にアクセス

```
https://abc123def456.ngrok.io
```

このURLで外部からアクセス可能です！

---

## 注意事項

### ⚠️ 制限事項

1. **URL が毎回変わる** - ngrok 再起動時に新しい URL が割り当てられる
2. **セッション制限** - 1セッション2時間（無料枠）
3. **常時接続不可** - ngrok プロセスを停止すると使えなくなる

### ✅ 向いている用途

- ローカルゲームのテスト
- 友人と短時間のテストプレイ
- デモンストレーション

### ❌ 向いていない用途

- 長期間の公開
- 複数ユーザーでの本番運用

---

## クイックスタート（ワンステップ）

```bash
# ターミナル 1
npm start

# ターミナル 2
ngrok http 3000

# 表示された URL（https://xxx.ngrok.io）にアクセス
```

これだけで完了！

---

## 環境変数の更新（重要）

ngrok URL は毎回変わるため、CORS_ORIGIN を更新する方法：

### 方法 1: 環境変数なしで実行（テスト時）

.env を編集：
```
CORS_ORIGIN=*
```

⚠️ 注意：本番環境では絶対に `*` を使用しないでください！

### 方法 2: ngrok の Inspect UI を使用

ngrok のコンソールで：
```
http://localhost:4040
```

このUIから、トラフィック情報やリクエストログが確認できます。

---

## よくある質問

### Q: "auth token not configured" エラー

**A:**
```bash
ngrok authtoken YOUR_AUTH_TOKEN
```

https://dashboard.ngrok.com から Auth Token をコピーして実行

### Q: URL が404になる

**A:** CORS_ORIGIN を確認
```
# .env で
CORS_ORIGIN=* または CORS_ORIGIN=https://abc123.ngrok.io
```

### Q: ゲームが表示されない

**A:**
1. ブラウザのキャッシュをクリア
2. Developer Tools → Network で API 呼び出しを確認

---

## 長期公開には Render を使用

5分以上の連続公開が必要な場合は、**Render** を使用してください。

詳細は `DEPLOY_FREE.md` を参照。
