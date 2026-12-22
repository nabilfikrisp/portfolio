interface JsonLdProps {
  data: object;
}

export function JsonLd({ data }: JsonLdProps) {
  // A literal closing script tag in a post title must stay inside the JSON.
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
