# 🎉 オタクニュースアプリ

アニメ・ゲーム・Vtuber・漫画の最新ニュースとネット反応をまとめて配信するWebアプリ

![Preview](https://via.placeholder.com/800x400/FF6B9D/FFFFFF?text=Otaku+News+App)

## ✨ 機能

### コア機能
- 📰 **ニュース一覧** - カテゴリ別に最新ニュースを表示
- 🔥 **トレンド表示** - 炎上ニュースや話題の記事を強調
- 💬 **ネット反応** - X(Twitter)、5ch、なんJ等の反応をまとめて表示
- 📝 **コメント機能** - ユーザー同士で議論できる

### 収益化機能
- 💰 **Google AdSense** - ユーザー属性に合わせた広告表示
- 🛍️ **Amazonアソシエイト** - 記事に関連した商品推薦

### データ収集
- 🤖 **自動スクレイピング** - Reddit、はてブから自動でニュース収集
- 🖼️ **画像自動取得** - Unsplash APIで高品質な画像を自動挿入
- ⏰ **定期更新** - 3時間ごとに最新ニュースを取得

## 🛠️ 技術スタック

### フロントエンド
- **Next.js 14** - Reactフレームワーク
- **CSS-in-JS** - スタイリング
- **SWR** - データフェッチング

### バックエンド
- **Node.js + Express** - REST API
- **Supabase** - PostgreSQLデータベース

### インフラ
- **Vercel** - フロントエンドホスティング (無料)
- **Railway** - バックエンドホスティング (無料〜$5/月)
- **Supabase** - データベース (無料)

### データ収集
- **Reddit API** - オタク系サブレディット
- **はてなブックマークRSS** - 日本語ニュース
- **Unsplash API** - 高品質画像

## 📦 プロジェクト構成

```
otaku-news-app/
├── backend/              # バックエンドAPI
│   ├── server.js        # Express サーバー
│   ├── package.json
│   └── .env.example     # 環境変数サンプル
│
├── frontend/            # Next.jsフロントエンド
│   ├── pages/          # ページコンポーネント
│   ├── components/     # 再利用可能コンポーネント
│   ├── lib/            # APIユーティリティ
│   ├── styles/         # グローバルスタイル
│   └── package.json
│
├── scripts/             # データ収集スクリプト
│   ├── news-scraper.js # ニューススクレイパー
│   └── package.json
│
└── docs/               # ドキュメント
    ├── DATABASE_DESIGN.md    # DB設計
    └── DEPLOYMENT_GUIDE.md   # デプロイ手順
```

## 🚀 クイックスタート

### 1. リポジトリクローン

```bash
git clone https://github.com/your-username/otaku-news-app.git
cd otaku-news-app
```

### 2. バックエンド起動

```bash
cd backend
npm install
cp .env.example .env
# .env ファイルを編集してSupabase情報を入力
npm run dev
```

バックエンドが `http://localhost:3001` で起動

### 3. フロントエンド起動

```bash
cd frontend
npm install
npm run dev
```

フロントエンドが `http://localhost:3000` で起動

### 4. データ収集スクリプト実行

```bash
cd scripts
npm install
npm run scrape
```

## 🌐 本番デプロイ

詳しい手順は **[DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)** を参照してください。

### 簡単な流れ

1. **Supabase** でデータベース作成
2. **GitHub** にコードをプッシュ
3. **Railway** でバックエンドをデプロイ
4. **Vercel** でフロントエンドをデプロイ
5. 完成!🎉

**所要時間**: 1-2時間
**月額コスト**: $0-10

## 💰 収益化

### Google AdSense
- 記事一覧・詳細ページに広告を配置
- ユーザー属性に基づいた広告表示
- 月間収益見込み: $50-500 (PV数による)

### Amazonアソシエイト
- カテゴリに合わせた商品推薦
- 成果報酬型アフィリエイト
- 月間収益見込み: $20-200

## 📊 データベース設計

### 主要テーブル

- **articles** - 記事データ
- **reactions** - ネット反応
- **comments** - ユーザーコメント
- **tags** - タグ管理
- **products** - アフィリエイト商品
- **user_preferences** - ユーザー属性

詳細は [DATABASE_DESIGN.md](./docs/DATABASE_DESIGN.md) を参照

## 🔧 カスタマイズ

### デザイン変更

`frontend/styles/globals.css` と各コンポーネントのスタイルを編集

### データソース追加

`scripts/news-scraper.js` に新しいスクレイピング関数を追加

### 新機能追加

1. バックエンドにAPIエンドポイント追加
2. フロントエンドにコンポーネント追加
3. データベースにテーブル追加 (必要に応じて)

## 📝 ライセンス

MIT License - 自由に使ってOK!

## 🤝 サポート

質問・バグ報告は Issue を作成してください。

---

**作成日**: 2026年1月31日
**バージョン**: 1.0.0
**作者**: Claude & You 🤝
