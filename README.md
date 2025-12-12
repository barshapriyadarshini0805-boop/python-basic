# Netflix Clone - Frontend Project

A stunning Netflix-style homepage built with vanilla HTML, CSS, and JavaScript. No build tools or frameworks required!

## 🎬 Features

- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Header**: Navigation bar with scroll-based opacity effect
- **Hero Section**: Featured content banner with gradient overlay and action buttons
- **Movie Rows**: Horizontal scrollable categories with hover effects
- **Smooth Animations**: Scale effects on movie cards and smooth transitions
- **Netflix Color Scheme**: Authentic Netflix black (#141414) and red (#E50914)
- **Accessibility**: Keyboard navigation support for movie cards

## 🚀 Quick Start

### Method 1: Direct File Opening (Simplest)
1. Navigate to the project folder
2. Double-click `index.html`
3. The page will open in your default browser

### Method 2: Using Python HTTP Server (Recommended)
```bash
# If you have Python 3 installed
cd "c:\Users\MAMUNU\Netflix clone"
python -m http.server 8000
```
Then open your browser and go to: **http://localhost:8000**

### Method 3: Using PHP Server
```bash
# If you have PHP installed
cd "c:\Users\MAMUNU\Netflix clone"
php -S localhost:8000
```
Then open your browser and go to: **http://localhost:8000**

### Method 4: Using Live Server (VS Code Extension)
1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Default URL: **http://localhost:5500**

## 📁 Project Structure

```
Netflix clone/
├── index.html              # Main HTML file
├── styles/
│   ├── main.css           # Global styles and variables
│   ├── header.css         # Navigation bar styles
│   ├── hero.css           # Hero section styles
│   ├── movierow.css       # Movie rows and cards styles
│   └── footer.css         # Footer styles
├── js/
│   ├── data.js            # Mock movie data
│   └── app.js             # Main application logic
├── images/                # Movie posters (uses placeholders)
└── README.md              # This file
```

## 🎨 Design Features

### Color Palette
- **Primary Black**: `#141414` - Main background
- **Netflix Red**: `#E50914` - Brand color and accents
- **White**: `#FFFFFF` - Text and UI elements
- **Gray**: `#808080` - Secondary text
- **Dark Gray**: `#2F2F2F` - Card backgrounds

### Interactive Elements
1. **Header Scroll Effect**: Header becomes opaque when scrolling down
2. **Movie Card Hover**: Cards scale up (1.1x) with smooth animation
3. **Horizontal Scrolling**: Mouse wheel scrolls movie rows horizontally
4. **Button Hover Effects**: Play and Info buttons scale on hover
5. **Keyboard Navigation**: Arrow keys navigate between movie cards

## 🛠️ Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with flexbox, grid, and animations
- **Vanilla JavaScript**: No frameworks or libraries
- **SVG**: Icons and placeholder graphics

## 📱 Responsive Breakpoints

- **Desktop**: > 768px (Full navigation and large cards)
- **Tablet**: 481px - 768px (Adjusted card sizes)
- **Mobile**: ≤ 480px (Simplified navigation, smaller cards)

## 🎯 Key Components

### Header Component
- Fixed positioning with backdrop blur
- Netflix logo and navigation menu
- Search icon and profile dropdown
- Active state indicator on current page

### Hero Section
- Full-width featured content banner
- Gradient overlay for text readability
- Play and More Info buttons
- Responsive typography

### Movie Rows
- 6 categories: Trending, Action, Comedy, Horror, Romance, Documentaries
- Horizontal scrollable containers
- Movie cards with hover overlays
- Dynamic content rendering

### Footer
- Social media links (Facebook, Twitter, YouTube)
- Grid layout for help and legal links
- Service code button
- Copyright information

## 🔧 Customization

### Adding More Movies
Edit `js/data.js` and add movie objects to any category:
```javascript
{
    id: 31,
    title: "Your Movie Title",
    description: "Movie description here",
    image: "images/your-image.jpg"
}
```

### Changing Colors
Update CSS variables in `styles/main.css`:
```css
:root {
    --netflix-black: #141414;
    --netflix-red: #E50914;
    /* Add your custom colors */
}
```

### Adding New Categories
1. Add data to `js/data.js`
2. Add category to the `categories` array in `js/app.js`

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- Images use SVG placeholders with movie titles
- No external dependencies required
- All code is well-commented for learning
- Follows modern web development best practices

## 🎓 Learning Points

This project demonstrates:
- Semantic HTML structure
- CSS Grid and Flexbox layouts
- CSS custom properties (variables)
- Smooth CSS transitions and animations
- Vanilla JavaScript DOM manipulation
- Event handling and delegation
- Responsive design principles
- Accessibility considerations

## 📄 License

This is a demo project for educational purposes. Netflix and all related trademarks are property of Netflix, Inc.

---

**Enjoy your Netflix clone! 🍿**

For questions or issues, feel free to modify and experiment with the code.
