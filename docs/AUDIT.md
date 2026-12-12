# Reference audit and implementation checklist

Reference: unifygtm.com, audited 12 Dec 2026 (public pages only; the signed-in app is behind login and was not accessed).

## Page inventory (sitemaps)
- Marketing (Webflow): home, about, pricing, 8 product pages (agents, data, signals, sequencing, deliverability, dialer, plays, analytics), 8 solution pages (BDR, AE, sales leaders, RevOps, marketing, sales-led, PLG, expansions), customers (+18), blog (+32), changelog (+40), events (+16), resources (+14), careers, partners (+19), partner program, get-started, legal (5), explore (621).
- Programmatic: insights (2117), integrations (100), use-cases (78).

**Deliberately not reproduced:** the ~2,800 programmatic SEO pages (insights/explore), per-event and per-partner detail pages, referral and "The Jump" job pages.

## Homepage order
1. Dark announcement bar
2. Sticky header: logo, Product/Solutions dropdowns, Customers, Resources dropdown, Pricing, Sign in, Book a Demo, dark CTA
3. Huge serif headline + motion-blur photo with animated prompt box
4. Headline statistic + logo strip
5. Full-bleed photo band with white card: role tabs (SDR/AE/Leader/Marketing/RevOps) + two stats
6. Centred heading, paragraph, 4-step accordion with chat mock window
7. Customer story grid (2 rows x 5)
8. "Level up" toolkit: intro + geometric graphic, 6 module blocks with pill tags
9. Photo CTA + inset white footer card (5 columns, case studies, blog, mark, legal)

## Design system
- Background #FFFFF9, ink #241E20, muted #A3A3A3, surface #F8F7F3, accent #FF3D00
- Headings: Feature Text (commercial) -> Newsreader. Body: Saans (commercial) -> Instrument Sans.
- H1 72px/1.0, -0.04em; H2 50px/1.05; body 16px/1.4, -0.01em
- Container 1240px; radius 4px (buttons), 8-12px (panels); hairline borders
- Mobile: announcement bar, logo + CTA + hamburger, stacked sections, 20px gutters

## Product features and pricing
Chat agent, contact/company data, signals, sequencing (email/call/social), dialer, automated plays, deliverability, analytics, integrations.
Plans: Free $0 (limited credits, 3 seats) / Base $20 seat (800 credits) / Pro $60 seat (2,400 credits, popular) / Business custom.

## Honest adaptations (SignalSprint has no data licence, customers or history)
| Reference | SignalSprint |
|---|---|
| 1.1B contact database | Your own contacts: CSV import, manual entry, website research |
| 40+ paid data vendors | Public sources: company websites, public job boards, news RSS, DNS |
| Customer stories, logos, pipeline totals | Playbooks labelled as examples; no invented customers or results |
| Managed mailboxes, power dialer | SPF/DKIM/DMARC checks; click-to-call with call logging |
| Automatic email sending | Drafts open in your mail client; you mark them sent |

## Checklist
- [ ] Design system, header, dropdowns, mobile menu, footer
- [ ] Home (all 9 sections)
- [ ] Product x8, Solutions x8, Pricing
- [ ] Playbooks, blog, resources, changelog, events, careers, partners, integrations, use cases, docs, contact, demo, about, legal, trust
- [ ] Auth: signup, login, logout, forgot, reset, protected routes
- [ ] Database schema + RLS
- [ ] App: overview, agent chat, contacts, companies, signals, sequences, tasks, dialer, plays, deliverability, analytics, integrations, settings, billing, notifications
- [ ] AI (Gemini), usage credits, payment links + verified activation
- [ ] Tests, visual comparison, Hostinger notes, push
