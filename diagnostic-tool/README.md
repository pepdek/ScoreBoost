# The Demand–Capacity Truth Table™

A single-page interactive diagnostic tool for healthcare practice CEOs and growth leaders to understand their capacity constraints and identify safe growth strategies.

## Overview

This tool helps specialty practices with 6-11 physicians understand whether growth problems are caused by insufficient demand, insufficient capacity, or misalignment between the two.

**Target User:** CEO, COO, or senior operational leader at a specialty practice
**Completion Time:** 10-15 minutes
**No friction:** No login, no email gate, instant results

## Features

- **11 Strategic Questions** covering provider capacity, demand & conversion, and burnout constraints
- **Real-time Calculations** showing current utilization, capacity limits, and growth scenarios
- **Growth Scenario Analysis** showing what happens at 20%, 50%, 100% growth
- **CAC Analysis** for practices running paid acquisition
- **Strategic Recommendations** based on current state
- **PDF Download** of complete analysis
- **Mobile Responsive** design for all devices
- **Google Analytics** tracking (requires setup)

## Quick Start

### Option 1: Open Locally

1. Navigate to the `diagnostic-tool` folder
2. Open `index.html` in any modern web browser
3. Start using the tool immediately

### Option 2: Deploy to Web Server

Upload the `index.html` file to any web hosting service:

**GitHub Pages:**
```bash
git add diagnostic-tool/index.html
git commit -m "Add Demand-Capacity diagnostic tool"
git push origin main
```

Then enable GitHub Pages in your repository settings.

**Netlify/Vercel:**
- Drag and drop the `diagnostic-tool` folder
- Get instant deployment

**Traditional Web Hosting:**
- Upload `index.html` via FTP/cPanel
- Access via your domain

## Setup Instructions

### 1. Configure Google Analytics (Optional)

Replace `GA_MEASUREMENT_ID` in the HTML file with your actual Google Analytics 4 measurement ID:

```javascript
gtag('config', 'YOUR_GA_MEASUREMENT_ID');
```

Find this near the bottom of the HTML file in two places.

### 2. Customize the CTA Link

The "Schedule Your Strategy Call" button currently links to:
```
https://pepdekker.com/schedule
```

Update this link on line ~955 to point to your actual scheduling page.

### 3. Adjust Assumptions (Optional)

The tool makes several assumptions that you can customize in the `calculateAndShowResults()` function:

- **Average Revenue per Patient:** Currently `$2,500`
- **Patient Retention Years:** Currently `3 years`
- **New Provider Cost:** Currently `$20,000/month`

Search for these values in the JavaScript section and adjust as needed.

## Technical Details

### Technology Stack
- Pure HTML5, CSS3, JavaScript (no framework needed)
- [html2pdf.js](https://github.com/eKoopmans/html2pdf.js) for PDF generation
- No backend required (all calculations client-side)
- No dependencies other than html2pdf CDN

### Browser Compatibility
- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

### Calculations Performed

1. **Total Capacity:** providers × slots/day × 20 work days
2. **Current Utilization:** current patients ÷ available slots
3. **Effective Conversion:** conversion rate × (1 - no-show rate)
4. **Growth Scenarios:** utilization under 20%, 50% demand increase
5. **CAC:** ad spend ÷ patients from ads
6. **ROI:** (LTV ÷ CAC)
7. **Burnout Risk:** comparison to threshold

### Data Privacy
- No data is stored or transmitted
- All calculations happen in the browser
- No cookies or tracking (except Google Analytics if configured)
- Results are not saved (user can download PDF)

## Customization Guide

### Change Colors

Main brand colors are defined in the CSS section:

- **Primary CTA (Orange):** `#FF8C00`
- **Headings/Dark Blue:** `#003d66`
- **Safe Status:** `#28a745` (green)
- **Caution Status:** `#ffc107` (yellow)
- **Risky Status:** `#dc3545` (red)

Search and replace these hex codes to match your brand.

### Modify Questions

All questions are in the HTML sections with IDs like `section-1`, `section-2`, etc.

To add/modify questions:
1. Update the HTML structure
2. Update the `calculateAndShowResults()` function to use the new data
3. Update progress bar maximum (currently 11 questions)

### Adjust Recommendations

The `generateRecommendation()` function creates the strategic recommendations based on utilization thresholds. Modify the logic to match your methodology.

## File Structure

```
diagnostic-tool/
├── index.html          # Complete single-page application
└── README.md          # This file
```

Everything is contained in one HTML file for maximum portability.

## Testing

### Manual Testing Checklist

- [ ] Intro screen displays correctly
- [ ] All 11 questions render properly
- [ ] Sliders update values in real-time
- [ ] Dual slider (Q8) maintains 100% total
- [ ] Conditional questions show/hide based on selections
- [ ] Progress bar updates as you advance
- [ ] Previous/Next buttons work correctly
- [ ] Results calculate accurately
- [ ] Growth scenarios show correct status colors
- [ ] PDF download generates properly
- [ ] Mobile responsive on phone/tablet
- [ ] CTA button links to correct URL

### Test Scenarios

**Scenario 1: Under-utilized Practice**
- 5 providers, 8 slots/day, 60% utilization
- Should show "UNDER-UTILIZED" status
- Recommendation: Scale demand aggressively

**Scenario 2: Balanced Practice**
- 7 providers, 10 slots/day, 78% utilization
- Should show "BALANCED" status
- Recommendation: Grow carefully

**Scenario 3: Overloaded Practice**
- 4 providers, 12 slots/day, 92% utilization
- Should show "OVERLOADED" status
- Recommendation: Fix operations first

## Analytics Events Tracked

If Google Analytics is configured, these events are tracked:

1. `diagnostic_complete` - When user completes all questions
2. `pdf_download` - When user downloads PDF

You can add more events by using:
```javascript
gtag('event', 'event_name', {
    'event_category': 'Category',
    'event_label': 'Label',
    'value': 1
});
```

## Troubleshooting

**PDF not downloading:**
- Check browser console for errors
- Ensure html2pdf.js CDN is accessible
- Try a different browser

**Calculations seem wrong:**
- Verify all inputs are filled
- Check JavaScript console for errors
- Review assumptions in code

**Mobile layout broken:**
- Clear browser cache
- Test in private/incognito mode
- Check for CSS conflicts if embedded in larger site

## License & Usage

This tool is proprietary to your organization.

**Do not:**
- Share the source code publicly
- Redistribute to competitors
- Remove branding/attribution

## Support & Customization

For custom modifications or support, refer to your development team or the original developer.

## Next Steps

1. Test the tool thoroughly with sample data
2. Deploy to your website
3. Set up Google Analytics tracking
4. Monitor completion rates and engagement
5. A/B test different copy/recommendations
6. Collect feedback from actual users

---

**Built for:** Healthcare practice growth leaders who need strategic clarity, not marketing fluff.
