import { PageSection } from "@/components/PageSection";
import { Reveal } from "@/components/Reveal";

const faqs = [
  {
    question: "Where are you based?",
    answer: "I am based in Hong Kong and have been shipping production work since 2015.",
  },
  {
    question: "What work can I start with you?",
    answer:
      "Technical consultation, website or application development, and codebase audit and refactoring.",
  },
  {
    question: "What proof can I review first?",
    answer:
    "You can view the past projects I designed and built.",
  },
  {
    question: "How do I start a collaboration?",
    answer: "Send an inquiry with your name, email, the kind of work, and the current challenge.",
  },
];

export function FaqSection() {
  return (
    <PageSection id="faq" labelledBy="faq-heading" tone="lifted">
      <Reveal>
        <h2
          id="faq-heading"
          className="mt-4 max-w-170 text-4xl leading-10 font-medium text-balance md:text-5xl md:leading-none"
        >
          FAQ
        </h2>
      </Reveal>
      <dl className="mt-12 grid gap-6 md:grid-cols-2">
        {faqs.map((item, index) => (
          <Reveal key={item.question} delay={index * 60}>
            <div className="h-full rounded-[40px] bg-background p-6">
              <dt className="text-xl leading-7 font-medium text-balance">{item.question}</dt>
              <dd className="mt-3 text-sm text-pretty text-muted-foreground">{item.answer}</dd>
            </div>
          </Reveal>
        ))}
      </dl>
    </PageSection>
  );
}
