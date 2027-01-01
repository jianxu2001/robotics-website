import Link from "next/link";
import { QuickQuoteForm } from "@/components/inquiry-form";
import { photoContactLinks } from "@/lib/contact-context";

type QuoteProps = {
  sourcePath: string;
  topic: "carton-palletizing" | "bag-palletizing";
  model?: string;
};

export function PalletizerQuote({ sourcePath, topic, model }: QuoteProps) {
  const cartons = topic === "carton-palletizing";
  const links = photoContactLinks("en", { topic, sourcePath, model });
  return (
    <section id="quote" aria-labelledby="quote-title" className="scroll-mt-40 border-y border-white/10 bg-[#10161c] lg:scroll-mt-28">
      <div className="mx-auto grid max-w-7xl items-start gap-4 px-5 py-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:px-8 lg:py-14">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#f5b41b]">Factory quotation</p>
          <h2 id="quote-title" className="mt-3 text-2xl font-semibold leading-tight text-white sm:text-3xl">
            {model ? `Get a quote for ${model}` : cartons ? "Which cobot palletizer fits your line?" : "Get a bag palletizer quote"}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/75 lg:text-base lg:leading-7">
            {cartons
              ? "Start with carton weight and cartons per minute. We’ll check the payload with the gripper and quote the workstation for your stack height."
              : "Tell us the filled bag weight, material and bags per hour. We’ll recommend a robot and gripper and list any conveyor changes separately."}
          </p>
          <p className="mt-3 hidden text-sm leading-6 text-white/65 lg:block">
            {cartons ? "Include your destination country if known. Drawings can follow later." : "Already have a bagging line? A photo of the conveyor discharge helps us check the pickup point."}
          </p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#ffdb86]">
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="py-2 hover:underline">WhatsApp ↗</a>
            <a href={links.email} className="py-2 hover:underline">Email photos ↗</a>
            {cartons && <Link href="/products/cr-series#compare-cr-models" className="py-2 hover:underline">Compare CR models →</Link>}
          </div>
        </div>
        <div className="min-w-0 rounded-xl border border-white/15 bg-[#090d12] p-4 sm:p-6">
          <QuickQuoteForm topic={topic} sourcePath={sourcePath} model={model} />
        </div>
      </div>
    </section>
  );
}
