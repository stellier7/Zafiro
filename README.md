# Zafiro — Luxury Architectural Finishes Website

A premium, mobile-first marketing website for Zafiro, a ceramic and architectural finishes brand in Honduras.

## About the Project

Zafiro specializes in ceramic/porcelain tiles, wall finishes, bathroom solutions, and construction finishes, serving homeowners, architects, interior designers, contractors, developers, and wholesale buyers.

This is a **showroom experience, not a hardware catalog** — designed to create desire and make it easy for visitors to take action via WhatsApp or showroom visits.

## Design Philosophy

- **Dark, moody palette**: Graphite-toned with sapphire accents for quiet luxury
- **Mobile-first**: Optimized for WhatsApp/social/QR/NFC traffic
- **Material tactility**: Signature "close-up reveal" animation on material cards
- **Typography**: Fraunces (display) + Inter (body/UI) for architecture magazine feel
- **Focus on desire**: Every design choice filtered through "does this make someone want to reach out?"

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **React 19**

## Project Structure

```
/app              → Next.js app directory
  /globals.css    → Global styles with Zafiro color system
  /layout.tsx     → Root layout with SEO metadata
  /page.tsx       → Homepage assembling all sections

/components       → Reusable UI components
  /Hero.tsx
  /About.tsx
  /Collections.tsx
  /MaterialCard.tsx
  /ProductCatalog.tsx
  /ProductCard.tsx
  /InspirationGallery.tsx
  /NewArrivals.tsx
  /B2BSection.tsx
  /Showroom.tsx
  /FinalCTA.tsx
  /Button.tsx
  /WhatsAppButton.tsx

/config           → Site configuration
  /site.ts        → Contact info, showroom details (PENDING real data)

/data             → Content data
  /collections.ts → 9 collection categories with Spanish descriptions
  /products.ts    → Sample products across collections

/lib              → Utility functions
  /utils.ts       → WhatsApp URL generation, Maps, hooks
```

## Placeholder Content

The following are awaiting real content:

- **Images**: All placeholder paths marked with `// PENDING: Real images`
- **Showroom details**: Address, hours, coordinates in `config/site.ts`
- **Contact info**: WhatsApp number, phone, email marked as `// PLACEHOLDER`

All placeholder locations are clearly commented for easy search and replacement.

## Color System

```css
--zf-graphite: #232326       /* Primary dark surface */
--zf-charcoal-deep: #17171A  /* Hero/footer depth */
--zf-sapphire: #24425F       /* Accent (CTAs, hover) */
--zf-stone: #B9B4AC          /* Secondary text */
--zf-white: #F6F4F0          /* Primary text */
```

## Key Features

1. **Material Close-Up Reveal**: Signature zoom/pan animation on collection and product cards
2. **WhatsApp Integration**: Direct quote/appointment requests throughout
3. **9 Collections**: Organized by design inspiration (Mármol, Piedra natural, Madera, Cemento, etc.)
4. **B2B Section**: Dedicated section for architects, builders, distributors
5. **Showroom Section**: Light-surface breakout with map integration
6. **SEO-Ready**: Semantic HTML, proper heading hierarchy, Spanish lang attribute

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view in browser.

## Next Steps (Post-Launch)

1. Replace all placeholder images with real photography
2. Update `config/site.ts` with actual contact details
3. Add Google Maps embed to Showroom section
4. Consider CMS integration (Sanity/Contentful) for easy content management
5. Add product detail pages (`/productos/[slug]`)
6. Add collection detail pages (`/colecciones/[slug]`)
7. Implement catalog PDF download
8. Add image optimization and lazy loading

## Browser Support

Optimized for modern browsers with progressive enhancement:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari 15+
- Mobile browsers (iOS Safari, Chrome Android)

## Accessibility

- Semantic HTML structure
- Keyboard navigation support
- Sufficient color contrast (tested against WCAG AA)
- Alt text ready (pending real images)
- Screen reader friendly

---

**Built for Zafiro** — Acabados arquitectónicos de lujo en Honduras
