import type { ReactNode, Ref } from "react";
import { demo } from "@/lib/needs";

/** What people see after sending a form. `children` is the message for a request that really arrived. */
export function FormResult({ ref, delivered, title, notSent, phone, children }: { ref: Ref<HTMLDivElement>; delivered: boolean; title: string; notSent: string; phone: string | null; children: ReactNode }) {
  return (
    <div ref={ref} tabIndex={-1} role="status" className="rounded-lg bg-mist p-7 focus:outline-none sm:p-9">
      <h3>{delivered ? title : notSent}</h3>
      {delivered ? (
        <p className="mt-3">{children}</p>
      ) : (
        <>
          <p className="mt-3">
            This form isn&rsquo;t connected yet. Nothing you typed was saved or passed on.
            {!demo && phone ? ` Please call ${phone} instead.` : ""}
          </p>
          {demo && (
            <div className="mt-6 border-l-4 border-marigold pl-5">
              <p>On a working site, you would see this:</p>
              <p className="mt-2"><strong>{title}.</strong> {children}</p>
            </div>
          )}
        </>
      )}
    </div>
  );
}
