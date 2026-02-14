# 💌 Valentine's Day Gift Generator 💝

A beautiful, interactive Valentine's Day gift website with:
- ✨ Animated heart particles that form text
- 🎁 Gift creation and sharing
- 🌟 Starfield and floating hearts background
- 🎵 Background music toggle
- 📱 Fully responsive design
- 🚀 Easy deployment to Netlify

## Features

### Page 1 - Gift Creation
Create personalized Valentine gifts with:
- Sender and recipient names
- Custom message (up to 150 characters)
- Beautiful gradient UI with animations

### Page 2 - Gift Reveal
Recipients open the gift with:
- Animated gift box opening
- Heart particles slowly forming the message text
- Light burst and sparkle effects
- Beautiful reveal animation of the personalized message

### Page 3 - Share
Share your gift easily:
- Copy link to clipboard
- Direct share functionality
- Create new gift option

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla)
- **Backend**: Node.js + Express.js (local) or Netlify Functions (cloud)
- **Fonts**: Google Fonts (Poppins, Playfair Display, Great Vibes)
- **Animation**: Canvas-based heart animations, CSS animations
- **Deployment**: Netlify

## Installation & Local Development

### Prerequisites
- Node.js (v18 or higher)
- npm

### Setup

1. Clone the repository
```bash
git clone <your-repo-url>
cd web-valentine
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm start
```

The server will run at `http://localhost:3000`

### Development with auto-reload
```bash
npm run dev
```

## Deployment to Netlify

### Method 1: Connect GitHub Repository (Recommended)

1. Push your repository to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "New site from Git"
4. Connect your GitHub account and select the repository
5. Netlify will automatically detect the `netlify.toml` configuration
6. Click "Deploy"

### Method 2: Deploy via Netlify CLI

1. Install Netlify CLI
```bash
npm install -g netlify-cli
```

2. Login to Netlify
```bash
netlify login
```

3. Deploy
```bash
netlify deploy --prod
```

## Project Structure

```
web-valentine/
├── server.js                 # Express server (local development)
├── package.json              # Node dependencies and scripts
├── netlify.toml              # Netlify configuration
├── data.json                 # Gift database (local storage)
├── netlify/
│   └── functions/
│       └── api.js            # Serverless API functions
├── static/
│   ├── style.css             # Main stylesheet (font fixes included)
│   ├── audio.js              # Background music functionality
│   ├── floating-hearts.js    # Floating hearts background
│   ├── form.js               # Form submission handler
│   ├── hearts.js             # Heart particle system
│   ├── letters.js            # ⭐ NEW: Heart text formation animation
│   ├── reveal.js             # Gift reveal page logic
│   └── starfield.js          # Starfield animation
└── templates/
    ├── index.html            # Gift creation page
    ├── reveal.html           # Gift reveal page
    └── share.html            # Gift sharing page
```

## Key Improvements in This Version

### 1. Node.js Backend
- Switched from Flask to Express.js
- Fully compatible with Netlify
- Serverless functions support

### 2. Fixed Font Issues
- Added Google Fonts import (Poppins, Playfair Display, Great Vibes)
- Improved font rendering with `-webkit-font-smoothing`
- Better support for Vietnamese characters
- Professional handwriting-style fonts

### 3. Heart Text Animation (letters.js)
- Hearts now fly out slowly from center
- Gradually form into the recipient's message
- Smooth easing for elegant animation
- Staggered particle formation for visual interest
- Fallback to original animation if text detection fails

## Customization

### Change the Welcome Message
Edit `templates/index.html` - modify the `<h1>` and form labels

### Customize Colors
Edit `static/style.css` - look for gradient colors:
- Pink: `#d63384`, `#e85a9f`
- Light pink: `#f0a5c2`

### Adjust Heart Animation Speed
In `static/letters.js`:
- `formDuration`: Controls how long text forms (milliseconds)
- `delayOffset`: Controls stagger between particles
- `pixelSize`: Controls text picking density

### Change Heart Styles
In `static/hearts.js`:
- Modify the `drawHeart()` function for different shapes
- Change colors in the `color` variable

### Add Custom Music
Replace the Web Audio API notes in `static/audio.js` with your own frequency sequence

## Browser Support

- Chrome/Edge (v90+)
- Firefox (v88+)
- Safari (v14+)
- Mobile browsers (iOS Safari, Android Chrome)

## Performance Tips

- Hearts animation uses requestAnimationFrame for smooth 60fps
- Canvas-based rendering for efficient animations
- Minimal DOM manipulation
- Static file serving for fast load times
- Lazy loading friendly

## Troubleshooting

### Gift not loading
- Check browser console for API errors
- Ensure Netlify functions are deployed correctly
- Check network tab for API calls

### Hearts not animating smoothly
- Clear browser cache
- Try different browser
- Check GPU acceleration is enabled

### Message text not forming
- The fallback animation will play
- Check that letters.js is loaded correctly
- Ensure message is not too long

## Future Enhancement Ideas

- User authentication for private gifts
- Database backup (Firebase/MongoDB)
- Share with expiration dates
- Video message support
- Animated GIF export
- Multiple language support
- Dark mode toggle
- Sound effects customization

## License

MIT License - Feel free to use this for personal or commercial projects

## Support

For issues or feature requests, please create a GitHub issue or contact the maintainer.

---

🎀 Made with ❤️ for Valentine's Day 💕
