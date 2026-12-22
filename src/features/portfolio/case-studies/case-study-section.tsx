import { cn } from "@/lib/utils";

interface CaseStudySectionProps {
  className?: string;
}

export function CaseStudySection({ className }: CaseStudySectionProps) {
  return (
    <section
      id="case-studies"
      aria-labelledby="case-studies-title"
      className={cn("border-my-ink mt-10 border-t-2 pt-3.5", className)}
    >
      <h2
        id="case-studies-title"
        className="font-heading text-my-ink mb-6 text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]"
      >
        Case Studies
      </h2>

      <article aria-labelledby="certificate-case-title">
        <h3
          id="certificate-case-title"
          className="font-heading text-my-ink mb-4 text-[clamp(30px,4.3vw,53px)] leading-[1.08] font-[560] tracking-[-0.035em] text-balance"
        >
          Automating certificates on toeps.id
        </h3>
        <dl>
          <div className="border-my-rule border-t py-3">
            <dt className="text-my-ink text-[0.9rem] font-[760]">Problem</dt>
            <dd className="text-my-ink mt-1 max-w-[62ch]">
              Generating certificates took manual work.
            </dd>
          </div>
          <div className="border-my-rule border-t py-3">
            <dt className="text-my-ink text-[0.9rem] font-[760]">Solution</dt>
            <dd className="text-my-ink mt-1 max-w-[62ch]">
              I automated certificate generation and made the PDFs available
              instantly.
            </dd>
          </div>
          <div className="bg-my-work text-my-work-ink mt-2 rounded-ee-[clamp(20px,4vw,32px)] p-4 sm:p-7">
            <dt className="text-[0.9rem] font-[760]">Result</dt>
            <dd className="mt-1 max-w-[62ch]">
              <strong className="font-heading mt-1 mb-0.5 block text-[clamp(38px,6vw,74px)] leading-[1.03] font-[570] tracking-[-0.039em]">
                2+ hours
              </strong>
              of manual work saved daily.
            </dd>
          </div>
        </dl>
      </article>
    </section>
  );
}
