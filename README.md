# SHIRASU STUDIO — iOS Developer Website

**SHIRASU STUDIO** の公式 iOS Developer 紹介サイト（GitHub Pages 対応シングルページ）です。

## ファイル構成

- `index.html` — サイト本体（ヒーロー / アプリ紹介 / 技術・こだわり / About / サポート / プライバシーポリシー）
- `styles.css` — Apple / iOS テイストのダークテーマ＆レスポンシブスタイル
- `script.js` — スクロールリビール、カードスポットライト、iPhone 3D チルト、プライバシーポリシーモーダル
- `.nojekyll` — GitHub Pages でそのまま静的配信するための設定ファイル

## カスタマイズ箇所

公開前に `index.html` 内の以下のプレースホルダーをご自身の情報に書き換えてください。

1. **メールアドレス**: `support@shirasustudio.example.com`
2. **SNS / ストアリンク**: GitHub / X (Twitter) / App Store の URL
3. **Featured Apps**: リリース済み・開発中の iOS アプリ名、説明、App Store リンク

## GitHub Pages へのデプロイ手順

```bash
cd ~/Desktop/shirasu-studio
git init
git add .
git commit -m "Initial commit: SHIRASU STUDIO developer site"
git branch -M main
git remote add origin https://github.com/<あなたのユーザー名>/<リポジトリ名>.git
git push -u origin main
```

Push 後、GitHub のリポジトリページで **Settings → Pages → Build and deployment** を開き：
- **Source**: `Deploy from a branch`
- **Branch**: `main` / `/ (root)`

を選択して **Save** すると、数分で `https://<あなたのユーザー名>.github.io/<リポジトリ名>/`（ユーザーサイトの場合は `https://<あなたのユーザー名>.github.io/`）に公開されます。
