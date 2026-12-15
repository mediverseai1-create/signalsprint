export type Section = [string, string, string[]?];
type Static = { title: string; intro: string; sections: Section[] };

export const pages: Record<string, Static> = {
  about: { title: "Revenue follows timing. We built the engine that owns it.", intro: "SignalSprint is the AI-native platform for B2B teams that would rather send ten well-timed messages than a thousand forgettable ones.", sections: [
    ["Why we built it", "Outbound work is scattered across spreadsheets, research tabs, inboxes and call notes. By the time the pieces are assembled, the reason to get in touch has often gone cold."],
    ["What we believe", "AI should do the gathering, analysis and drafting, and leave the final decision to people.", ["Facts should be traceable to a source", "Nothing is sent without a person approving it", "Your data belongs to you", "Plain pricing is a feature"]],
    ["Where we are", "SignalSprint is a new product. We will publish customer stories only when real customers agree to share real results."],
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
  "legal/terms": { title: "Terms of service", intro: "The terms that govern your use of SignalSprint.", sections: [
    ["The service", "SignalSprint provides tools for research, task management and outreach preparation."],
    ["Your responsibilities", "You must have a lawful basis for contacting people, honour opt-outs and follow anti-spam and calling laws where you operate."],
    ["Payment", "Paid plans are billed in advance through the payment link provided. Access starts once payment is confirmed."],
    ["Availability and liability", "The service is provided as is, without guaranteed uptime or sales results."],
    ["Ending the agreement", "You may stop at any time and export your data first."],
  ] },
  "legal/privacy": { title: "Privacy policy", intro: "How SignalSprint collects, uses and protects data.", sections: [
    ["What we collect", "Account details, the records you add and usage logs."],
    ["Why", "To run the service, support you and keep it secure."],
    ["Processors", "Supabase (database and authentication), Google (Gemini API), your hosting provider and your payment provider."],
    ["Your rights", "You can export, correct and delete your records inside the workspace at any time."],
    ["Cookies", "We use only the cookies needed to keep you signed in. No advertising trackers."],
  ] },
  "legal/dpa": { title: "Data processing agreement", intro: "How SignalSprint processes customer data on your behalf.", sections: [
    ["Roles", "You are the controller of the contact data you add; SignalSprint processes it on your instructions."],
    ["Security", "Access control, encrypted transport and workspace isolation."],
    ["Subprocessors", "Supabase, Google and the hosting provider."],
    ["Deletion", "Data is deleted on request when the service ends."],
  ] },
};
