# Seo Jin Hahn — Personal Academic Website

Editorial-minimal bilingual (**EN / 한국어**) personal academic website with Light/Dark mode, automatically deployed via **Vercel** and **GitHub Pages**.

- **Live Website (Vercel):** https://seojinhahn.vercel.app
- **Korean View:** https://seojinhahn.vercel.app/?lang=ko
- **CV (PDF):** https://seojinhahn.vercel.app/CV.pdf
- **LinkedIn:** https://www.linkedin.com/in/seojinhahn
- **Contact:** hanseojin129@gmail.com

## Structure

```text
hanseojin1.github.io/
├── index.html      # About · News · Publications · Projects (with ready-to-use templates)
├── style.css       # Editorial-minimal light/dark design tokens (:root variables)
├── script.js       # EN/KR switcher & Light/Dark mode toggle
├── assets/         # Profile photo & project/paper thumbnails
├── CV.pdf          # 1-page monochrome academic CV
├── llms.txt        # Plain-text summary for crawlers and LLMs
└── vercel.json     # Vercel static deployment settings
```

## Quick Editing & Deployment

1. Edit `index.html` or `style.css` locally and preview via `open index.html` (or VS Code Live Server).
2. Commit and push to `main`:
   ```bash
   git add .
   git commit -m "design: update personal website"
   git push
   ```
3. Vercel automatically deploys updates to https://seojinhahn.vercel.app within ~20 seconds.
