import { cn } from "@/lib/utils";
import { ExternalLinkIcon } from "lucide-react";
import Link from "next/link";
import { CREDENTIALS } from "../experience/data";

interface CredentialsSectionProps {
  className?: string;
}

export function CredentialsSection({ className }: CredentialsSectionProps) {
  return (
    <section
      id="credentials-section"
      className={cn("border-my-ink w-full border-t-2 pt-3.5", className)}
    >
      <h2 className="font-heading text-my-ink mb-4 text-[clamp(25px,3.25vw,42px)] leading-[1.04] font-[570] tracking-[-0.035em]">
        Credentials
      </h2>
      <ul className="border-my-rule border-t">
        {CREDENTIALS.map((credential) => (
          <li
            key={credential.href}
            className="border-my-rule border-b py-3"
          >
            <Link
              href={credential.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-my-ink focus-visible:outline-my-focus inline-flex min-w-0 items-center gap-1"
            >
              <span className="font-[730] underline-offset-4 hover:underline">
                {credential.title}
              </span>
              <ExternalLinkIcon
                aria-hidden="true"
                size={14}
                className="shrink-0"
              />
            </Link>
            <p className="text-my-subtle mt-0.5 text-[0.875rem]">
              {credential.issuer} · {credential.date}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
