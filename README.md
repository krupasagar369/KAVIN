# Kavin Group — Next.js 16 website starter

## Run
```bash
npm install
npm run dev
```
Visit http://localhost:3000

## Stack
Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Motion, class-variance-authority, tailwind-merge, clsx.

## Pages
- `/` group landing page
- `/transportation` transportation division
- `/textiles` textile product catalog with client-side enquiry basket
- `/business-solutions` corporate solutions division

## Important before launch
- All copy, service offerings and photos are illustrative and require client approval.
- Replace `hello@kavin.example` with the real business contact.
- Product basket is an enquiry demo, not a real ecommerce checkout.
- For ecommerce production, integrate a catalog database/CMS, auth if needed, payment provider, order management, tax, shipping, stock, policies and transactional emails.
- Remote Unsplash images are placeholders and require usage/licensing review.
- Add verified business address, social profiles, policies, SEO schema and real contact form.
- Check contrast, keyboard access and performance on target devices.

## WhatsApp textile enquiries

Create `.env.local` in the project root and set:

```env
NEXT_PUBLIC_KAVIN_WHATSAPP_NUMBER=919876543210
```

Replace the example with Kavin's actual WhatsApp-enabled business number, including country code, digits only (no `+`, spaces or dashes). Restart the dev server after changing it. Until a valid number is configured, the enquiry button is intentionally disabled to avoid sending messages to the wrong recipient. The customer must press **Send** in WhatsApp; the website does not send messages automatically.

The textile product list in `app/textiles/page.tsx` is sample content. Replace with verified photos, product details and categories before launch. No payments, checkout, accounts, inventory or order management are included.


## Organized project layout
The Next.js App Router pages are in `src/app`, shared components in `src/components`, utilities in `src/lib`, and optional local images in `public/images`. The current sample images still load from external Unsplash URLs; the local image directories are ready for your client assets. Copy `.env.example` to `.env.local` and set the real WhatsApp number.
