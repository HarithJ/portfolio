# DevOps & Backend Consultancy Website

A professional single-page website showcasing DevOps and Backend engineering consultancy services for Harith Bakhrani.

## Features

✅ **Modern, Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
✅ **Smooth Animations** - Scroll-triggered fade-in effects and counter animations
✅ **Interactive Navigation** - Sticky navbar with smooth scrolling to sections
✅ **Contact Form** - Built-in form ready for integration with backend services
✅ **Performance Optimized** - Fast loading with minimal JavaScript
✅ **SEO Ready** - Semantic HTML and meta tags for search engine optimization

## Project Structure

```
website/
├── index.html          # Main HTML file
├── css/
│   └── styles.css      # All styles with responsive design
├── js/
│   └── main.js         # JavaScript for interactivity
├── images/             # Placeholder for images (optional)
├── assets/             # Additional assets (optional)
└── README.md           # This file
```

## Getting Started

### Option 1: Open Locally

1. Simply open `index.html` in your web browser
2. No build process or dependencies required!

### Option 2: Local Server (Recommended for Testing)

Using Python:
```bash
cd website
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

Using Node.js (with npx):
```bash
cd website
npx serve
```

## Customization Guide

### 1. Update Contact Information

In `index.html`, update:
- Email links (`mailto:harithjaved@gmail.com`)
- Social media URLs (LinkedIn, GitHub, YouTube)

### 2. Modify Colors

In `css/styles.css`, edit the CSS variables at the top:
```css
:root {
    --primary-color: #1e3a8a;    /* Deep Blue */
    --secondary-color: #06b6d4;   /* Teal */
    --accent-color: #f97316;      /* Orange */
    /* ... */
}
```

### 3. Add Your Photo (Optional)

1. Add your photo to the `images/` folder
2. In `index.html`, add to the hero section:
```html
<div class="hero-image">
    <img src="images/harith-photo.jpg" alt="Harith Bakhrani">
</div>
```

### 4. Update Content

All content is in `index.html`. Look for sections marked with IDs:
- `#home` - Hero section
- `#services` - Services offered
- `#results` - Metrics and results
- `#expertise` - Technical skills
- `#experience` - Work experience
- `#contact` - Contact form

## Contact Form Setup

The contact form is currently set to show a success message locally. To make it functional:

### Option 1: FormSpree (Easiest)

1. Sign up at [formspree.io](https://formspree.io)
2. Get your form endpoint
3. In `js/main.js`, uncomment the FormSpree code and add your form ID:

```javascript
const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(formData)
});
```

### Option 2: Netlify Forms

1. Add `netlify` attribute to the form in `index.html`:
```html
<form class="contact-form" id="contactForm" netlify>
```

2. Deploy to Netlify and forms will work automatically!

### Option 3: Custom Backend

Create your own backend API endpoint and update the fetch URL in `js/main.js`.

## Deployment Options

### 1. Netlify (Recommended)

1. Sign up at [netlify.com](https://netlify.com)
2. Drag and drop the `website` folder
3. Your site is live! Get a custom domain or use the free `.netlify.app` domain

**Netlify CLI:**
```bash
npm install -g netlify-cli
cd website
netlify deploy --prod
```

### 2. Vercel

1. Sign up at [vercel.com](https://vercel.com)
2. Import your project from GitHub or deploy directly
3. Instant deployment!

**Vercel CLI:**
```bash
npm install -g vercel
cd website
vercel --prod
```

### 3. GitHub Pages

1. Create a new repository
2. Push the website folder contents
3. Go to Settings → Pages
4. Select branch and root folder
5. Your site will be at `username.github.io/repo-name`

### 4. Traditional Web Hosting

Upload all files via FTP to any web hosting provider (Bluehost, HostGator, etc.)

## Custom Domain Setup

After deployment, you can add a custom domain:

1. **Buy a domain** from Namecheap, GoDaddy, or Google Domains
2. **Add DNS records** in your domain registrar:
   - For Netlify: Add CNAME or A records as instructed
   - For Vercel: Add CNAME pointing to `cname.vercel-dns.com`
   - For GitHub Pages: Add CNAME file with your domain

## Performance Tips

- **Optimize Images**: Use WebP format and compress images
- **Enable Caching**: Configure your hosting provider's cache settings
- **Minify Assets**: Use tools to minify CSS and JS for production
- **CDN**: Consider using Cloudflare for global CDN distribution

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (basic support, some animations may not work)

## Accessibility

The website follows accessibility best practices:
- Semantic HTML5 elements
- ARIA labels for icons and buttons
- Keyboard navigation support
- Color contrast ratios meeting WCAG AA standards
- Screen reader friendly

## SEO Optimization

Included SEO features:
- Meta descriptions and keywords
- Open Graph tags (add these for social sharing)
- Semantic HTML structure
- Fast loading times
- Mobile-responsive design

**To add Open Graph tags**, insert in `<head>`:
```html
<meta property="og:title" content="Harith Bakhrani - DevOps & Backend Consultant">
<meta property="og:description" content="Expert DevOps and Backend Engineering consultant...">
<meta property="og:image" content="https://yoursite.com/images/og-image.jpg">
<meta property="og:url" content="https://yoursite.com">
```

## Analytics Setup

### Google Analytics

Add before closing `</head>`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Plausible Analytics (Privacy-focused alternative)

```html
<script defer data-domain="yourdomain.com" src="https://plausible.io/js/script.js"></script>
```

## Future Enhancements

Consider adding:
- [ ] Blog section for technical articles
- [ ] Portfolio/case studies page
- [ ] Testimonials section
- [ ] Dark mode toggle
- [ ] Live chat integration
- [ ] Newsletter signup
- [ ] Downloadable resume button
- [ ] Multi-language support

## Troubleshooting

**Issue: Animations not working**
- Check browser console for JavaScript errors
- Ensure `main.js` is loaded correctly

**Issue: Contact form not submitting**
- Configure a form backend (see Contact Form Setup)
- Check browser console for errors

**Issue: Mobile menu not opening**
- Clear browser cache
- Check that JavaScript is enabled

**Issue: Fonts not loading**
- Check internet connection (Google Fonts requires internet)
- Consider self-hosting fonts for offline use

## Support

For questions or issues:
- Email: harithjaved@gmail.com
- GitHub: https://github.com/HarithJ

## License

© 2025 Harith Bakhrani. All rights reserved.

---

**Built with ❤️ using HTML, CSS, and vanilla JavaScript**
