# YYT Business Website

This repository now contains a full-stack Next.js app for Yeshi Yetsho Transport & Export with:

- public marketing pages
- admin login and CRUD for products
- admin login and CRUD for gallery items
- PostgreSQL + Prisma
- Cloudinary uploads for images and videos
- contact form delivery to Google Sheets

## Stack

- Next.js App Router
- React 19
- Tailwind CSS v4
- Prisma + PostgreSQL
- Cloudinary
- Google Sheets API

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and fill in the values:

```bash
copy .env.example .env
```

3. Generate the Prisma client and push the schema to PostgreSQL:

```bash
npm run db:generate
npm run db:push
```

4. Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

`DATABASE_URL`
PostgreSQL connection string for Prisma.

`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `AUTH_SECRET`
Credentials and signing secret for the admin panel.

`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `CLOUDINARY_FOLDER`
Required for signed direct uploads and optimized delivery.

`GOOGLE_SHEETS_SPREADSHEET_ID`, `GOOGLE_SHEETS_SHEET_NAME`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_SERVICE_ACCOUNT_PRIVATE_KEY`
Used by the contact form route to append submissions into a Google Sheet.

## Notes

- Product and gallery pages will render empty states until Prisma has data.
- Cloudinary delivery URLs use `f_auto` and `q_auto` to keep media fast and optimized.
