export type Section = [string, string, string[]?];
type Static = { title: string; intro: string; sections: Section[] };

export const pages: Record<string, Static> = {
  about: { title: "We think good timing beats loud selling.", intro: "SignalSprint is built for teams that would rather send ten relevant messages than a thousand forgettable ones.", sections: [
    ["Why we built it", "Outbound work is scattered across spreadsheets, research tabs, inboxes and call notes. By the time the pieces are assembled, the reason to get in touch has often gone cold."],
    ["What we believe", "Software should do the gathering and leave the judgement to people.", ["Facts should be traceable to a source", "Nothing is sent without a person approving it", "Your data belongs to you", "Plain pricing is a feature"]],
    ["Where we are", "SignalSprint is a new product. We will publish customer stories only when real customers agree to share real results."],
  ] },
  careers: { title: "Help sellers do better work.", intro: "We are a small, early team and care about craft more than headcount.", sections: [
    ["How we work", "Short feedback loops and honest writing.", ["Own the outcome", "Listen to the customer before building", "Leave things clearer than you found them"]],
    ["Open roles", "There are no advertised openings right now. If you would like to be considered later, introduce yourself below."],
  ] },
  partners: { title: "Partners", intro: "The directory will list consultants and agencies once they have joined the program.", sections: [
    ["Why work with a partner", "A partner can help you define your ideal customer, write sequences and set up your data."],
    ["Listed partners", "No partners are listed yet. To be the first, apply through the Partner Program page."],
  ] },
  "partner-program": { title: "", intro: "", sections: [
    ["Benefits of joining", "Partners get practical support.", ["Referral terms agreed in writing", "Early access to new features", "A directory listing", "Direct product feedback channel"]],
    ["Who it suits", "RevOps consultants, outbound agencies and fractional sales leaders."],
    ["Apply", "Tell us about your practice."],
  ] },
  docs: { title: "Documentation", intro: "Everything needed to go from an empty workspace to your first sequence.", sections: [
    ["1. Set up your workspace", "Open Settings and describe what you sell, your ideal customer and your tone. The agent and drafting tools use this brief."],
    ["2. Add people and companies", "Use Contacts, then Import CSV. Recognised columns: name, first_name, last_name, email, title, phone, linkedin_url, company, domain, notes."],
    ["3. Scan for signals", "Open Companies and choose Scan. Add a Greenhouse or Lever board name to include hiring signals."],
    ["4. Build a sequence", "Create steps with a channel, a delay in days and a template. Use {{first_name}}, {{last_name}}, {{company}} and {{title}}."],
    ["5. Work your tasks", "Draft with AI, open in your mail client or dialer, then mark each task done, replied or skipped."],
    ["Signals API", "Business workspaces can create a key on the Integrations screen and send: POST /api/v1/signals with header Authorization: Bearer YOUR_KEY and JSON {\"domain\":\"example.com\",\"type\":\"product_event\",\"title\":\"Viewed pricing\"}."],
    ["Credits", "Agent reply 5, draft 2, research 3, signal scan 1. Balances reset monthly."],
  ] },
  trust: { title: "Trust and security", intro: "How SignalSprint protects your workspace.", sections: [
    ["Access control", "Authentication is handled by Supabase. Row-level security limits every table to members of the owning workspace."],
    ["Secrets", "Service and AI keys are used only on the server."],
    ["AI processing", "Content needed for a request is sent to Google's Gemini API. Do not store data you are not permitted to process."],
    ["Outbound requests", "Website research and webhooks refuse private network addresses."],
    ["Certifications", "We do not currently hold a SOC 2 or ISO 27001 certification."],
  ] },
  "legal/terms": { title: "Terms of service", intro: "Template terms. Have them reviewed by a lawyer before taking paying customers.", sections: [
    ["The service", "SignalSprint provides tools for research, task management and outreach preparation."],
    ["Your responsibilities", "You must have a lawful basis for contacting people, honour opt-outs and follow anti-spam and calling laws where you operate."],
    ["Payment", "Paid plans are billed in advance through the payment link provided. Access starts once payment is confirmed."],
    ["Availability and liability", "The service is provided as is, without guaranteed uptime or sales results."],
    ["Ending the agreement", "You may stop at any time and export your data first."],
  ] },
  "legal/privacy": { title: "Privacy policy", intro: "Template policy. Add your legal entity and contact address before launch.", sections: [
    ["What we collect", "Account details, the records you add, usage logs and messages sent through our forms."],
    ["Why", "To run the service, support you and keep it secure."],
    ["Processors", "Supabase (database and authentication), Google (Gemini API), your hosting provider and your payment provider."],
    ["Your rights", "You can request access, correction or deletion through the contact page."],
    ["Cookies", "We use only the cookies needed to keep you signed in. No advertising trackers."],
  ] },
  "legal/dpa": { title: "Data processing agreement", intro: "Template summary. Request a signed version through the contact page.", sections: [
    ["Roles", "You are the controller of the contact data you add; SignalSprint processes it on your instructions."],
    ["Security", "Access control, encrypted transport and workspace isolation."],
    ["Subprocessors", "Supabase, Google and the hosting provider."],
    ["Deletion", "Data is deleted on request when the service ends."],
  ] },
};
