"use client";

import Link from "next/link";
import { CheckCircle2, RotateCcw, XCircle } from "lucide-react";
import { useMemo, useState } from "react";
import CTA from "@/components/CTA";
import { quizQuestions } from "@/lib/data";

export default function Quiz() {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const answeredCount = Object.keys(answers).length;
  const complete = answeredCount === quizQuestions.length;
  const score = useMemo(() => {
    const correct = quizQuestions.reduce((total, question, index) => {
      const selected = answers[index];
      return total + (selected !== undefined && question.options[selected].correct ? 1 : 0);
    }, 0);
    return Math.round((correct / quizQuestions.length) * 100);
  }, [answers]);
  const scoreLabel = score <= 40 ? "Needs More Awareness" : score <= 70 ? "Getting Better" : "Smart Clicker";

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <div className="glass rounded-3xl p-5 md:p-8">
        <div className="mb-8 flex flex-col gap-4 border-b border-cyan/10 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan">Interactive Cyber Check</p>
            <h2 className="mt-3 font-[var(--font-orbitron)] text-3xl font-black uppercase text-white">Your Cyber Safety Mission</h2>
          </div>
          <p className="text-sm font-bold text-slate-300">{answeredCount} / {quizQuestions.length} answered</p>
        </div>

        <div className="grid gap-5">
          {quizQuestions.map((question, questionIndex) => {
            const selected = answers[questionIndex];
            return (
              <div key={question.question} className="rounded-2xl border border-cyan/12 bg-black/20 p-5">
                <h3 className="font-bold leading-7 text-white">{questionIndex + 1}. {question.question}</h3>
                <div className="mt-4 grid gap-3">
                  {question.options.map((option, optionIndex) => {
                    const chosen = selected === optionIndex;
                    const revealed = selected !== undefined;
                    const state = revealed && chosen ? (option.correct ? "correct" : "wrong") : "idle";
                    return (
                      <button
                        key={option.text}
                        type="button"
                        disabled={revealed}
                        onClick={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                        className={`focus-ring flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left text-sm leading-6 transition ${
                          state === "correct"
                            ? "border-emerald-400/70 bg-emerald-400/10 text-emerald-100"
                            : state === "wrong"
                              ? "border-red-400/70 bg-red-400/10 text-red-100"
                              : "border-cyan/15 bg-white/[0.03] text-slate-300 hover:border-cyan/60 hover:bg-cyan/10"
                        }`}
                      >
                        <span>{option.text}</span>
                        {state === "correct" ? <CheckCircle2 className="h-5 w-5 shrink-0" /> : null}
                        {state === "wrong" ? <XCircle className="h-5 w-5 shrink-0" /> : null}
                      </button>
                    );
                  })}
                </div>
                {selected !== undefined ? (
                  <p className="mt-4 rounded-2xl border border-cyan/12 bg-cyan/5 p-4 text-sm leading-7 text-slate-200">
                    {question.options[selected].feedback}
                  </p>
                ) : null}
              </div>
            );
          })}
        </div>

        {complete ? (
          <div className="mt-8 rounded-3xl border border-cyan/30 bg-cyan/10 p-6 text-center">
            <p className="text-sm font-black uppercase tracking-[0.24em] text-cyan">Final Cyber Safety Score</p>
            <p className="mt-3 font-[var(--font-orbitron)] text-6xl font-black text-white">{score}</p>
            <p className="mt-2 text-xl font-black text-cyan">{scoreLabel}</p>
            <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/tips" className="focus-ring rounded-full">
                <CTA label="Review Safe Habits" />
              </Link>
              <Link href="/simulator" className="focus-ring rounded-full">
                <CTA label="Try Phishing Simulator" variant="secondary" />
              </Link>
            </div>
          </div>
        ) : null}

        <button
          type="button"
          onClick={() => setAnswers({})}
          className="focus-ring mt-6 inline-flex items-center gap-2 rounded-full border border-cyan/25 px-4 py-2 text-sm font-bold text-slate-300 transition hover:border-cyan hover:text-cyan"
        >
          <RotateCcw className="h-4 w-4" />
          Reset quiz
        </button>
      </div>
    </div>
  );
}
