# The Owner Bottleneck Map™

An interactive diagnostic tool for specialty practice owners to identify decision bottlenecks and understand how their practice depends on them.

## Overview

The Owner Bottleneck Map™ is a single-page web application designed for physician practice owners who feel trapped by their own success. This tool helps them visualize where decisions, approvals, and responsibilities are incorrectly bottlenecked at the owner level.

## Features

- **10-minute diagnostic**: Quick, focused assessment of decision-making patterns
- **No friction**: No login, no email gate, immediate results
- **Visual bottleneck map**: Three-zone visualization showing decision categorization
- **Detailed metrics**: Specific calculations on time impact and leverage cost
- **PDF download**: Exportable results for sharing and reference
- **Fully responsive**: Works seamlessly on desktop, tablet, and mobile devices
- **Client-side only**: No backend required, all calculations in-browser

## Technology Stack

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern styling with Flexbox and Grid
- **Vanilla JavaScript**: No framework dependencies
- **jsPDF**: Client-side PDF generation

## File Structure

```
/
├── index.html       # Main HTML structure
├── styles.css       # All styling and responsive design
├── script.js        # Interactive logic and calculations
└── README.md        # This file
```

## Getting Started

### Option 1: Open Locally

Simply open `index.html` in any modern web browser:

```bash
open index.html
# or
double-click index.html
```

### Option 2: Serve with a Local Server

For development or testing:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then navigate to `http://localhost:8000` in your browser.

## Usage Flow

1. **Intro Screen**: User sees value proposition and clicks "Map My Bottlenecks"
2. **Diagnostic Questions**: 10 questions with various input types (sliders, checkboxes, text)
3. **Results Screen**: Displays:
   - Visual three-zone bottleneck map
   - Key decision load metrics
   - Insight analysis
   - One concrete action item
   - PDF download option
   - CTA for strategy call

## Design Principles

- **Clean and calm**: White background, muted professional colors
- **Healthcare-appropriate**: Professional tone without sales pressure
- **Mobile-first**: Fully responsive design
- **Fast**: Instant calculations, no loading screens
- **Clear**: No jargon, straightforward language

## Color Scheme

- **Primary Orange**: `#FF8C00` - CTAs and highlights
- **Dark Blue**: `#003d66` - Headings and key text
- **White**: `#FFFFFF` - Background
- **Grays**: Various shades for supporting text

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Customization

### Updating Questions

Questions are in `index.html` within the `#questions-container` div. Each question has a unique ID (`q1` through `q10`).

### Modifying Calculations

All calculation logic is in `script.js` in the `calculateResults()` and `categorizeDecisions()` functions.

### Changing Design

All styles are in `styles.css`. Key sections:
- Button styles: `.cta-button`, `.nav-button`
- Question styles: `.question`, `.slider`, `.checkbox-group`
- Results styles: `.bottleneck-map`, `.metrics-section`, `.insight-section`

## PDF Generation

The tool uses jsPDF for client-side PDF generation. The `downloadPDF()` function in `script.js` creates a formatted PDF with:
- Three-zone bottleneck map
- All key metrics
- Insights and recommendations
- Branding footer with CTA

## Analytics Integration

To add analytics tracking, add your Google Analytics code to `index.html`:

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

Track specific events in `script.js`:

```javascript
// Track when diagnostic starts
gtag('event', 'diagnostic_start');

// Track completion
gtag('event', 'diagnostic_complete');

// Track PDF downloads
gtag('event', 'pdf_download');
```

## Deployment

### GitHub Pages

1. Push to GitHub repository
2. Go to Settings > Pages
3. Select branch and root folder
4. Site will be live at `https://username.github.io/repository-name`

### Netlify

1. Drag and drop folder to Netlify
2. Or connect GitHub repository
3. Deploy automatically

### Custom Server

Upload all files to your web server via FTP/SFTP. No server-side processing required.

## License

Copyright © 2026. All rights reserved.

## Support

For questions or issues, contact: [your-email@example.com]

## Version History

- **v1.0.0** (2026-01-05): Initial release
  - 10-question diagnostic
  - Three-zone bottleneck map
  - PDF download functionality
  - Fully responsive design
