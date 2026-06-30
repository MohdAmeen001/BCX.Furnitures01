# Bombay ClassicX Furniture

A small production-quality furniture e-commerce catalog built with Next.js App Router, React, TypeScript, Tailwind CSS, Prisma, SQLite, and Next.js API routes.

Customers do not pay online. Product pages open WhatsApp with the product name, model number, price, product link, and availability request prefilled.

## Features

- Premium responsive homepage
- Products page with search and category filters
- Product details with image gallery and related products
- Sticky navbar and WhatsApp contact button
- Admin dashboard for adding, editing, deleting, and uploading 4-5 product images
- Prisma SQLite database with seed data
- 3 categories: Beds, Sofas, Dining Tables
- 15 sample products

## Local Setup

```bash
npm install
npx prisma migrate dev
npm run dev
```

Open `http://localhost:3000`.

## Useful Commands

```bash
npx prisma studio
npm run build
```

## Environment

Copy `.env.example` to `.env` if needed:

```bash
DATABASE_URL="file:./dev.db"
```

Optional:

```bash
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

## Project Structure

```text
app/
  admin/
  api/products/
  products/
  about/
  contact/
components/
lib/
prisma/
public/images/products/
```

## Product Management

Visit `/admin` to add, edit, or delete products. Image uploads are stored as data URLs in SQLite, which keeps this demo simple and fully local. For a larger production deployment, move uploaded images to object storage or local disk storage and keep only URLs in the database.
