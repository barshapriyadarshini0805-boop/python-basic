# 🎬 NETFLIX CLONE - QUICK START GUIDE

## 🌐 YOUR LOCALHOST URL

```
http://localhost:8000
```

**The server is ALREADY RUNNING!** Just open this URL in your browser.

---

## 📂 Project Location
```
c:\Users\MAMUNU\Netflix clone
```

---

## 🎯 What's Included

✅ **Complete Netflix Homepage**
- Header with navigation
- Hero section (Stranger Things featured)
- 6 movie categories (30 movies total)
- Footer with social links

✅ **Interactive Features**
- Scroll effect on header
- Hover animations on movie cards
- Horizontal scrolling with mouse wheel
- Responsive design (mobile, tablet, desktop)

✅ **Technologies**
- Pure HTML, CSS, JavaScript (no frameworks!)
- Python HTTP server for local hosting
- SVG icons and placeholders

---

## 🔄 Server Commands

### Check if server is running:
```bash
# Look for "Serving HTTP on..." message in terminal
```

### Restart server (if needed):
```bash
# Press Ctrl+C to stop
# Then run:
cd "c:\Users\MAMUNU\Netflix clone"
python -m http.server 8000
```

### Use different port:
```bash
python -m http.server 5500
# Then access: http://localhost:5500
```

---

## 📱 Test Responsive Design

1. Open http://localhost:8000
2. Press F12 (Developer Tools)
3. Click device icon (Ctrl+Shift+M)
4. Try different screen sizes

---

## 🎨 Netflix Color Scheme

- Black: `#141414`
- Red: `#E50914`
- White: `#FFFFFF`
- Gray: `#808080`

---

## 📁 File Structure

```
Netflix clone/
├── index.html          # Main page
├── README.md          # Full documentation
├── styles/            # All CSS files
│   ├── main.css
│   ├── header.css
│   ├── hero.css
│   ├── movierow.css
│   └── footer.css
└── js/                # JavaScript
    ├── data.js        # Movie data
    └── app.js         # Main logic
```

---

## 🚀 Quick Actions

**View the site:**
1. Open browser
2. Go to http://localhost:8000
3. Enjoy!

**Edit content:**
- Movie data: `js/data.js`
- Styles: `styles/*.css`
- Layout: `index.html`

**Stop server:**
- Press `Ctrl+C` in terminal

---

## ✨ Features to Try

1. **Scroll down** - Watch header become opaque
2. **Hover over movies** - See scale animation
3. **Use mouse wheel** - Scroll movie rows horizontally
4. **Resize window** - Test responsive design
5. **Click buttons** - See hover effects

---

**🎉 Your Netflix clone is ready! Open http://localhost:8000 now!**
