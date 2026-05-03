import Link from "next/link";
import { Mail, Megaphone, MessageCircle, ShieldCheck } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import CTA from "@/components/CTA";
import PageHero from "@/components/PageHero";

export const metadata = {
  title: "Contact"
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Campaign contact"
        title="Bring ClickWise AI To Your Community"
        description="Contact the campaign team for awareness activities, resource planning, student safety messaging, or digital privacy education."
      />
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <div className="glass rounded-3xl p-6 md:p-8">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-cyan">Primary contact</p>
            <Link href="mailto:admin@clickwise.ai" className="focus-ring mt-4 inline-flex items-center gap-3 rounded-2xl text-xl font-black text-white hover:text-cyan">
              <Mail className="h-6 w-6 text-cyan" />
              admin@clickwise.ai
            </Link>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            {[
              { title: "Campaign Brief", href: "/about", icon: Megaphone },
              { title: "Resource Kit", href: "/resources", icon: ShieldCheck },
              { title: "Cyber Check", href: "/quiz", icon: MessageCircle }
            ].map((card) => (
              <Link key={card.href} href={card.href} className="focus-ring rounded-3xl border border-cyan/18 bg-white/[0.03] p-5 text-center transition hover:border-cyan hover:bg-cyan/10">
                <card.icon className="mx-auto h-6 w-6 text-cyan" />
                <p className="mt-3 text-sm font-black text-white">{card.title}</p>
              </Link>
            ))}
          </div>

          <div className="mt-8">
            <Link href="/resources" className="focus-ring rounded-full">
              <CTA label="View Resources" variant="secondary" />
            </Link>
          </div>
        </div>
        <ContactForm />
      </section>
    </>
  );
}
