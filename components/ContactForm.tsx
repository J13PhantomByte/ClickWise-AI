"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <form
      className="glass rounded-3xl p-6 md:p-8"
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <div className="grid gap-5">
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Name
          <input required className="focus-ring rounded-2xl border border-cyan/18 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-cyan" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Email
          <input required type="email" className="focus-ring rounded-2xl border border-cyan/18 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-cyan" placeholder="you@example.com" />
        </label>
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Message
          <textarea required rows={6} className="focus-ring resize-none rounded-2xl border border-cyan/18 bg-black/30 px-4 py-3 text-white outline-none transition focus:border-cyan" placeholder="Tell us about your awareness campaign or question." />
        </label>
      </div>
      <button type="submit" className="focus-ring mt-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-cyan bg-cyan px-5 py-3 text-sm font-black uppercase tracking-[0.16em] text-night transition hover:bg-white">
        Submit Message
        <Send className="h-4 w-4" />
      </button>
      {sent ? (
        <p className="mt-5 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm font-bold text-emerald-100">
          Message received. The ClickWise AI campaign team will review it soon.
        </p>
      ) : null}
    </form>
  );
}
