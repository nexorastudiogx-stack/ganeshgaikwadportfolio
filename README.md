# Ganesh Gaikwad Portfolio

A responsive, static portfolio inspired by the supplied Varen reference. Built with HTML, CSS and JavaScript. Fonts and the portrait are stored locally.

## Run locally

Install Node.js 20 or newer, then run:

```sh
npm run build
npm start
```

Open http://localhost:3000.

## Deploy to Vercel

1. Create a GitHub repository and upload the **contents** of this folder.
2. In Vercel choose **Add New → Project**, then import the repository.
3. Use the settings in `vercel.json` and click **Deploy**.

## Edit content

- `app.js` contains projects, services, skills and the contact email setting.
- Add your email to `profile.email` to enable the email contact button.
- The Behance link points to the profile found on the supplied case study.
- Project images live in `public/assets`. Replace the named WebP files with your own covers if needed.
- `index.html` contains the introduction and biography.
- `styles.css` controls colors, typography and responsive layouts.

Project previews use a designed fallback if a preview image is unavailable. External project links open in a new tab.
