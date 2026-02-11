# SonicStream Music App - Deployment Guide

## GitHub Pages Deployment Setup

This project is configured to automatically deploy to GitHub Pages using GitHub Actions.

### Repository Setup

1. **Create GitHub Repository:**
   ```bash
   # Initialize git (if not already done)
   git init
   
   # Create repository on GitHub named: AI_SDLC_MUSIC_APP
   # Then connect your local repo:
   git remote add origin https://github.com/YOUR_USERNAME/AI_SDLC_MUSIC_APP.git
   ```

2. **Enable GitHub Pages:**
   - Go to your repository on GitHub
   - Navigate to **Settings** → **Pages**
   - Under "Build and deployment":
     - Source: Select **GitHub Actions**
   - Save the settings

3. **Push your code:**
   ```bash
   git add .
   git commit -m "Initial commit: SonicStream Music App"
   git branch -M main
   git push -u origin main
   ```

4. **Automatic Deployment:**
   - The GitHub Actions workflow will automatically trigger
   - It will build and deploy your app to GitHub Pages
   - Your app will be available at: `https://YOUR_USERNAME.github.io/AI_SDLC_MUSIC_APP/`

### Manual Deployment Trigger

You can also manually trigger deployment:
- Go to **Actions** tab in your GitHub repository
- Select "Deploy to GitHub Pages" workflow
- Click "Run workflow" button

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Structure

```
AI_SDLC_MUSIC_APP/
├── .github/
│   └── workflows/
│       └── deploy.yml          # GitHub Actions workflow
├── src/
│   ├── components/             # React components
│   ├── context/                # Context API for state
│   ├── data/                   # Dummy data
│   ├── sec/                    # CSS stylesheets
│   └── types/                  # TypeScript types
├── dist/                       # Build output (generated)
├── vite.config.ts              # Vite configuration with base path
└── package.json                # Dependencies and scripts
```

### Features

✅ Authentication (Login/Register)
✅ Home page with playlists and songs
✅ Music player with controls (play/pause, next/prev, shuffle, repeat)
✅ Admin panel for song management
✅ Playlist creation and management
✅ Responsive design for all devices
✅ Accessibility features (ARIA labels, keyboard navigation)

### Tech Stack

- **React 19.2.0** - UI framework
- **TypeScript 5.9.3** - Type safety
- **Vite 7.3.1** - Build tool
- **React Router DOM 6+** - Client-side routing
- **PrimeReact 10.9.7** - UI components
- **Context API** - State management

### Troubleshooting

**If deployment fails:**
1. Check the Actions tab for error logs
2. Ensure GitHub Pages is enabled in repository settings
3. Verify the workflow has write permissions

**If app doesn't load on GitHub Pages:**
1. Check browser console for errors
2. Verify the base path in `vite.config.ts` matches your repository name
3. Clear browser cache and reload

### Notes

- The app uses localStorage for session persistence
- All data is stored locally in the browser
- No backend server required - fully client-side application
