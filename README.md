# ShopEasy.in

**Live Demo**: https://codewithprince20.github.io/ShopEasy.in/

A modern, responsive e-commerce website built with HTML, CSS, and JavaScript. Features a clean dark-themed navigation, product sliders, categorized product cards, limited-time offers with countdown timer, and contact section.

## Features

- **Responsive Design** - Works on desktop, tablet, and mobile devices
- **Hero Slider** - Auto-playing banner carousel with navigation dots
- **Product Categories** - Latest Gadgets, Fashion, Vegetables & Fruits
- **Product Cards** - Image, details, price, Buy Now & Add to Cart buttons
- **Limited-Time Offers** - Countdown timer with "Shop Now" CTA
- **Contact Section** - Email, phone, and message button
- **Footer** - Quick links, customer service, social media links
- **Hamburger Menu** - Mobile-friendly navigation toggle

## Tech Stack

- HTML5
- CSS3 (Flexbox, Grid, Media Queries)
- Vanilla JavaScript (ES6+)
- [Bootstrap 5.3.8](https://getbootstrap.com/) - CSS framework
- [Font Awesome 7.2.0](https://fontawesome.com/) - Icons

## Project Structure

```
ShopEasy.in/
├── index.html          # Main HTML file
├── style.css           # Custom styles
├── script.js           # JavaScript functionality
├── bootstrap-5.3.8-dist/   # Bootstrap CSS/JS
├── icon/                   # Font Awesome files
└── Images/                 # Product & banner images
```

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/codewithprince20/ShopEasy.in.git
   ```

2. Open `index.html` in your browser, or serve with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (http-server)
   npx http-server
   
   # Using PHP
   php -S localhost:8000
   ```

3. Visit `http://localhost:8000`

## Screenshots

![ShopEasy.in Homepage](screenshot.png)

## Customization

- **Colors**: Edit CSS variables in `style.css` (primary: `#001D3D`, accent: `#FD6800`)
- **Products**: Modify product cards in `index.html`
- **Offer End Date**: Update `endDate` in `script.js` (line 58)
- **Contact Info**: Update email/phone in `index.html`

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the [MIT License](LICENSE).

---



*To enable GitHub Pages: Go to Settings → Pages → Source: "Deploy from a branch" → Branch: "main" → Save*
