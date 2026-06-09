// Renders a schema.org JSON-LD payload as a script tag.
// Server-rendered into the static HTML so crawlers and AI agents read it
// without executing JavaScript.
export default function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // Schema is built from trusted strings; escape the closing tag defensively.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
