# Northmen Construction — Website & Admin

A production-ready Next.js (App Router + TypeScript + Tailwind CSS) website
and admin dashboard for Northmen Construction, a home renovation company
serving Stoney Creek, Hamilton, Oakville and the GTA.

## Tech Stack

- Next.js (App Router), TypeScript, Tailwind CSS
- MongoDB Atlas + Mongoose
- Session-based admin auth (bcryptjs + HTTP-only cookies)
- Zod validation, React Hook Form
- react-hot-toast notifications, lucide-react icons
- Image uploads stored in MongoDB (no disk writes — serverless safe)

## 1. Install

```bash
npm install
```

## 2. Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/northmen?retryWrites=true&w=majority
ADMIN_EMAIL=admin@northmenconstruction.com
ADMIN_PASSWORD=ChangeThisPassword123!
SESSION_SECRET=a-long-random-string
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Setting up MongoDB Atlas

1. Create a free cluster at https://www.mongodb.com/cloud/atlas.
2. Create a database user (Database Access) with a strong password.
3. Under Network Access, allow your IP (or `0.0.0.0/0` for simplicity during
   development / when deploying to a serverless platform with dynamic IPs).
4. Grab the connection string from "Connect > Drivers" and paste it into
   `MONGODB_URI`, replacing `<password>` and adding a database name
   (e.g. `/northmen`) before the query string.

## 3. Seed the Database

The seed script creates the first admin user, default site settings,
homepage hero content, the 5 services, and the 10 FAQs. It also seeds a
small set of clearly-labeled **demo testimonials** — it does **not** create
fake team members or fake completed projects, since those should reflect
real people and real work.

```bash
npm run seed
```

Re-running the script is safe — it skips anything that already exists.

## 4. Local Development

```bash
npm run dev
```

Visit http://localhost:3000 for the public site and
http://localhost:3000/admin/login to sign in with your seeded admin
credentials.

## 5. How Admin Auth Works

- `AdminUser` stores an email, a bcrypt password hash, a name and a role.
- On login, the server verifies the password with bcrypt, creates an
  `AdminSession` document (`userId`, a **hash** of a random session token,
  and an expiry date), and sets an HTTP-only cookie containing only the raw
  random token — never the hash, never the user id.
- Every admin page and `/api/admin/*` route calls `requireAdmin()` /
  `requireAdminOrRedirect()`, which reads the cookie, hashes the token, and
  looks up a matching non-expired `AdminSession`. If nothing matches, the
  page redirects to `/admin/login` and the API route returns 401.
- Cookies are `httpOnly`, `sameSite=lax`, and `secure` in production.
- Login and the public contact form are both rate-limited (a small
  in-memory limiter — sufficient for a single-instance deployment; swap in
  Redis/Upstash if you scale to multiple instances).

## 6. Image Uploads — Why Not `public/uploads`

Serverless platforms (including Vercel) use ephemeral, read-only-at-runtime
filesystems for most deployments — anything written to disk during a
request can disappear on the next cold start or the next deploy. To avoid
that entirely, uploaded images are never written to disk:

- `POST /api/upload` (admin-only) accepts a `multipart/form-data` upload,
  validates the folder (`products`, `gallery`, `pages`, `misc`) and MIME
  type (JPEG/PNG/WEBP/GIF only, max 8MB), generates a random filename
  (ignoring the original filename entirely), and stores the raw bytes as a
  `Buffer` inside a `StoredUpload` MongoDB document.
- `GET /api/uploads/[folder]/[filename]` is public (no auth) and streams
  the binary back with the correct `Content-Type` and a
  `Cache-Control: public, max-age=31536000, immutable` header, after
  validating the folder and sanitizing the filename against path traversal.
- Every place in the app that stores an image reference (Services,
  Projects, Team, Testimonials, Site Settings) stores **only the returned
  URL string** (`/api/uploads/{folder}/{filename}`) — never binary data —
  via the reusable `LocalImageField` admin component.
- `deleteStoredUploadByUrl()` cleans up the underlying `StoredUpload`
  document whenever an image is replaced or its parent record is deleted.
- `resolveImageSrc()` on the frontend gracefully falls back to a stock
  placeholder image if a record has no image or references the old
  (never-used-in-production) `/uploads/` disk convention.

This means the app works identically on Vercel, on a traditional Node
server, or in Docker — no volume mounts or object storage required (though
you're welcome to swap in S3/R2 later if upload volume grows significantly).

## 7. Deployment (Vercel)

1. Push this repository to GitHub (not done automatically by this tooling —
   see note below).
2. Import the repo in Vercel.
3. Add the four environment variables from `.env.local` in the Vercel
   project settings (Production and Preview).
4. Deploy. Run `npm run seed` **locally** once (pointed at the same
   `MONGODB_URI`) to create your admin user before logging in on the live
   site — the seed script is not run automatically during the Vercel build.

## 8. Editing Content From the Admin Dashboard

Log in at `/admin/login`. From the sidebar you can manage:

- **Dashboard** — quick stats (leads, new leads, services, projects, team, testimonials).
- **Leads** — every contact form submission, with a status pipeline
  (New → Contacted → Quoted → In Progress → Closed/Archived) and internal
  notes.
- **Services** — the 5 service categories shown on the homepage and
  `/services` (title, description, bullet points, image, publish toggle,
  reorder).
- **Projects** — the "Project Inspiration" gallery (title, category,
  location, cover image, featured/published toggles, reorder).
- **Team** — team members shown on `/our-team`. If none are marked
  active, the public page automatically falls back to a professional
  values layout instead of showing an empty page.
- **Testimonials** — client testimonials shown on the homepage and
  `/testimonials`, each flagged `isDemoData` so you always know which
  ones are placeholders versus real client feedback.
- **FAQ** — the accordion shown on `/faq` (also emitted as FAQPage
  JSON-LD for SEO).
- **Settings** — business info, logo, contact details, service areas,
  social links, the senior discount banner text/toggle, CTA button
  labels, and default SEO title/description.
- **Pages** — the homepage hero heading/subheading copy.

All image fields use the same upload widget (upload / replace / remove
with a live preview and upload-in-progress state).

## 9. Security Notes

- All input is validated and sanitized server-side with Zod — the
  client-side validation is a UX convenience only.
- Every `/admin/*` page and `/api/admin/*` route requires a valid admin
  session; there is no client-side-only gate.
- Contact form and login are rate-limited per IP.
- Upload routes validate an explicit folder whitelist and MIME whitelist,
  reject files over 8MB, ignore the client-supplied filename entirely (a
  random filename is generated server-side), and the public download route
  rejects any filename containing `..`, `/`, `\`, or characters outside
  `[a-zA-Z0-9._-]` to prevent path traversal. SVG uploads are not permitted.
- No stack traces or internal error details are ever returned to the
  client — errors are logged server-side and a generic message is
  returned.
- The only `dangerouslySetInnerHTML` usage in the app is for JSON-LD
  structured data, which is always `JSON.stringify`'d server-generated
  data, never raw user input.

## 10. Known Limitations / Notes for This Build

- **No live MongoDB connection was available in the environment this app
  was built in.** Every database access is wrapped so that a missing/failed
  connection degrades gracefully instead of crashing — public pages fall
  back to sensible in-code defaults (e.g. the 5 services, 10 FAQs, demo
  testimonials) when the database is empty or unreachable, and
  `lib/mongodb.ts` connects lazily on first use rather than at build time,
  so `next build` succeeds without a database. Once you point
  `MONGODB_URI` at a real cluster and run `npm run seed`, everything reads
  from and writes to MongoDB as normal.
- Pages and API routes that need per-request data are explicitly marked
  `export const dynamic = "force-dynamic"` so Next.js never tries to
  statically prerender them at build time against an unavailable database.
- The in-memory rate limiter resets on every server restart and is not
  shared across multiple server instances — fine for a single-instance
  deployment (e.g. one Vercel serverless region acting as one logical
  limiter is not guaranteed across cold starts/regions either, so treat it
  as a basic abuse deterrent, not a hard security boundary).

## Commands Reference

```bash
npm install       # install dependencies
npm run seed      # create admin user + seed default content (needs env vars)
npm run dev       # start local dev server
npm run lint      # run ESLint
npx tsc --noEmit  # type-check
npm run build     # production build
npm start         # run the production build locally
```
