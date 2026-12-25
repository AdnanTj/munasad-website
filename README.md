# Munasad Crestpoint Limited — website

The company website for Munasad Crestpoint Limited. It has public pages for each business division, a project portfolio, a quote request form, and a private admin panel for managing projects and quote enquiries.

## Tech stack

- **Next.js 16** (App Router, Server Actions), **React 19**, **TypeScript**
- **Tailwind CSS 4**
- **MySQL** via **Prisma 7** (MariaDB driver adapter)
- **Cloudinary** for project photos (uploaded from the admin panel straight to Cloudinary)
- **Resend** for quote request emails (optional: enquiries are always saved to the admin inbox)

## Getting started

Requirements: Node.js 20 or newer (22 recommended) and a MySQL 8 database.

```bash
npm install                  # also generates the Prisma client
cp .env.example .env.local   # then fill in the values (see below)
docker compose up -d         # local MySQL on port 3306, matching .env.example
npm run db:migrate           # create the tables
npm run dev                  # http://localhost:3000
```

If you don't use Docker, point `DATABASE_URL` at any MySQL 8 server. On the original development machine, `npm run db:start` starts a portable MySQL install in `%LOCALAPPDATA%\munasad-mysql`.

## Environment variables

Keep them in `.env.local` for local work. That file is gitignored, so never commit it. In production, set them in the hosting control panel.

| Variable                                                               | Required | Purpose                                                                                                |
| ---------------------------------------------------------------------- | -------- | ------------------------------------------------------------------------------------------------------ |
| `DATABASE_URL`                                                         | Yes      | `mysql://user:password@host:3306/database`                                                             |
| `AUTH_SECRET`                                                          | Yes      | Signs admin sessions. At least 32 random characters.                                                   |
| `ADMIN_EMAIL`                                                          | Yes      | Admin login email                                                                                      |
| `ADMIN_PASSWORD`                                                       | Yes      | Admin password. Use a bcrypt hash in production (see [Admin panel](#admin-panel)).                     |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | No       | Enables photo uploads in the admin panel                                                               |
| `RESEND_API_KEY`                                                       | No       | Enables quote request emails                                                                           |
| `RESEND_FROM`                                                          | No       | Sender address. It must be on a domain verified in Resend.                                             |
| `NOTIFY_EMAIL`                                                         | No       | Where quote emails go (defaults to the company email)                                                  |
| `NEXT_PUBLIC_SITE_URL`                                                 | Yes      | The public URL, e.g. `https://example.com`. Used for the sitemap, canonical links and social previews. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER`                                          | No       | WhatsApp number for the chat button, in international format without `+`                               |

Generate a secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

`NEXT_PUBLIC_*` values are built into the site. Changing one requires a rebuild or redeploy.

## Scripts

| Command                       | What it does                                                    |
| ----------------------------- | --------------------------------------------------------------- |
| `npm run dev`                 | Development server                                              |
| `npm run build`               | Applies database migrations, then builds for production         |
| `npm run build:app`           | Builds without touching the database                            |
| `npm start`                   | Runs the production build                                       |
| `npm run lint`                | ESLint                                                          |
| `npm run typecheck`           | TypeScript check                                                |
| `npm run format`              | Formats everything with Prettier                                |
| `npm run db:migrate`          | Creates and applies a migration after editing the Prisma schema |
| `npm run db:deploy`           | Applies pending migrations (production)                         |
| `npm run db:studio`           | Browses the database in Prisma Studio                           |
| `npm run images:placeholders` | Creates placeholder images and regenerates `IMAGES_NEEDED.md`   |

## Project structure

```
src/
  app/(site)/        Public pages: home, about, divisions/[slug], projects, contact
  app/admin/         Admin panel (login, dashboard, enquiries, projects)
  components/        UI, site, admin and form components
  content/           Company info and division content (edit copy here)
  lib/               Database, auth, server actions, Cloudinary, rate limiting
  proxy.ts           Redirects signed-out visitors away from /admin
prisma/              Database schema and migrations
public/images/       Site photos, organised by division
```

### Editing site content

Most of the copy lives in two files, and every page reads from them:

- `src/content/company.ts`: contacts, offices, values, leadership, certificates
- `src/content/divisions.ts`: each division's text, services, products and images. A division only appears on the site when it has `enabled: true`.

The site copy must match the two company profile documents supplied by Munasad. Don't add figures or claims that aren't in them.

Projects are not stored in the code. They are added from the admin panel, and only projects marked **Published** appear on the site.

## Admin panel

Go to `/admin` on the site. Signed-out visitors are sent to `/admin/login`. There is one admin account, and its login comes from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. Sessions last 8 hours. After 5 failed login attempts, that IP address is locked out for 15 minutes.

In the admin panel you can:

- **Enquiries:** read quote requests, change their status (New, Contacted, Closed), add internal notes, and search
- **Projects:** create and edit portfolio projects, upload photos, choose a cover photo, and publish or unpublish

To store the password as a bcrypt hash instead of plain text:

```bash
node -e "console.log(require('bcryptjs').hashSync(process.argv[1], 12))" "YourStrongPassword"
```

Set the output as `ADMIN_PASSWORD`, and keep logging in with the plain password. In a `.env` file, write each `$` in the hash as `\$`. Next.js would otherwise treat the `$` as a variable reference.

## Deployment (Hostinger)

The site is set up for Hostinger's managed Node.js web app hosting (Business plan or higher recommended).

1. In hPanel, create a **Web App** and import this GitHub repository. Choose **Node 22**.
2. Add a **MySQL database** to the site before the first deploy. Hostinger sets `DATABASE_URL` automatically. If you enter it yourself, use `127.0.0.1` as the host, not `localhost`.
3. Add the other environment variables from the table above.
4. Leave the build command as `npm run build`. It applies database migrations and then builds the site.
5. Connect the domain and enable SSL. Set `NEXT_PUBLIC_SITE_URL` to the final domain and redeploy.

Every push to `main` triggers a redeploy. When you change an environment variable, restart the app; when you change a `NEXT_PUBLIC_*` value, redeploy it.

The login lockout and the quote form's spam limit are kept in the server's memory. This works on Hostinger, where the site runs as a single process. If the site is ever moved to hosting with several instances (for example, serverless hosting), these limits need a shared store such as the database or Redis.
