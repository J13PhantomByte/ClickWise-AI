"use client";

import { useState } from "react";
import Link from "next/link";
import { AlertTriangle, SearchCheck } from "lucide-react";
import CTA from "@/components/CTA";
import { simulatorUrls } from "@/lib/data";

export default function PhishingSimulator() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selected = simulatorUrls[selectedIndex];

  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="grid gap-4">
        {simulatorUrls.map((item, index) => (
          <button
            key={item.url}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`focus-ring rounded-2xl border p-5 text-left transition hover:-translate-y-1 ${
              selectedIndex === index ? "border-cyan bg-cyan/10 shadow-glow" : "border-cyan/18 bg-white/[0.03] hover:border-cyan/60"
            }`}
          >
            <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-cyan">{item.label}</p>
            <p className="break-all font-mono text-sm leading-7 text-white">{item.url}</p>
          </button>
        ))}
      </div>

      <div className="glass rounded-3xl p-6 md:p-8">
        <div className="flex items-start gap-4">
          <span className="rounded-2xl border border-cyan/30 bg-cyan/10 p-3 text-cyan">
            <SearchCheck className="h-6 w-6" />
          </span>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan">Inspection Result</p>
            <h2 className="mt-2 text-2xl font-black text-white">{selected.label}</h2>
          </div>
        </div>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {selected.findings.map((finding) => (
            <div key={finding} className="flex items-center gap-3 rounded-2xl border border-red-400/25 bg-red-400/10 p-4 text-sm font-bold text-red-100">
              <AlertTriangle className="h-5 w-5 shrink-0" />
              {finding}
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-cyan/15 bg-black/20 p-5">
          <h3 className="font-black text-white">Why this is suspicious</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{selected.explanation}</p>
        </div>

        <div className="mt-6 rounded-2xl border border-cyan/15 bg-cyan/5 p-5">
          <h3 className="font-black text-white">Safe checklist</h3>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-slate-300">
            {["Do not log in from message links", "Check the real domain, not the logo", "Use bookmarks for school and banking portals", "Report suspicious messages before forwarding"].map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Link href="/awareness/phishing-links" className="focus-ring rounded-full">
            <CTA label="Learn Phishing Basics" />
          </Link>
          <Link href="/quiz" className="focus-ring rounded-full">
            <CTA label="Take Cyber Check" variant="secondary" />
          </Link>
        </div>
      </div>
    </div>
  );
}
