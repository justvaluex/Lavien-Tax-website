# LaVien Tax Service Website

A professional, modern tax preparation and accounting services website built with Next.js and Tailwind CSS.

## 🚀 Features

- **Professional Design**: Clean, trustworthy design with navy green, and gold color palette
- **Fully Responsive**: Mobile-first design that works on all devices
- **SEO Optimized**: Proper meta tags, schema markup, and semantic HTML
- **Accessibility Compliant**: WCAG AA compliant with keyboard navigation
- **Fast Performance**: Optimized images, lazy loading, minimal JS
- **Secure**: Secure document upload portal integration ready

## 🎨 Brand Identity

**Colors:**
- Primary Navy: `#1A3A52` - Trustworthy, professional
- Primary Green: `#2E7D32` - Growth, stability  
- Accent Gold: `#C9A962` - Premium, success
- Neutral White: `#FFFFFF` - Clean, clear
- Light Gray: `#F5F5F5` - Subtle backgrounds
- Dark Gray: `#333333` - Readable text

**Typography:**
- Headings: Montserrat (modern, geometric)
- Body: Open Sans (highly readable)

**Logo Concepts:** See `/public/logos/LOGO_CONCEPTS.md` for 3 logo concepts

## 📁 Project Structure

```
lavien-tax-service/
├── src/
│   ├── app/              # Next.js App Router pages
│   │   ├── page.tsx      # Homepage
│   │   ├── layout.tsx    # Root layout
│   │   └── globals.css   # Global styles
│   ├── components/       # Reusable React components
│   │   ├── Header.tsx
│   │   └── Footer.tsx
│   └── lib/             # Utility functions
├── public/
│   ├── logos/           # Logo files and documentation
│   └── images/          # Images and assets
├── tailwind.config.js   # Tailwind CSS configuration
├── postcss.config.js    # PostCSS configuration
└── package.json         # Dependencies
```

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

## 🌐 Deployment

This site is ready for deployment to Vercel, Netlify, or any static hosting platform.

### Vercel Deployment
```bash
vercel deploy --prod
```

### Netlify Deployment
```bash
netlify deploy --prod
```

## 📄 Pages

- **Home** - Hero, trust bar, services overview, how-it-works, testimonials, FAQ preview
- **Services** - Individual service pages with details and CTAs
- **About** - Company story, team credentials, values
- **Pricing** - Transparent starting prices and quote requests
- **Resources** - Tax deadlines, document checklist, blog/tips
- **FAQ** - Comprehensive FAQ section
- **Contact & Booking** - Scheduler embed, contact form, phone, email, map
- **Secure Portal** - Document upload instructions and portal link

## 🔧 Configuration

Update the following in your environment variables:

```env
# Contact Information
PHONE_NUMBER=+15551234567
EMAIL=info@laven.com
ADDRESS=Your Business Address

# Booking Integration
CALENDLY_EMBED_CODE=your_calendly_embed_code

# Document Upload Portal
PORTAL_URL=https://your-secure-portal.com
```

## 🎯 SEO & Marketing

- Local SEO optimized for "tax preparation in [city]"
- Schema markup for LocalBusiness and Service
- Meta descriptions and titles for all pages
- Alt text for all images
- Fast loading times optimized

## 📞 Support

For questions or support, contact info@laven.com

## 📝 License

Proprietary - All rights reserved © 2026 LaVien Tax Service

---

Built with ❤️ using Next.js and Tailwind CSS
