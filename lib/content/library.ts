// Playbooks are illustrative workflows, not customer stories. No results are claimed.
const pb = (slug: string, name: string, hook: string, situation: string, steps: string[]) => ({ slug, name, hook, situation, steps });
export const playbooks = [
  pb("hiring-signal", "Hiring signal", "Reach teams as they add sellers", "A target account posts sales roles. New hires need tools and a process, so the timing is good.", ["Add the account with its domain and job board name", "Run a signal scan", "Filter contacts to sales leadership", "Enrol them in a short three-step sequence"]),
  pb("funding-news", "Funding news", "Congratulate, then be useful", "News of a raise usually means new targets. Offer one concrete idea instead of a generic pitch.", ["Scan accounts for news", "Draft an opener that cites the headline", "Follow with a call four days later"]),
  pb("site-change", "New positioning", "Notice a changed story first", "A rewritten homepage hints at new priorities.", ["Scan to record a baseline", "Scan again later", "Write about the change you observed"]),
  pb("event-follow-up", "Event follow-up", "Work the badge list the same week", "Conference contacts cool quickly.", ["Import the list as CSV", "Ask the agent to group by role", "Enrol each group in a tailored sequence"]),
  pb("trial-users", "Trial sign-ups", "Help new users before they stall", "Product events reveal who is exploring.", ["Send sign-up events to the signals API", "Create a play on product events", "Offer a short walkthrough"]),
  pb("dormant", "Dormant deals", "Reopen quiet conversations", "Old opportunities deserve a fresh reason.", ["Scan dormant accounts", "Reference what changed", "Keep the ask small"]),
  pb("warm-intro", "Warm introductions", "Ask the people who know you", "Your own contacts are often the shortest path.", ["Tag friendly contacts in notes", "Ask the agent who is linked to the account", "Send a forwardable note"]),
  pb("founder-led", "Founder outreach", "Thirty thoughtful notes a week", "Early companies sell best when the founder writes.", ["Choose thirty accounts", "Research each website", "Edit every draft by hand"]),
  pb("expansion", "Account expansion", "Find the next team to help", "Growth elsewhere in a customer is an opening.", ["Add customer accounts", "Scan for hiring", "Brief your champion first"]),
  pb("domain-health", "Domain health", "Fix records before scaling", "Unauthenticated mail is often filtered.", ["Run the deliverability check", "Publish missing records", "Re-check, then increase volume slowly"]),
];

const post = (slug: string, title: string, date: string, summary: string, body: [string, string][]) => ({ slug, title, date, summary, body });
export const posts = [
  post("why-signals", "Why timing beats volume", "2026-11-24", "A smaller list with a real reason to write is more useful than a large list without one.", [["The problem with more", "Adding volume to weak outreach mostly adds noise. Recipients learn to ignore you and providers learn to filter you."], ["What a signal gives you", "A dated, checkable fact: a role was posted, a page was rewritten, a user tried a feature. It tells you who to write to and what to say first."], ["A practical habit", "Scan your top accounts each Monday and write only to those where something moved. Keep the rest for later."]]),
  post("first-sequence", "Writing a first sequence that respects the reader", "2026-11-10", "Three touches, plain language and an easy way to say no.", [["Step one", "Say why you are writing now. One observation, one idea, one question."], ["Step two", "Add something useful that stands alone, such as a short checklist."], ["Step three", "Close politely and stop. Respecting silence protects your name."]]),
  post("authentication", "SPF, DKIM and DMARC without the headache", "2026-10-27", "What each record does and the order to set them up.", [["SPF", "A list of servers allowed to send for your domain. Keep it to one record."], ["DKIM", "A signature added by your mail provider. Turn it on in their admin panel and publish the key."], ["DMARC", "Start with p=none to observe, then tighten once legitimate mail passes."]]),
  post("review-ai-drafts", "How to review an AI draft in thirty seconds", "2026-10-13", "Check the facts, cut the filler and sound like yourself.", [["Check the facts", "Every claim about the recipient should trace to something you can open."], ["Cut the opening", "If the first line could be sent to anyone, delete it."], ["Read it aloud", "If you would not say it, do not send it."]]),
];

export const changelog: [string, string, string[]][] = [
  ["December 2026", "First release", ["Agent chat grounded in workspace data", "Contacts and companies with CSV import and export", "Hiring, news and website signals", "Sequences, task queue and click-to-call logging", "Plays, deliverability checks and reporting", "Workspaces, plans and credit tracking"]],
];

export const integrations = [
  { slug: "gemini", name: "Google Gemini", group: "AI", text: "Writes drafts, summarises websites and answers agent questions from the server.", setup: "Set GEMINI_API_KEY in your hosting environment." },
  { slug: "slack", name: "Slack", group: "Notifications", text: "Posts a message to a channel when new signals arrive.", setup: "Paste an incoming webhook URL on the Integrations screen (Pro and above)." },
  { slug: "webhooks", name: "Webhooks", group: "Automation", text: "Sends new signals to your own endpoint as JSON.", setup: "Add an HTTPS URL on the Integrations screen (Business)." },
  { slug: "api", name: "Signals API", group: "Automation", text: "Accepts events from your product or website.", setup: "Create a workspace API key, then POST to /api/v1/signals (Business)." },
  { slug: "csv", name: "CSV", group: "Data", text: "Moves contacts and companies in and out of any CRM or spreadsheet.", setup: "Use Import and Export on the Contacts and Companies screens." },
  { slug: "greenhouse", name: "Greenhouse job boards", group: "Signals", text: "Reads a company's public openings.", setup: "Add the board name to the company record." },
  { slug: "lever", name: "Lever job boards", group: "Signals", text: "Reads a company's public openings.", setup: "Add the board name to the company record." },
  { slug: "news", name: "Google News feed", group: "Signals", text: "Collects recent headlines mentioning an account.", setup: "Works automatically from the company name." },
  { slug: "mail", name: "Your mail client", group: "Sending", text: "Opens prepared drafts so you send from your own address.", setup: "No setup beyond a default mail app." },
  { slug: "phone", name: "Your phone or softphone", group: "Calling", text: "Starts calls from tel: links.", setup: "Set a default calling app on your device." },
];

const uc = (slug: string, group: string, title: string, prompt: string) => ({ slug, group, title, prompt });
export const useCases = [
  uc("shortlist", "Prospecting and research", "Rank this week's accounts", "Rank my accounts by the strength and freshness of their signals, with one reason each."),
  uc("account-brief", "Prospecting and research", "Brief me before a call", "Summarise what we know about this account and suggest three questions."),
  uc("hiring-openers", "Signals and intent", "Openers for hiring accounts", "Draft openers for accounts that recently posted sales roles."),
  uc("news-openers", "Signals and intent", "Notes from recent news", "For accounts with news this month, write a two-line note each."),
  uc("product-intent", "Product-led growth", "Follow up on product events", "List accounts that sent product events and propose next steps."),
  uc("expansion-check", "Customer expansion and health", "Find expansion openings", "Which customer accounts show growth signals?"),
  uc("reactivate", "Relationships and reactivation", "Reopen quiet contacts", "Suggest a fresh reason to contact people marked contacted with no reply."),
  uc("meeting-ask", "Outreach and meetings", "Ask for twenty minutes", "Write a short meeting request for this contact."),
  uc("event-groups", "Events and inbound activation", "Sort an event list", "Group my newest contacts by role and suggest a message angle for each."),
  uc("pipeline-review", "Pipeline intelligence and coaching", "Review the week", "What did we complete this week and what is overdue?"),
  uc("data-gaps", "Operations and data", "Find missing details", "Which contacts are missing an email, phone or company?"),
];

export const events = [
  ["Self-paced", "Workshop: your first signal-based sequence", "Follow the guide in our documentation and have a sequence running in under an hour.", "/docs"],
  ["On request", "Live product walkthrough", "Thirty minutes on your own use case. Pick a time that suits you.", "/get-started"],
  ["Self-paced", "Deliverability check-up", "Run a domain check and work through the fixes.", "/product/deliverability"],
];

export const articles = [
  ["Guide", "The signal-first prospecting guide", "/blog/why-signals"], ["Template", "Three-step introduction sequence", "/blog/first-sequence"],
  ["Checklist", "Email authentication checklist", "/blog/authentication"], ["Guide", "Reviewing AI drafts", "/blog/review-ai-drafts"],
  ["Playbook", "Hiring signal playbook", "/customers/hiring-signal"], ["Playbook", "Trial sign-up playbook", "/customers/trial-users"],
  ["Playbook", "Dormant deal playbook", "/customers/dormant"], ["Reference", "Product documentation", "/docs"],
];
