import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Faq } from "@/data/services";
import { faqSchema } from "@/lib/seo";
import { Copy } from "./Copy";
import { JsonLd } from "./JsonLd";

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <Accordion type="single" collapsible className="border-t border-line">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger>{f.q}</AccordionTrigger>
            <AccordionContent><p className="read"><Copy>{f.a}</Copy></p></AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
