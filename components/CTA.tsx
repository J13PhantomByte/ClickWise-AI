import { ArrowRight } from "lucide-react";

type CTAProps = {
  label: string;
  variant?: "primary" | "secondary";
};

export default function CTA({ label, variant = "primary" }: CTAProps) {
  const styles =
    variant === "primary"
      ? "border-cyan bg-cyan text-night shadow-glow hover:bg-white"
      : "border-cyan/45 bg-white/5 text-ice hover:border-cyan hover:bg-cyan/10";

  return (
    <span
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full border px-5 py-3 text-sm font-black uppercase tracking-[0.16em] transition ${styles}`}
    >
      {label}
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}
