interface HighlightOptions {
  className?: string;
}

export function renderHighlights(text: string, options?: HighlightOptions) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={i}
          className={options?.className}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}
