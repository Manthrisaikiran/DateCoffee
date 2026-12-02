# DATE COFFEE — open in VS Code

## Requirements
- Visual Studio Code
- Node.js 22.12 or newer (Node.js 24 LTS recommended), including npm
- Internet access for installing dependencies and loading the Google Fonts

## Run the website
1. Extract this ZIP.
2. In VS Code choose **File → Open Folder** and select the extracted `date-coffee` folder containing `package.json`.
3. Choose **Terminal → New Terminal**.
4. Run:

```sh
npm install
npm run dev
```

5. Open the local address printed in the terminal in your browser. Keep the terminal running while using the website. Press Ctrl+C to stop it.

Do not open a source file directly in the browser or use the VS Code Live Server extension; this application needs its development server.

## Edit the website
- Café details, menu prices, quiz choices, experiences and love notes: `src/data/cafe.ts`
- Page sections: `src/components/site/`
- Colours, typography and animation styles: `src/styles.css`
- Main page: `src/routes/index.tsx`
- Photos: `src/assets/`

This is the existing React + TypeScript website using TanStack Start and Tailwind CSS. It is frontend-only: no database, login, API key or Lovable account is required to run the website locally. The Lovable Vite configuration package is publicly available on npm.

The café contact details and prices are placeholders; the photos are generated images. Favourites stay in each visitor’s browser.

## Other commands
```sh
npm test
npm run build
```

The ZIP includes source, photos and configuration, not preinstalled dependencies or compiled output. Local startup on your own computer has not been tested as part of this export.
