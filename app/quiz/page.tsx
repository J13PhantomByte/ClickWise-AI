import PageHero from "@/components/PageHero";
import Quiz from "@/components/Quiz";

export const metadata = {
  title: "Cyber Check Quiz"
};

export default function QuizPage() {
  return (
    <>
      <PageHero
        eyebrow="Cyber Check"
        title="Can You Spot The Threat?"
        description="Answer five quick scenarios about suspicious links, public computers, OTPs, AI voice scams, and password reuse. Feedback appears instantly after every choice."
      />
      <Quiz />
    </>
  );
}
