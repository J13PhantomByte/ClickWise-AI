import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { iconMap } from "@/components/icons";

type CyberCardProps = {
  title: string;
  summary: string;
  href: string;
  icon?: string;
  meta?: string;
};

export default function CyberCard({ title, summary, href, icon = "Shield", meta = "Learn more" }: CyberCardProps) {
  const Icon = iconMap[icon] ?? iconMap.Shield;

  return (
    <Link
      href={href}
      className="focus-ring group glass flex h-full min-h-56 flex-col rounded-2xl p-5 transition duration-300 hover:-translate-y-1 hover:border-cyan/70 hover:shadow-glow"
    >
      <div className="mb-8 flex items-center justify-between">
        <span className="rounded-2xl border border-cyan/30 bg-cyan/10 p-3 text-cyan">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="flex items-center gap-2 text-[0.65rem] font-black uppercase tracking-[0.22em] text-cyan/75">
          {meta}
          <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
      </div>
      <h3 className="text-lg font-black text-white">{title}</h3>
      <p className="mt-3 flex-1 text-sm leading-7 text-slate-300">{summary}</p>
    </Link>
  );
}
