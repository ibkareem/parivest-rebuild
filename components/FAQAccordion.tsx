import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export type FAQItem = {
  question: string;
  answer?: string;
  ans?: string;
  ans2?: string;
  ans3?: string;
  /** Rich content — lists, subheadings, contact info. Rendered after the text fields. */
  rates?: ReactNode;
};

export function FAQAccordion({ items }: { items: FAQItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details className="faq-item" key={item.question}>
          <summary>
            <span>{item.question}</span>
            <ChevronDown size={19} aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            {item.answer ? <p>{item.answer}</p> : null}
            {item.ans ? <p>{item.ans}</p> : null}
            {item.ans2 ? <p>{item.ans2}</p> : null}
            {item.ans3 ? <p>{item.ans3}</p> : null}
            {item.rates ? <div className="faq-rates">{item.rates}</div> : null}
          </div>
        </details>
      ))}
    </div>
  );
}
