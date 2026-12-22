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
        Hello, my name is Muhammad{" "}
        <strong className="font-semibold">Nabil Fikri</strong>
        &nbsp;Sudjarpadi Putra. I&apos;m a fullstack developer with{" "}
        <strong className="font-semibold">1+ years of experience</strong>{" "}
        building user-focused web applications with React, Next.js, and
        Express/Nest.js. My strongest work is in frontend development for
        banking products, and I&apos;m actively expanding my backend, database,
        and system design skills to design more complete and reliable systems.
      </p>
    </section>
  );
}
