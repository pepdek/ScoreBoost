# The Practice Chaos Triage™

A single-page interactive diagnostic tool designed as a first-touch sales mechanism for practice administrators at specialty practices.

## Overview

This tool helps practice administrators quickly determine what to fix first when everything feels broken, and quantifies the revenue impact so they can defend fixes to physicians.

**Target User**: Practice Administrator or Practice Manager at a specialty practice (<12 physicians)

**Completion Time**: 5-8 minutes

**Key Features**:
- No login or email gate required
- 18 diagnostic questions across 4 operational areas
- Instant results with Top 3 priority fixes
- Revenue impact calculations
- 7-day action plan
- Downloadable PDF report
- Fully responsive (desktop, tablet, mobile)

## Technical Details

**Technology Stack**:
- Pure HTML5, CSS3, and vanilla JavaScript
- No backend required - all calculations client-side
- jsPDF library (loaded via CDN) for PDF generation
- No frameworks or dependencies needed

**File Structure**:
```
practice-chaos-triage/
├── index.html          # Complete single-page application
└── README.md           # This file
```

## Deployment

### Option 1: Simple Web Hosting
Upload `index.html` to any web hosting service:
- Netlify (drag and drop)
- Vercel
- GitHub Pages
- AWS S3 + CloudFront
- Any traditional web host

### Option 2: Local Testing
Simply open `index.html` in any modern web browser. All functionality works locally.

### Option 3: Netlify Drop (Recommended for Quick Deploy)
1. Go to https://app.netlify.com/drop
2. Drag the `practice-chaos-triage` folder onto the page
3. Get instant live URL

## Features Breakdown

### 4 Diagnostic Sections

1. **Scheduling & Access** (5 questions)
   - No-show rates
   - Scheduling conflicts
   - Unfilled slots
   - System compliance
   - Process confidence

2. **Front Desk & Patient Flow** (4 questions)
   - Inquiry-to-appointment conversion
   - Patient instructions clarity
   - Staff escalations
   - Feedback tracking

3. **Billing & Revenue Cycle** (4 questions)
   - Claim processing time
   - Denial rates
   - Follow-up processes
   - Process confidence

4. **Staffing & Communication** (5 questions)
   - Turnover rates
   - Role clarity
   - Staff questions frequency
   - Performance standards
   - Biggest stress point

### Results & Calculations

The tool analyzes responses and:
- Identifies operational failures
- Calculates revenue impact for each issue
- Ranks by revenue impact + admin burden
- Displays Top 3 fixes with:
  - Estimated monthly cost ($X,XXX - $Y,YYY)
  - Root cause analysis
  - First concrete action step
- Shows total revenue leak
- Lists what to ignore (for now)
- Provides customized 7-day action plan

### Revenue Impact Models

The calculator uses industry benchmarks:
- **No-shows**: Lost appointment value × frequency
- **Unfilled slots**: Slot value × empty slots/month
- **Billing delays**: Cash flow opportunity cost + denial rework
- **Staff turnover**: 50-200% of salary per departure
- **Admin time drains**: Hourly cost × wasted hours

## Design Specifications

**Colors**:
- Primary: Orange (#FF8C00) - CTAs and highlights
- Secondary: Dark Blue (#003d66) - Headings and authority
- Background: White (#ffffff)
- Accent: Light grays for cards

**Typography**:
- System fonts for fast loading
- Minimum 16px body text
- Clear hierarchy (h1: 2.5em, h2: 1.8em, h3: 1.3em)

**Responsive Breakpoints**:
- Desktop: 800px max-width container
- Tablet: 768px
- Mobile: 480px

**Touch Targets**:
- Buttons: Minimum 44px height
- Radio buttons: 20px
- Sliders: 24px thumb

## User Experience Flow

1. **Intro Screen** (10 seconds)
   - Headline + value proposition
   - Single CTA: "Identify My Top 3 Issues"

2. **Diagnostic Questions** (5-8 minutes)
   - Progress indicator
   - 1-2 questions per screen
   - Clear navigation (Back/Next)
   - Help text for clarity

3. **Results Screen** (Instant)
   - Top 3 fixes with revenue impact
   - Total monthly leak calculation
   - What to ignore section
   - 7-day action plan
   - PDF download
   - Strategy call CTA

## Customization

To customize for different specialties or practice sizes:

1. **Revenue calculations** (lines 780-990):
   - Adjust `avgApptValue` based on specialty
   - Modify `monthlyAppts` for practice size
   - Update `avgSalary` for region

2. **Industry benchmarks**:
   - No-show acceptable rate
   - Typical claim cycle times
   - Staff turnover norms

3. **CTA link** (line 473):
   - Update `pepdekker.com/schedule` to your booking URL

## Analytics Tracking

To add Google Analytics:

Add before closing `</head>` tag:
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

Track key events:
- Diagnostic started
- Questions completed
- Results viewed
- PDF downloaded
- Strategy call clicked

## Browser Support

Tested and working on:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile Safari (iOS 12+)
- Chrome Mobile (Android 8+)

## Performance

- Load time: <2 seconds (single HTML file)
- Results generation: Instant (client-side)
- No external dependencies except jsPDF (loaded via CDN)
- Works offline after initial load

## Security & Privacy

- No data collection
- No server-side processing
- No cookies or tracking (unless you add analytics)
- All calculations happen in browser
- Results stored only in browser session
- No email capture unless user schedules call

## Next Steps

After deployment:
1. Test on mobile devices
2. Add Google Analytics tracking
3. Test PDF downloads on different browsers
4. Review revenue calculations for your specialty
5. Update strategy call booking link
6. A/B test intro copy

## Support

For questions or modifications, contact: [Your contact info]

## License

Proprietary - All rights reserved
