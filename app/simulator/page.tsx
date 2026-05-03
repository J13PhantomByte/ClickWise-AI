import PageHero from "@/components/PageHero";
import PhishingSimulator from "@/components/PhishingSimulator";

export const metadata = {
  title: "Phishing Simulator"
};

export default function SimulatorPage() {
  return (
    <>
      <PageHero
        eyebrow="Phishing simulator"
        title="Check Before You Click"
        description="Click each fake URL card to reveal suspicious parts such as unknown domains, shortened links, urgent wording, login requests, and fake scholarship bait."
      />
      <PhishingSimulator />
    </>
  );
}
