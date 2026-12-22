import { cn } from "@/lib/utils";

interface AboutSectionProps {
  className?: string;
}

export function AboutSection({ className }: AboutSectionProps) {
  return (
    <section
      id="about-me-section"
      className={cn("border-my-ink w-full border-t-2 pt-3.5", className)}
    >
      <h2 className="font-heading text-my-ink mb-3.5 text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]">
        About Me
      </h2>
      <p className="text-my-ink max-w-[70ch] text-lg leading-relaxed">
        I&apos;m Muhammad Nabil Fikri Sudjarpadi Putra, a full-stack engineer at
        Datacakra, contracted to Bank BTN. I work on partner-facing WebViews and
        backend integrations, including SNAP-based APIs and an AS/400 core
        banking gateway. Before banking, I built toeps.id end to end. It reached
        more than 22,000 users, and its Duitku integration automated 87% of over
        20,000 transactions. I&apos;m now deepening my focus on backend systems
        design.
      </p>
    </section>
  );
}
