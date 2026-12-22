import { cn } from "@/lib/utils";
import { renderHighlights } from "./render-highlights";
import type { WorkExperience } from "./types";

/**
 * Entries always show their role, company, dates, description, location, and
 * stack. Only a non-featured entry's bullet list sits behind a native
 * `details` toggle, so the bullets stay in the static HTML and expand in place
 * without JavaScript. The featured company shows its complete history.
 */
export function WorkEntry({ work }: { work: WorkExperience }) {
  const isFeatured = (work.roles?.length ?? 0) > 0;

  if (isFeatured) {
    return <FeaturedEntry work={work} />;
  }

  return (
    <article className="border-my-ink relative border-t pt-4">
      <TimelineDot className="top-7.75" />
      <h3 className="font-heading text-[clamp(24px,3.2vw,40px)] leading-[1.08] font-[560] tracking-[-0.035em] text-balance">
        {work.title}
      </h3>
      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1">
        <CompanyMark
          name={work.company}
          imageUrl={work.imageUrl}
          sub={work.employmentType}
        />
        <p className="text-my-ink justify-self-end text-[0.84rem] font-[750] whitespace-nowrap tabular-nums">
          {work.date}
        </p>
      </div>

      <div className="mt-3 max-w-[70ch]">
        <p className="max-w-[65ch] font-[730]">{work.description}</p>
        {work.descriptionList.length > 0 && (
          <details className="group">
            <DisclosureSummary label={`${work.title} at ${work.company}`} />
            <BulletList items={work.descriptionList} />
          </details>
        )}
      </div>

      <EntryMeta
        location={work.location}
        stack={work.stack}
      />
    </article>
  );
}

function FeaturedEntry({ work }: { work: WorkExperience }) {
  return (
    <article className="relative">
      <TimelineDot className="bg-my-accent-green top-6" />
      {/* Title and logo share row 1 at every width; the date sits beneath them. */}
      <header className="bg-my-feature text-my-feature-ink grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2.5 rounded-none rounded-ee-[clamp(20px,4vw,32px)] p-3.5 sm:gap-x-4 sm:gap-y-3 sm:p-8">
        <h3 className="text-my-feature-ink font-heading col-start-1 row-start-1 text-[clamp(38px,11vw,82px)] leading-[0.96] font-[560] tracking-[-0.037em] sm:text-[clamp(38px,7vw,82px)]">
          {work.company}
        </h3>
        <div className="col-start-2 row-start-1 self-start sm:self-center">
          <CompanyMark
            name={work.company}
            imageUrl={work.imageUrl}
            showName={false}
            compact
          />
        </div>
        <p className="text-my-feature-ink col-span-2 col-start-1 row-start-2 justify-self-start border-t border-current pt-2 text-[0.84rem] font-[750] tabular-nums sm:w-full sm:pt-3 max-sm:text-[0.715rem]">
          {work.date}
        </p>
      </header>

      <div className="px-3.5 pt-4 pb-4 sm:px-8 sm:pt-6">
        {work.employmentType && (
          <p className="text-my-subtle text-[0.815rem] font-semibold">
            {work.employmentType}
          </p>
        )}
        {work.location && (
          <p className="text-my-subtle text-[0.815rem] font-semibold">
            {work.location}
          </p>
        )}

        <ol className="border-my-rule mt-4 border-t">
          {work.roles?.map((role, index) => (
            <li
              key={role.title}
              className="border-my-rule border-b py-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-3.5 gap-y-1">
                <h4 className="font-heading text-[clamp(24px,3.25vw,39px)] leading-[1.08] font-[570] tracking-[-0.028em]">
                  {role.title}
                </h4>
                <p className="text-my-subtle text-[0.775rem] font-bold tabular-nums">
                  {role.date}
                </p>
              </div>
              {role.label && (
                <p className="text-my-subtle mt-1 text-[0.78rem] font-[680]">
                  {role.label}
                </p>
              )}
              <div className="mt-2">
                <p
                  className={`max-w-[58ch] ${
                    index === 0
                      ? "font-sans text-[clamp(17px,1.65vw,23px)] leading-[1.36] font-semibold tracking-[-0.015em]"
                      : ""
                  }`}
                >
                  {role.description}
                </p>
                <BulletList items={role.descriptionList} />
              </div>
            </li>
          ))}
        </ol>

        <EntryMeta
          location={work.location}
          stack={work.stack}
          omitLocation
        />
      </div>
    </article>
  );
}

/**
 * Native `details` exposes its open state to CSS through `group-open`, so the
 * read-more control needs no JavaScript. The control is labeled by the entry
 * it belongs to.
 */
function DisclosureSummary({ label }: { label: string }) {
  return (
    <summary
      className={cn(
        "text-my-ink focus-visible:outline-my-focus mt-2 inline-flex min-h-11 cursor-pointer items-center text-sm font-bold underline underline-offset-4 focus-visible:outline-3 focus-visible:outline-offset-4",
        "[&::-webkit-details-marker]:hidden list-none",
      )}
    >
      <span className="sr-only">Details for {label}: </span>
      <span className="group-open:hidden">Read more</span>
      <span className="hidden group-open:inline">Read less</span>
    </summary>
  );
}

function BulletList({ items }: { items: readonly string[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="marker:text-my-work-rule mt-2 max-w-[70ch] list-outside list-disc space-y-1 pl-5">
      {items.map((item) => (
        <li key={item}>
          {renderHighlights(item, { className: "font-semibold" })}
        </li>
      ))}
    </ul>
  );
}

function TimelineDot({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`bg-my-surface border-my-accent-green absolute -inset-s-5 h-2.5 w-2.5 border-2 ${className ?? ""}`}
    />
  );
}

function CompanyMark({
  name,
  imageUrl,
  sub,
  showName = true,
  compact = false,
}: {
  name: string;
  imageUrl: string;
  sub?: string;
  showName?: boolean;
  /** Smaller logo for narrow feature mastheads. */
  compact?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <img
        src={imageUrl}
        alt={showName ? name : `${name} logo`}
        title={name}
        width={44}
        height={44}
        className={cn(
          "rounded-none rounded-ee-lg bg-white object-scale-down p-1",
          compact ? "h-8 w-8 sm:h-11 sm:w-11" : "h-11 w-11",
        )}
      />
      {showName && (
        <div>
          <p className="leading-tight font-[790]">{name}</p>
          {sub && <p className="text-[0.815rem] font-semibold">{sub}</p>}
        </div>
      )}
    </div>
  );
}

function EntryMeta({
  location,
  stack,
  omitLocation,
}: {
  location?: string;
  stack?: readonly string[];
  omitLocation?: boolean;
}) {
  if (!stack?.length && (omitLocation || !location)) return null;
  return (
    <div className="text-my-subtle mt-3 space-y-1 text-[0.815rem]">
      {!omitLocation && location && (
        <p className="text-my-subtle">{location}</p>
      )}
      {stack && stack.length > 0 && (
        <p className="text-my-subtle">
          <span className="font-semibold">Stack:</span> {stack.join(", ")}
        </p>
      )}
    </div>
  );
}
