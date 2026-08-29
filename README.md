# Launch Line Digital Website

Public company website for Launch Line Digital / Diesen Enterprise LLC. This project is intentionally separate from the Launch Line Client Radar operating app.

## Local development

```powershell
npm.cmd install
npm.cmd run dev
```

## Verification

```powershell
npm.cmd run lint
npm.cmd run build
npm.cmd run preview
```

## Deployment

Pushes to `main` deploy through GitHub Pages. The Vite base path is `/launch-line-digital/` and the expected public URL is `https://condod.github.io/launch-line-digital/`.

## Contact form

The project inquiry form creates a prepared email to the current business email in `src/App.tsx`. It does not store submissions or require a client-side API key.
