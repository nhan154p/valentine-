# 🎯 Quick Reference - Key Changes

## What Changed?

### Old: Flask Python
```
main.py (Flask app)
    ├── Render templates with Jinja2
    ├── Serve static files
    └── Handle API routes
```

### New: Node.js Express
```
server.js (Express app)
    ├── Serve templates as static HTML
    ├── Serve static files
    └── Handle API routes
    
netlify/functions/api.js (Serverless)
    ├── Replace API routes on production
    └── Run as Netlify Functions
```

---

## File Paths Changed

| Old | New |
|-----|-----|
| `{{ url_for('static', filename='style.css') }}` | `/style.css` |
| `{{ url_for('static', filename='audio.js') }}` | `/audio.js` |
| `{{ gift_id }}` (Jinja) | `window.location.pathname.split('/').pop()` (JS) |
| `from flask import Flask` | `const express = require('express')` |

---

## New Features

### Heart Text Animation ⭐

```javascript
// When gift opens:
1. Hearts burst outward randomly
2. Hearts detect message text
3. Hearts slowly move to form text
4. Text animates with ease-out-cubic
5. Hearts appear to settle into place

// All hearts fade away after message appears
```

**Files:**
- `static/letters.js` - New animation engine
- `static/reveal.js` - Updated to use it
- `templates/reveal.html` - Added script tag

---

## Font Improvements

### Added Google Fonts

```css
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=Playfair+Display:wght@400;700&family=Great+Vibes@400&display=swap');

/* Now using: */
body { font-family: 'Poppins', sans-serif; }               /* Main */
h1, h2 { font-family: 'Playfair Display', serif; }        /* Headers */
.handwritten { font-family: 'Great Vibes', cursive; }     /* Messages */
```

### Fixed Rendering

```css
body {
    -webkit-font-smoothing: antialiased;    /* Smooth fonts */
    -moz-osx-font-smoothing: grayscale;     /* Mozilla */
    text-rendering: optimizeLegibility;     /* Better text */
}
```

---

## Installation

```bash
# 1. Install dependencies (MUST DO FIRST!)
npm install

# 2. Run locally
npm start

# 3. Visit
http://localhost:3000
```

---

## Deployment to Netlify

```bash
# 1. Connect GitHub to Netlify (easiest)
# 2. Netlify auto-reads netlify.toml
# 3. Auto-deploys on git push
# 4. Your site is live!
```

Alternative: `netlify deploy --prod`

---

## Configuration Files

### `package.json`
- Lists all Node dependencies
- Defines npm scripts (start, dev, build)

### `netlify.toml`
- Tells Netlify how to deploy
- Points to functions directory
- Configures URL redirects
- Sets environment variables

### `netlify/functions/api.js`
- Serverless API for production
- Same routes as Express server
- Replaces server.js on Netlify

### `.gitignore`
- Excludes node_modules from Git
- Excludes .env files
- Excludes build artifacts

---

## Project Structure

```
web-valentine/
│
├── 🆕 server.js                    # Express (local dev only)
├── 🆕 package.json                 # Dependencies
├── 🆕 netlify.toml                 # Deploy config
├── 🆕 .gitignore                   # Git settings
│
├── netlify/
│   └── functions/
│       ├── 🆕 api.js               # Serverless API
│       └── 🆕 package.json         # Function deps
│
├── static/
│   ├── style.css                   # ✨ UPD: Google Fonts
│   ├── 🆕 letters.js              # ⭐ NEW: Text animation
│   ├── reveal.js                   # ✨ UPD: Uses letters.js
│   ├── audio.js
│   ├── floating-hearts.js
│   ├── form.js
│   ├── hearts.js
│   └── starfield.js
│
├── templates/
│   ├── index.html                  # ✨ UPD: No Flask
│   ├── reveal.html                 # ✨ UPD: No Flask
│   └── share.html                  # ✨ UPD: No Flask
│
└── data.json                        # Gift database

Legend:
🆕 = New file
✨ = Updated file
⭐ = Major new feature
```

---

## Code Examples

### Before: Flask
```python
@app.route("/api/create-gift", methods=["POST"])
def create_gift():
    data = request.json
    gift_id = str(uuid.uuid4())[:8]
    # Save to data.json
    return jsonify({"gift_id": gift_id})
```

### After: Express
```javascript
app.post('/api/create-gift', async (req, res) => {
    const { from, to, message } = req.body;
    const giftId = uuidv4().substring(0, 8);
    // Save to data.json
    res.json({ gift_id: giftId });
});
```

### After: Netlify Function
```javascript
// Same logic, different wrapper
exports.handler = async (event) => {
    // Parse, process, return
    return { statusCode: 200, body: JSON.stringify(...) };
};
```

---

## Testing Checklist

```
□ npm install runs
□ npm start works
□ http://localhost:3000 loads
□ Form submits gift
□ Share page shows link
□ Share link opens reveal page
□ Gift box opens with animation
□ ⭐ Hearts fly out and form text (NEW!)
□ Message appears at bottom
□ No console errors
□ Mobile responsive
□ Fonts render correctly
└ Ready to deploy!
```

---

## Common Commands

```bash
# Install dependencies
npm install

# Run locally with auto-reload
npm run dev

# Run locally
npm start

# Test build
npm run build

# Deploy to Netlify
netlify deploy --prod

# Login to Netlify
netlify login

# View site status
netlify status
```

---

## Connecting to GitHub & Netlify

### Step 1: GitHub
```bash
git add .
git commit -m "Convert to Node.js + Netlify"
git push origin main
```

### Step 2: Netlify
1. Visit https://app.netlify.com
2. Click "New site from Git"
3. Select your GitHub repo
4. Click "Deploy site"
5. Done! 🎉

---

## Environment Variables (Optional)

Create `.env.local`:
```
NODE_ENV=development
PORT=3000
```

Then:
```bash
npm start  # Uses .env.local values
```

---

## Troubleshooting

### Hearts not animating?
- Check console: F12 → Console tab
- Verify letters.js loaded
- Check browser supports Canvas API

### Fonts look wrong?
- Hard refresh: Ctrl+Shift+R
- Check network tab (fonts loading?)
- Try different browser

### API not working?
- Check Netlify functions deployed
- Look at function logs
- Verify CORS headers

### Can't deploy?
- Run: `npm install`
- Verify node_modules exists
- Check netlify.toml syntax
- Re-commit and push

---

## Next: Enhance Your Site

After deploying successfully, consider:

- [ ] Add real database (Firebase/MongoDB)
- [ ] Expire old gifts (30 days)
- [ ] Email notifications
- [ ] Gift expiration password
- [ ] Analytics dashboard
- [ ] Multiple languages
- [ ] Dark mode theme
- [ ] Sound effects
- [ ] GIF export
- [ ] Custom domain

---

## Resources

- 📚 [Netlify Docs](https://docs.netlify.com)
- 🚀 [Express.js Guide](https://expressjs.com)
- 🎨 [Google Fonts](https://fonts.google.com)
- 📖 [Node.js Docs](https://nodejs.org/docs)
- 💾 [Git & GitHub](https://github.com)

---

**You're all set! Deploy to Netlify and share your Valentine's gifts! 💕**

🎁 Happy Valentine's Day! 💐
