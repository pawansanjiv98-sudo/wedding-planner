# 💍 Our Big Day — Wedding Planner PWA

## Deploy to Vercel (10 minutes)

### Step 1 — Create a GitHub account
Go to https://github.com and sign up for a free account.

### Step 2 — Upload your project to GitHub
1. Go to https://github.com/new to create a new repository
2. Name it `wedding-planner` and click "Create repository"
3. Click "uploading an existing file" link
4. Drag and drop the entire contents of this folder
5. Click "Commit changes"

### Step 3 — Deploy on Vercel
1. Go to https://vercel.com and sign up with your GitHub account
2. Click "Add New Project"
3. Select your `wedding-planner` repository
4. Click "Deploy" — Vercel handles everything automatically
5. In ~60 seconds you'll get a live URL like: `https://wedding-planner-abc.vercel.app`

### Step 4 — Install on your iPhone
1. Open the URL in **Safari** on your iPhone (must be Safari, not Chrome)
2. Tap the **Share** button (box with arrow at bottom of screen)
3. Scroll down and tap **"Add to Home Screen"**
4. Tap **"Add"** in the top right
5. Done! 🎉 The app now lives on your home screen with its own icon.

---

## Making future edits

1. Come back to Claude, describe your changes
2. Claude gives you updated files
3. Go to your GitHub repository
4. Click on the file you want to replace → click the pencil (edit) icon → paste new code → commit
5. Vercel auto-deploys in ~30 seconds
6. Open your iPhone app and pull down to refresh — changes appear instantly!

---

## Project structure
```
wedding-pwa/
├── public/
│   ├── index.html        ← PWA shell + iOS meta tags
│   ├── manifest.json     ← Makes it installable
│   ├── service-worker.js ← Offline support
│   ├── icon-192.png      ← App icon (small)
│   └── icon-512.png      ← App icon (large)
├── src/
│   ├── App.js            ← Main app (edit this for changes)
│   ├── index.js          ← Entry point
│   └── index.css         ← Global styles
├── package.json
└── vercel.json
```
