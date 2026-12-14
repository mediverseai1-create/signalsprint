# SignalSprint

Outbound research, signals and follow-up in one workspace. Next.js (App Router), TypeScript, Tailwind, Supabase and Gemini.

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev                  # http://localhost:3000
npm test                     # unit and database security tests
```

`npm run art` regenerates the original imagery. Design audit: `docs/AUDIT.md`.

## Supabase setup
1. Create a project and run `supabase/schema.sql` in the SQL editor (safe to re-run).
2. Authentication → URL configuration: set the Site URL to your domain and add `https://your-domain.com/auth/confirm**` to the redirect URLs.
3. Keep **Confirm email** switched on: team invitations are claimed by confirmed email address.
4. Configure custom SMTP before launch; the built-in mailer is heavily rate limited.

## Deploy on Hostinger (Node.js Web App)
Needs a plan that includes Node.js Web Apps (check the current plan list).

1. hPanel → Websites → Add website → Node.js Web App → import this repository from GitHub, branch `main`.
2. Framework: Next.js. Node version: 22 (or 24).
3. Build command: `npm run build` (keep the Webpack flag: Turbopack fails on Hostinger). Start command: `npm start`. Output directory: `.next`.
4. Add the variables below **before the first build**. `NEXT_PUBLIC_*` values are compiled in, so redeploy after changing them.
5. Deploy, then open `/api/health` to confirm `supabase` and `ai` are `true`.
6. Custom domain: add it to the website in hPanel, point its DNS to the records hPanel shows (keep existing MX records), enable SSL, then update `NEXT_PUBLIC_SITE_URL` and the Supabase URLs and redeploy.

| Variable | Needed for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Email links |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Accounts and data |
| `SUPABASE_SERVICE_ROLE_KEY` | Signals API, scheduled plays, plan activation, credit refunds |
| `GEMINI_API_KEY`, `GEMINI_MODEL` | Agent, drafts, research |
| `PAYMENT_LINK_BASE`, `PAYMENT_LINK_PRO` | Upgrade buttons |
| `BILLING_ADMIN_SECRET` | Activating paid plans |
| `CRON_SECRET` | Scheduled plays |

## Activating a paid plan
The customer pays with your link and presses "I have paid", which records a reference. **Verify the money arrived** in your payment provider, then:

```bash
curl -X POST https://your-domain.com/api/billing/activate -H "Authorization: Bearer $BILLING_ADMIN_SECRET" -H "Content-Type: application/json" -d '{"reference":"SS-XXXXXXXXXX","days":31}'
```
Use `"action":"reject"` to decline. Business plans: create the request row in Supabase, or set `plan` and `plan_renews_at` on the workspace directly. Access ends when `plan_renews_at` passes.

## Scheduled plays
Add a cron job (hPanel → Advanced → Cron Jobs), for example daily:

```bash
curl -s -X POST https://your-domain.com/api/cron/plays -H "Authorization: Bearer YOUR_CRON_SECRET"
```
Each run scans up to 25 companies per Business workspace.

## Known limits
- No bundled contact database, automatic email sending, inbox reply detection, power dialer, call recording or CRM sync.
- Legal pages are templates and need review.
- Public forms have only a honeypot; leads are read in the Supabase table editor.
