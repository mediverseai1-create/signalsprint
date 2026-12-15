"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Mark } from "./Logo";

const ideas = [
  "Rank my accounts by hiring and funding signals and draft the first touch for each",
  "Write a tailored note to each executive on my list from their latest company news",
  "Which target accounts showed a new buying signal this week?",
  "Build a three-step follow-up for every contact who viewed pricing",
];

export function PromptBox() {
  const [value, setValue] = useState("");
  const [hint, setHint] = useState("");
  const router = useRouter();
  useEffect(() => {
    let i = 0, n = 0;
    const t = setInterval(() => {
      n++; setHint(ideas[i].slice(0, n));
      if (n > ideas[i].length + 40) { n = 0; i = (i + 1) % ideas.length; }
    }, 45);
    return () => clearInterval(t);
  }, []);
  return (
    <form className="prompt" onSubmit={(e) => { e.preventDefault(); router.push(`/app/agent?q=${encodeURIComponent(value || ideas[0])}`); }}>
      <textarea aria-label="Ask anything" rows={2} value={value} placeholder={hint} onChange={(e) => setValue(e.target.value)} />
      <button className="send">Sign up</button>
    </form>
  );
}

const roles = [
  ["SDRs", "Start every day with a ranked shortlist", "Accounts with fresh activity rise to the top, with an opener already drafted for review.", ["One queue for email, call and social tasks", "Drafts written from real account notes"]],
  ["AEs", "Keep self-sourced pipeline moving", "The engine watches open and dormant accounts so no opportunity depends on a spreadsheet.", ["Signals tied to the accounts you follow", "Call notes and outcomes beside each contact"]],
  ["Sales Leaders", "Manage on activity, not only the forecast", "Tasks, replies and meetings, taken directly from what happened in the workspace.", ["Funnel by sequence and teammate", "Export any table to CSV"]],
  ["Marketing", "Hand interest to sales while it is warm", "Send product and campaign events through the API and convert them into follow-up.", ["Inbound signal API", "Plays that react to new signals"]],
  ["RevOps", "One governed record per account", "Import, deduplicate and export data, with access limited to your own workspace.", ["Row-level security on every table", "Webhooks and bulk export"]],
] as const;

export function RoleTabs() {
  const [i, setI] = useState(0);
  const r = roles[i];
  return (
    <div className="whitecard">
      <div className="tabs" role="tablist">{roles.map(([n], k) => <button key={n} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => setI(k)}>{n}</button>)}</div>
      <div className="grid items-center gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div><h2 style={{ fontWeight: 700 }}>{r[1]}</h2><p className="lead mt-3">{r[2]}</p></div>
        {r[3].map((s) => <div className="stat" key={s}>{s}</div>)}
      </div>
    </div>
  );
}

const steps = [
  ["Brief it once", "Tell SignalSprint what you sell, who buys it and how your team sounds. Every draft after that starts from your context.", "Learning your business", ["Saving what you sell", "Noting value propositions", "Recording your ideal customer", "Keeping your tone of voice"]],
  ["Build the list", "Import contacts by CSV or add them as you go, then let the AI summarize what each company does.", "Building a prospect list", ["Importing your CSV", "Matching contacts to companies", "Skipping duplicate emails", "List ready to review"]],
  ["Watch for movement", "The engine checks job boards, news and company sites for changes that justify outreach.", "Scanning for signals", ["Checking public job boards", "Reading recent news", "Comparing the company website", "Saving what changed"]],
  ["Execute with approval", "Generate drafts for review, enroll contacts in a sequence and work each task as it falls due.", "Drafting outreach", ["Loading your tone notes", "Using the latest signal", "Writing subject and body", "Waiting for your approval"]],
] as const;

export function Accordion() {
  const [i, setI] = useState(0);
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div>{steps.map(([t, d], k) => <button key={t} className={`acc ${k === i ? "on" : ""}`} onClick={() => setI(k)}><b>{t}</b><span>{d}</span></button>)}</div>
      <div className="photo rounded-md p-6" style={{ backgroundImage: "url(/art/ember.jpg)" }}>
        <div className="window">
          <div className="bar"><span className="flex items-center gap-2"><span className="accent"><Mark size={16} /></span>SignalSprint</span><span /></div>
          <div className="body" key={i}>
            <p className="mb-2"><b>{steps[i][2]}</b> <span className="tag">example</span></p>
            {steps[i][3].map((s, k) => <div className="tick" key={s} style={{ animationDelay: `${k * 0.45}s` }}>{s}</div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
