# Hosting: website on Vercel, admin panel + MySQL on Hostinger

Same GitHub repo, two deployments, one database.

```
Visitors ──► Vercel (www.ilyanadigital.com) ──reads──┐
                                                     ▼
Team ─────► Hostinger (admin.ilyanadigital.com) ──► Hostinger MySQL
                 └── after every save, pings Vercel /api/revalidate
```

## 1. MySQL on Hostinger
1. hPanel → Databases → MySQL Databases → create database + user (note name, user, password).
2. hPanel → Databases → **Remote MySQL** → add host `%` (any IP) for that database.
   Vercel has no fixed IP, so this is needed for the website to read it.
   Use a long random password for this user.
3. Host for remote connections is shown on the Remote MySQL page (e.g. `srv123.hstgr.io`), port 3306.

`DATABASE_URL=mysql://USER:PASSWORD@HOST:3306/DBNAME`
(URL-encode special characters in the password, e.g. `@` → `%40`.)

## 2. Admin panel on Hostinger (Node.js app)
Needs a plan with **Node.js apps** (Business / Cloud / VPS).
1. hPanel → Websites → Add website → **Node.js app** → connect the GitHub repo, branch `main`.
2. Build command `npm run build`, start command `npm start`, Node 20+.
3. Subdomain: `admin.ilyanadigital.com`.
4. Environment variables:

| Name | Value |
|---|---|
| DATABASE_URL | from step 1 (can use `localhost` as host here) |
| ADMIN_SESSION_SECRET | 48+ random characters |
| ADMIN_ONLY | `true` |
| NEXT_PUBLIC_SITE_URL | `https://www.ilyanadigital.com` |
| PUBLIC_SITE_REVALIDATE_URL | `https://www.ilyanadigital.com/api/revalidate` |
| REVALIDATE_SECRET | 32+ random characters (same on Vercel) |
| SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM, TRANSCRIPT_TO | Hostinger email (optional) |

5. Open `https://admin.ilyanadigital.com/admin/setup` once → creates tables, loads all content, first admin.

## 3. Website on Vercel
Project → Settings → Environment Variables (Production), then Redeploy:

| Name | Value |
|---|---|
| DATABASE_URL | same database, remote host from step 1.3 |
| ADMIN_ENABLED | `false` |
| REVALIDATE_SECRET | same value as on Hostinger |
| NEXT_PUBLIC_SITE_URL | `https://www.ilyanadigital.com` |
| SMTP_… | same as Hostinger (so contact forms email you) |

## How updates flow
Save in admin → written to MySQL → admin pings Vercel `/api/revalidate` → live site shows the change within seconds.
If the ping ever fails, pages still refresh on their own within the normal cache time.

If the database is unreachable, the website keeps working with its built-in content.
