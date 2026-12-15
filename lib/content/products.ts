export type Feature = { eyebrow: string; title: string; text: string; points: string[]; demo: { ask: string; rows: string[][] } };
export type Page = {
  eyebrow: string; title: string; intro: string;
  statsTitle: string; stats: [string, string][];
  features: Feature[];
  faqs: [string, string][];
};

const f = (eyebrow: string, title: string, text: string, points: string[], ask: string, rows: string[][]): Feature => ({ eyebrow, title, text, points, demo: { ask, rows } });

export const products: Record<string, Page> = {
  agents: {
    eyebrow: "Agents", title: "An AI agent that runs the outbound job",
    intro: "Give the agent an objective in plain language. It analyzes your contacts, accounts, signals and selling brief, then returns ranked priorities, research and drafted outreach your team can act on immediately.",
    statsTitle: "What the agent works with", stats: [["100", "of your most recent accounts and contacts read for context on each request"], ["4", "public sources checked for account signals: jobs, news, websites and DNS"], ["1", "conversation that holds the brief, the research and the draft together"]],
    features: [
      f("Context first", "It starts from your records", "Answers are grounded in the accounts and people already in your workspace, so the agent can say who to contact and why. When it lacks information, it tells you instead of filling the gap.", ["Reads your accounts, contacts and latest signals", "Says when something is not in your data"], "Who should I contact first this week?", [["Account", "Reason", "Next step"], ["Northwind", "Hiring 3 SDRs", "Email the sales lead"], ["Harbor Labs", "New funding news", "Call the founder"]]),
      f("Your preferences", "It writes the way you do", "Record your product, ideal customer and tone once in Settings. Every draft picks them up, so you spend your editing time on the message and not on re-explaining your company.", ["One workspace brief shared by the team", "Editable at any time"], "Keep it short and skip the buzzwords", [["Setting", "Value"], ["Tone", "Direct, friendly"], ["Audience", "Heads of sales"], ["Length", "Under 90 words"]]),
      f("Less manual work", "From prompt to task list", "Turn a shortlist into a sequence and the steps appear in your task queue on the days they are due. Research, writing and follow-up stop living in separate tabs.", ["Saved conversation history", "Credits shown before you run out"], "Plan a follow-up for these five people", [["Day", "Step"], ["1", "Introduction email"], ["3", "Social note"], ["6", "Call"]]),
      f("You stay in charge", "Review, do not rewrite", "Nothing is sent on your behalf. Drafts open in your own mail client, where you make the final call and send from your own address.", ["No surprise sends", "Every action logged in your workspace"], "Draft the opener for Harbor Labs", [["Field", "Draft"], ["Subject", "Your new funding round"], ["Opening", "Congratulations on the raise..."]]),
    ],
    faqs: [["Which model powers the agent?", "Google Gemini, called from our server. Your API key is never exposed to the browser."], ["Does it invent contact details?", "No. It is instructed to use only the records you provide and to say when a detail is missing."], ["What does a message cost?", "One agent reply uses 5 credits."]],
  },
  data: {
    eyebrow: "Contact data", title: "Build a revenue-ready account list from your own data",
    intro: "Import the contacts you are entitled to use, and the AI adds company context from each account's own website. Every record is deduplicated, searchable and owned by your workspace. No bought lists and no unknown sources.",
    statsTitle: "Clean data without the spreadsheet upkeep", stats: [["CSV", "import for contacts, export for contacts and companies"], ["1", "record per email address, with duplicates skipped on import"], ["3", "credits to summarise a company from its website"]],
    features: [
      f("Bring your own", "Import in one pass", "Upload a CSV with names, emails, titles and company domains. SignalSprint creates the companies, links the people and skips addresses you already have.", ["Flexible column names", "Companies created from domains"], "Import conference-leads.csv", [["Name", "Title", "Company"], ["Sample Person", "VP Sales", "Northwind"], ["Demo Contact", "Founder", "Harbor Labs"]]),
      f("Website research", "Know what an account does", "Point research at a company's site and get a short profile: what they sell, who they sell to and a few angles worth raising.", ["Stored on the company record", "Refresh whenever you like"], "Research northwind.example", [["Field", "Summary"], ["Sells", "Logistics software"], ["Buyers", "Operations leads"]]),
      f("Search and filter", "Find anyone quickly", "Search across names, emails, titles and notes, filter by status, and export exactly what you are looking at.", ["Status for each contact", "One-click export"], "Show contacted people in sales roles", [["Name", "Status"], ["Sample Person", "contacted"], ["Demo Contact", "replied"]]),
      f("Private by design", "Your list stays yours", "Every row belongs to your workspace and is protected by database row-level security. Teammates see it; other customers cannot.", ["Row-level security", "Delete records at any time"], "Who can see this list?", [["Member", "Access"], ["You", "Owner"], ["Teammate", "Member"]]),
    ],
    faqs: [["Do you sell contact data?", "No. SignalSprint works with data you import or enter. You are responsible for having a lawful basis to contact people."], ["Which columns can I import?", "name, first_name, last_name, email, title, phone, linkedin_url, company, domain and notes."]],
  },
  signals: {
    eyebrow: "Signals", title: "Act on the buying event, not the guess",
    intro: "SignalSprint monitors public sources for changes at your target accounts and keeps a dated history, so every outreach starts from something that actually happened.",
    statsTitle: "Every signal in one place", stats: [["3", "built-in scans: open roles, recent news and website changes"], ["API", "endpoint to send your own product and website events"], ["1", "credit to scan an account"]],
    features: [
      f("Hiring", "Spot teams that are growing", "Public Greenhouse and Lever job boards show which roles a company is filling. A new sales opening is often the best time to talk about sales tooling.", ["Role titles stored with the signal", "Links to the source"], "What is Northwind hiring for?", [["Role", "Board"], ["Sales Development Rep", "Greenhouse"], ["Account Executive", "Greenhouse"]]),
      f("News", "Read the headlines for you", "Recent news about an account is collected with its source and link, ready to reference or ignore.", ["Latest items only", "Source links kept"], "Any news on Harbor Labs?", [["Headline", "Source"], ["Harbor Labs opens new office", "Sample source"]]),
      f("Website changes", "Notice when the story changes", "A new headline or description on a company homepage often means new priorities. SignalSprint records the difference between scans.", ["Compares title and description", "Dated history"], "Did their positioning change?", [["Before", "After"], ["Shipping tools", "Logistics platform"]]),
      f("Your own events", "Send intent from your product", "Post events such as a trial sign-up or a pricing page visit to the signals API with a workspace key, and trigger plays from them.", ["JSON request", "Business plan"], "POST /api/v1/signals", [["Field", "Value"], ["type", "pricing_view"], ["domain", "northwind.example"]]),
    ],
    faqs: [["How often are accounts scanned?", "When you press Scan, or on a schedule for Business workspaces running plays."], ["Where does the data come from?", "Public job board APIs, a public news feed, the company's own website and events you send."]],
  },
  sequencing: {
    eyebrow: "Sequencing", title: "Multichannel follow-up that runs on schedule",
    intro: "Design email, call and social steps once. SignalSprint enrolls the right contacts, drafts each touch from account context and queues every task on its due date, so no opportunity goes quiet.",
    statsTitle: "Disciplined follow-up", stats: [["3", "channels in one sequence: email, call and social"], ["2", "credits for an AI-written message"], ["0", "messages sent without your approval"]],
    features: [
      f("Plan the steps", "Set the rhythm once", "Choose the channel, the delay and a template for each step. Placeholders fill in names and companies for every person enrolled.", ["{{first_name}} and {{company}} placeholders", "Any number of steps"], "Three touches over a week", [["Step", "Channel", "Delay"], ["1", "Email", "0 days"], ["2", "Social", "2 days"], ["3", "Call", "4 days"]]),
      f("Context-aware drafts", "Write from real context", "Ask for a draft and SignalSprint combines your brief, the contact's role and the latest signal into a message you can edit.", ["Editable before anything happens", "Saved on the task"], "Tailor step one", [["Field", "Draft"], ["Subject", "Your new sales roles"], ["Body", "Hi Sam, I noticed..."]]),
      f("Work the queue", "Know what is due today", "Tasks appear in order. Open the email in your mail client, ring from the dialer or copy the social note, then mark it done.", ["Mark sent, replied or skipped", "Replies stop the remaining steps"], "What is due today?", [["Task", "Contact"], ["Email", "Sample Person"], ["Call", "Demo Contact"]]),
      f("Stay deliverable", "Check before you send", "Pair sequences with the deliverability check so authentication records are in place before volume goes up.", ["SPF, DKIM and DMARC", "Plain-language fixes"], "Is my domain ready?", [["Record", "State"], ["SPF", "Found"], ["DMARC", "Missing"]]),
    ],
    faqs: [["Does SignalSprint send the email?", "It opens a prepared draft in your own mail client. You send it, then mark the task as sent."], ["What happens when someone replies?", "Mark the task as replied and the remaining steps for that person are cancelled."]],
  },
  deliverability: {
    eyebrow: "Deliverability", title: "Protect the inbox placement your pipeline depends on",
    intro: "Mailbox providers rank senders on authentication. SignalSprint reads your domain records live, identifies what is missing and states exactly what to publish.",
    statsTitle: "Check the foundations", stats: [["SPF", "tells providers which servers may send for you"], ["DKIM", "signs your mail so it cannot be quietly altered"], ["DMARC", "says what to do when a check fails"]],
    features: [
      f("Live lookups", "See what the world sees", "Enter a domain and the records are read from DNS at that moment, not from a cached report.", ["Common DKIM selectors tried", "Custom selector supported"], "Check acme.example", [["Record", "State"], ["MX", "Found"], ["SPF", "Found"], ["DKIM", "Not found"]]),
      f("Plain fixes", "Know what to publish", "Each missing record comes with an explanation and a safe starting value to adapt at your DNS host.", ["No jargon walls", "Re-check after changes"], "How do I add DMARC?", [["Host", "Value"], ["_dmarc", "v=DMARC1; p=none"]]),
      f("History", "Track each domain", "Results are saved, so you can confirm a fix took effect and catch records that disappear.", ["Dated results", "Unlimited re-checks"], "What changed since Monday?", [["Date", "Score"], ["Monday", "2 of 4"], ["Today", "4 of 4"]]),
      f("Good habits", "Protect the reputation you have", "Start with low volume, write to people with a reason to hear from you, and remove addresses that bounce.", ["Status tracking on contacts", "Human-paced tasks"], "How many should I send?", [["Week", "Suggested per day"], ["1", "10"], ["3", "30"]]),
    ],
    faqs: [["Do you create mailboxes?", "No. You keep your existing provider. SignalSprint checks the domain records and guides you."], ["Can DKIM be missed?", "Yes. DKIM uses a selector chosen by your provider. Enter yours if the common ones are not found."]],
  },
  plays: {
    eyebrow: "Plays", title: "Turn winning tactics into automated revenue rules",
    intro: "A play monitors a signal type and enrolls matching contacts into a sequence automatically, so timing no longer depends on someone remembering to look.",
    statsTitle: "Outbound that runs on rules", stats: [["1", "trigger, one sequence, one clear outcome per play"], ["5", "signal types you can react to"], ["24/7", "scheduled runs when you connect a cron job"]],
    features: [
      f("Triggers", "Choose what matters", "React to new hiring, news, website changes, product events or manual signals.", ["Pick the signal type", "Pause any time"], "When a company starts hiring", [["Trigger", "Sequence"], ["hiring", "Sales tooling intro"]]),
      f("Qualification", "Reach only people who fit", "Narrow a play to job titles containing the words you choose, so the message lands with the right role.", ["Title filter", "No double enrolment"], "Only VP and Head titles", [["Contact", "Match"], ["VP Sales", "Yes"], ["Designer", "No"]]),
      f("Execution", "Tasks appear on their own", "Enrolled contacts get their steps in the queue, ready for you to tailor and approve.", ["Run now button", "Run count recorded"], "Run the hiring play", [["Enrolled", "Tasks created"], ["4", "12"]]),
      f("Control", "Automation with a handbrake", "Plays create work for you to approve. They never send messages by themselves.", ["Human approval", "Clear audit trail"], "What did it do?", [["Play", "Last run"], ["Hiring intro", "Today 09:00"]]),
    ],
    faqs: [["Which plan includes plays?", "Automated plays are part of the Business plan."], ["Can a contact be enrolled twice?", "No. A contact is enrolled in a given sequence only once."]],
  },
  analytics: {
    eyebrow: "Reporting", title: "Pipeline reporting built from the work itself",
    intro: "Every task, reply, call and signal is recorded as your team works, so performance reporting is complete without manual updates.",
    statsTitle: "Measure the work that matters", stats: [["6", "headline measures on one screen"], ["14", "days of activity charted"], ["CSV", "export for your own analysis"]],
    features: [
      f("Activity", "See the daily effort", "Completed tasks by day show whether the week is on pace before it ends.", ["By channel", "By day"], "How was this week?", [["Day", "Tasks"], ["Mon", "14"], ["Tue", "19"]]),
      f("Sequences", "Keep what gets replies", "Compare enrolments, sends and replies for each sequence and retire the ones that do not earn their place.", ["Reply rate per sequence", "No vanity metrics"], "Which sequence works best?", [["Sequence", "Reply rate"], ["Founder intro", "18%"], ["Re-engage", "9%"]]),
      f("Calls", "Learn from the phone", "Call outcomes and notes show which lists connect and which need better numbers.", ["Outcome breakdown", "Notes beside contacts"], "How many connected?", [["Outcome", "Calls"], ["Connected", "6"], ["Voicemail", "11"]]),
      f("Portability", "Take your data anywhere", "Export contacts, companies, signals, tasks and calls as CSV.", ["CSV downloads", "Opens in any spreadsheet"], "Export this month", [["File", "Rows"], ["contacts.csv", "240"]]),
    ],
    faqs: [["Are the numbers estimated?", "No. They are counted from the records in your workspace."], ["Do you track email opens?", "No. Because you send from your own client, we record what you mark: sent, replied or skipped."]],
  },
  dialer: {
    eyebrow: "Dialer", title: "Call with the context that wins the conversation",
    intro: "See who to call next, what changed at their company and what was said last time. Place the call in one click from your phone or softphone and log the outcome while it is fresh.",
    statsTitle: "Calls with context", stats: [["1", "click to start a call with your device's phone app"], ["5", "outcomes to log in seconds"], ["100%", "of notes kept on the contact"]],
    features: [
      f("Call list", "Start with the best reason", "Contacts with phone numbers are listed with their company and latest signal.", ["Call tasks from sequences", "Search by name"], "Who is next?", [["Contact", "Signal"], ["Sample Person", "Hiring SDRs"], ["Demo Contact", "News"]]),
      f("Click to call", "Use the phone you have", "Calls open in your system dialer or softphone. No extra number to buy and nothing to install.", ["Works with any tel: handler", "Mobile friendly"], "Call Sample Person", [["Number", "Action"], ["+1 555 0100", "Call"]]),
      f("Outcomes", "Log while it is fresh", "Choose connected, voicemail, no answer, wrong number or meeting booked, add a note and move on.", ["Feeds reporting", "Meeting bookings counted"], "Log: meeting booked", [["Outcome", "Note"], ["meeting", "Thursday 3pm"]]),
      f("Coaching", "Review the patterns", "Call logs show where conversations happen and where numbers need fixing.", ["History per contact", "Exportable"], "Show wrong numbers", [["Contact", "Outcome"], ["Demo Contact", "wrong_number"]]),
    ],
    faqs: [["Is this a power dialer?", "No. It is click-to-call with logging. It does not dial several numbers at once or record calls."], ["Do call charges apply?", "Your own carrier or softphone rates apply."]],
  },
};

const shared = (who: string): Feature[] => [
  f("Agentic outbound", "Targeted research in one workspace", `Describe the accounts ${who} care about and work from one ranked shortlist. SignalSprint keeps research, contacts and drafts together so context carries from first look to first touch.`, ["Website research on demand", "Drafts from real account notes"], "Which accounts should I work today?", [["Account", "Signal"], ["Northwind", "Hiring"], ["Harbor Labs", "News"]]),
  f("Signal driven", "Lead with something that happened", "Hiring, news, website changes and your own product events become dated signals you can act on or turn into a play.", ["Public sources", "Inbound event API"], "What changed since last week?", [["Signal", "Account"], ["website_change", "Northwind"], ["pricing_view", "Harbor Labs"]]),
  f("Multichannel", "Email, calls and social in one plan", "Build the steps once and work them from a single queue with due dates.", ["Task queue", "Replies stop the sequence"], "Queue the follow-ups", [["Step", "Due"], ["Email", "Today"], ["Call", "Friday"]]),
  f("Review and send", "Spend time deciding, not typing", "The AI prepares drafts and you send them from your own address.", ["Your voice and tone", "No automatic sending"], "Shorten this draft", [["Before", "After"], ["142 words", "68 words"]]),
];

const sol = (eyebrow: string, title: string, intro: string, statsTitle: string, who: string, stats: [string, string][]): Page => ({
  eyebrow, title, intro, statsTitle, stats, features: shared(who),
  faqs: [["Can we try it first?", "Yes. The Free plan needs no card."], ["What do we need to start?", "A list of contacts or target companies and a few lines about what you sell."]],
});

export const solutions: Record<string, Page> = {
  bdr: sol("For BDRs", "Put every BDR on the accounts most ready to buy", "The AI gathers research, ranks accounts by fresh signals and drafts first touches, so development reps spend their day in conversations.", "From request to booked meeting", "BDRs", [["CSV", "lists ready to work minutes after import"], ["3", "signal scans per account"], ["1", "queue for every task"]]),
  "account-executives": sol("For Account Executives", "Add self-sourced pipeline without adding hours", "The AI researches and drafts for your target accounts while you focus on the deals already in motion.", "Built for operators with full calendars", "account executives", [["1", "place for research and outreach"], ["3", "channels per sequence"], ["2", "credits per tailored draft"]]),
  "sales-leaders": sol("For Sales Leaders", "Standardize your best playbook across every rep", "Share sequences and one selling brief across the team, with activity reporting drawn directly from the work.", "One operating standard", "your team", [["Shared", "workspace brief and sequences"], ["14", "day activity view"], ["CSV", "exports for review"]]),
  revops: sol("For RevOps", "One governed system instead of five disconnected tools", "Keep data deduplicated, access controlled and integrations auditable from a single workspace.", "Fewer systems to govern", "operations teams", [["RLS", "on every table"], ["API", "for signals and exports"], ["0", "shared spreadsheets required"]]),
  marketing: sol("For Marketing", "Convert campaign interest into sales conversations", "Feed campaign and product events into the signals engine so sales follows up while intent is fresh.", "Close the handoff gap", "marketers", [["API", "events from your site or product"], ["Rules", "that enrol contacts automatically"], ["1", "shared record of what happened"]]),
  "sales-led-growth": sol("For Sales-led Growth", "Concentrate effort on the accounts that move revenue", "Work a focused account list with AI research and persistent, multichannel follow-up.", "Depth over volume", "strategic sellers", [["4", "sources feeding each account"], ["3", "channels to reach each buyer"], ["1", "history per contact"]]),
  "product-led-growth": sol("For Product-led Growth", "Detect when product usage signals buying intent", "Send product usage events to SignalSprint and trigger follow-up while intent is fresh.", "Product activity converted into outreach", "product-led teams", [["POST", "one endpoint for events"], ["Plays", "that react to new events"], ["1", "queue for follow-up"]]),
  expansions: sol("For Expansions", "Expand revenue inside your existing customer base", "Monitor current accounts for hiring and news that point to a wider rollout.", "Monitor your installed base", "account managers", [["Scan", "customers as often as you like"], ["Dated", "signal history"], ["CSV", "for planning reviews"]]),
};
