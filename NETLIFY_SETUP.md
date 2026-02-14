# 🚀 Quick Start Guide - Netlify Deployment

## What Has Changed

Your Valentine project has been converted from Python Flask to Node.js + Express, optimized for Netlify deployment!

## 📋 The Migration Summary

### ✅ Completed Tasks

1. **Node.js Backend (Express.js)**
   - Replaced Flask with Express.js
   - Created `server.js` for local development
   - Same routing and API endpoints as before

2. **Package Configuration**
   - Created `package.json` with all dependencies
   - Dependencies: `express`, `uuid` for local dev
   - Serverless functions use separate `package.json` in `netlify/functions/`

3. **Template Updates**
   - Removed all Flask `{{ url_for() }}` syntax
   - Updated to use static asset paths `/style.css`, `/audio.js`, etc.
   - Share page now extracts gift_id from URL directly

4. **Font Improvements** ✨
   - Added Google Fonts (Poppins, Playfair Display, Great Vibes)
   - Improved text rendering with `-webkit-font-smoothing`
   - Better Vietnamese character support
   - Professional handwriting fonts for messages

5. **Heart Text Animation** 💌
   - Created `letters.js` - NEW file with heart text formation
   - Hearts now fly out slowly from center
   - Gradually form the recipient's message
   - Smooth easing animations
   - Staggered particle formation for elegance

6. **Netlify Configuration**
   - Created `netlify.toml` - Netlify build config
   - Created serverless functions in `netlify/functions/api.js`
   - Configured redirects for all routes

## 🚀 How to Deploy to Netlify

### Option 1: GitHub Integration (Easiest) ⭐

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Convert to Node.js + Netlify"
   git push origin main
   ```

2. **Connect to Netlify**
   - Go to https://app.netlify.com
   - Click "New site from Git"
   - Select your repository
   - Netlify auto-detects settings from `netlify.toml`
   - Click "Deploy site"

### Option 2: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

### Option 3: Drag & Drop

```bash
# Build the site
npm run build

# Then drag the `static` folder to Netlify
```

## 💻 Local Development

```bash
# Install dependencies
npm install

# Run local server
npm start
# Visit http://localhost:3000

# Or with auto-reload
npm run dev
```

## 📁 Project Structure

```
web-valentine/
├── server.js                 # Local Express server
├── package.json              # Main dependencies
├── netlify.toml              # Netlify config (deploy settings)
├── README.md                 # Full documentation
├── .env.example              # Environment template
├── netlify/
│   └── functions/
│       ├── api.js            # Serverless API
│       └── package.json      # Function dependencies
├── static/
│   ├── style.css             # ✨ Updated with Google Fonts
│   ├── letters.js            # ⭐ NEW: Heart text animation
│   ├── reveal.js             # ✨ Updated: Uses letters.js
│   └── ...other files...
└── templates/
    ├── index.html            # ✨ Updated: No Flask syntax
    ├── reveal.html           # ✨ Updated: Uses letters.js
    └── share.html            # ✨ Updated: Extracts URL param
```

## 🎨 Key Features

### Heart Text Animation
When someone opens a gift:
1. Lid opens with shake effect
2. Sparkles burst out
3. **Hearts fly out slowly** ← NEW!
4. **Hearts form text of the message** ← NEW!
5. Message reveal box appears

### Font Improvements
- Main font: Poppins (modern, clean)
- Headers: Playfair Display (elegant)
- Messages: Great Vibes (handwritten style)
- Full Vietnamese character support

## ⚙️ Configuration Files Explained

### netlify.toml
Tells Netlify how to:
- Build the project (`npm run build`)
- Locate functions (`netlify/functions/`)
- Serve static files (`static/` folder)
- Redirect routes (SPA routing)

### netlify/functions/api.js
Serverless function that handles:
- `POST /api/create-gift` - Create new gift
- `GET /api/gift/{id}` - Retrieve gift data
- In-memory storage (demo) or connect to database

### package.json
```json
{
  "scripts": {
    "start": "node server.js",      # Run locally
    "dev": "nodemon server.js",     # Run with auto-reload
    "build": "echo 'Build complete'" # Netlify build command
  }
}
```

## 🔍 Testing Locally Before Deploy

```bash
# 1. Install dependencies
npm install

# 2. Start server
npm start

# 3. Open browser
# http://localhost:3000

# 4. Create gift
# - Fill form with test data
# - Get shared URL

# 5. Test reveal
# - Open shared link
# - Click "MỞ QUÀ VALENTINE"
# - See heart text animation!

# 6. Check console for errors
# Open DevTools (F12) → Console tab
```

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| gifts not persisting | Netlify serverless is in-memory; add database later |
| hearts not animating | Make sure letters.js loaded (check browser console) |
| font looks wrong | Check Google Fonts loaded (network tab) |
| page 404 error | Check netlify.toml redirects are correct |
| API calls failing | Check CORS headers in netlify/functions/api.js |

## 📈 Next Steps (Optional Enhancements)

```javascript
// Future improvements you could add:

// 1. Persistent storage (Firebase/MongoDB)
// 2. Expiring links (gift expires after N days)
// 3. Email notifications
// 4. Custom domain name
// 5. Password protection
// 6. Gift analytics
// 7. Multiple language support
// 8. Dark mode theme
```

## 📚 Files You May Need to Update

### OLD (Flask) → NEW (Node.js)
- `main.py` → No longer needed (keep for reference)
- `requirements.txt` → No longer needed
- New: `server.js` for local development
- New: `netlify.toml` for Netlify config
- New: `netlify/functions/api.js` for serverless

### Updated Files
- ✨ All `templates/*.html` - No Flask syntax
- ✨ `static/style.css` - Google Fonts added
- ✨ `static/reveal.js` - Uses new animation
- ⭐ `static/letters.js` - Entirely new!

## 📞 Support URLs

- **Netlify Docs**: https://docs.netlify.com
- **Express.js**: https://expressjs.com
- **Google Fonts**: https://fonts.google.com

## 🎉 You're Ready!

Your Valentine project is now:
- ✅ Node.js based
- ✅ Netlify-ready
- ✅ Font issues fixed
- ✅ Heart text animation added
- ✅ Fully documented

**Next: Push to GitHub and deploy to Netlify!**

---
Made with ❤️ for Valentine's Day 💕
