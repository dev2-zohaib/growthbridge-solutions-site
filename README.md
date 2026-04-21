# GrowthBridge Marketing & Technology Solutions Website

A polished multi-page business website built from scratch with **Next.js 14**, **TypeScript**, and **Tailwind CSS** for GrowthBridge Marketing & Technology Solutions.

## Pages
- Home
- Services
- About
- Contact

## Features
- Responsive multi-page layout
- Global navigation and footer
- SEO-aware metadata and semantic heading hierarchy
- Structured content blocks aligned to performance marketing, analytics, automation, CRM integrations, lead generation, and scalable marketing infrastructure
- Contact form UI with client-side validation and static-friendly fallback via pre-filled `mailto:` link
- JSON-LD structured data for a professional service
- Unit tests for contact form validation flow
- Clean, maintainable component structure

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Vitest + Testing Library

## Local Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000`

## Production Build
```bash
npm run build
npm run start
```

## Testing
Run linting and tests:
```bash
npm run lint
npm run test
```

## Content Update Instructions
The original task requested integrating drafted copy from a Google Doc URL, but no accessible document content was available in the execution context. To keep delivery complete, the site includes clearly marked placeholders that can be replaced with approved copy quickly.

### Placeholder file locations
- `content/site.ts`
  - `pageCopy.homePlaceholder`
  - `pageCopy.servicesPlaceholder`
  - `pageCopy.aboutPlaceholder`
  - `pageCopy.contactPlaceholder`

### Recommended content workflow
1. Copy finalized text from the source document.
2. Replace the corresponding `pageCopy` placeholder strings in `content/site.ts`.
3. If needed, expand page sections directly in:
   - `app/page.tsx`
   - `app/services/page.tsx`
   - `app/about/page.tsx`
   - `app/contact/page.tsx`
4. Re-run:
   ```bash
   npm run build
   npm run test
   ```

## Project Structure
```text
app/
  about/page.tsx
  contact/page.tsx
  services/page.tsx
  globals.css
  icon.svg
  layout.tsx
  page.tsx
components/
  contact-form.tsx
  cta-banner.tsx
  logo.tsx
  metrics-strip.tsx
  section-heading.tsx
  service-grid.tsx
  site-footer.tsx
  site-header.tsx
content/
  site.ts
lib/
  seo.ts
__tests__/
  contact-form.test.tsx
README.md
```

## Notes
- The form currently uses client-side validation and a static-friendly email fallback instead of a backend submission endpoint.
- Update `metadataBase` in `lib/seo.ts` if deploying to a different production domain.
