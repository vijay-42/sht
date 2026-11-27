# sht

Website for **SHT Healthcare Services**, a medical travel coordinator in Bengaluru for patients from the GCC and Africa.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## Where to edit content

- Contact details, phone, email, navigation: `src/lib/site.ts`
- Specialties, treatments, FAQs, videos, gallery, blog posts: `src/lib/content.ts`
- Images: `public/images/`

## Enquiry form email

Copy `.env.example` to `.env.local` and set `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM`.
Without a key, enquiries are written to the server log.
