import { Copy } from "@/components/Copy";
import { CallButton, RequestButton } from "@/components/Actions";
import { hoursText, phoneText } from "@/config/site";

/** The one clear next step at the end of a page. */
export function NextStep({ title = "Talk it through with someone", text = "Tell us what’s going on. We’ll say what we can help with, and what we can’t." }: { title?: string; text?: string }) {
  return (
    <section className="bg-marigold">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end md:py-24">
        <div>
          <h2 className="max-w-[18ch]">{title}</h2>
          <p className="read mt-5 text-xl">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <RequestButton />
            <CallButton className="bg-transparent hover:bg-white" />
          </div>
        </div>
        <dl className="space-y-4">
          <div><dt className="font-bold">Phone</dt><dd><Copy>{phoneText}</Copy></dd></div>
          <div><dt className="font-bold">Hours</dt><dd><Copy>{hoursText}</Copy></dd></div>
        </dl>
      </div>
    </section>
  );
}
