import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { faqs } from "@/config/business";
export function Faq() {
  return (
    <section className="section" id="faq">
      <div className="container faq-layout">
        <div>
          <div className="eyebrow">A little clarity</div>
          <h2 className="section-heading">
            Good Questions.
            <br />
            <em>Clear Answers.</em>
          </h2>
          <p className="section-intro">
            Everything starts with a conversation. Here are a few answers to help you plan.
          </p>
        </div>
        <Accordion type="single" collapsible>
          {faqs.map(([question, answer], i) => (
            <AccordionItem className="faq-item" key={question} value={`faq-${i}`}>
              <AccordionTrigger className="faq-trigger">{question}</AccordionTrigger>
              <AccordionContent className="faq-answer">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
