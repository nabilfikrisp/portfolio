import { renderHighlights } from "./render-highlights";
import type { WorkExperience } from "./types";

export function WorkDetails({ work }: { work: WorkExperience }) {
  return (
    <>
      <p className="text-my-paragraph-secondary py-3 pt-2 font-semibold">
        {work.description}
      </p>

      {work.descriptionList.length > 0 && (
        <ul className="text-my-paragraph-secondary marker:text-my-accent-green list-outside list-disc space-y-1 pl-5 text-justify">
          {work.descriptionList.map((item) => (
            <li key={item}>
              {renderHighlights(item, {
                className: "text-my-accent-orange",
              })}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
