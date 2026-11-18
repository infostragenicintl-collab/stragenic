/** Renders a JSON-LD block. `</` is escaped so a quote containing "</script>"
 *  inside a patient story or FAQ answer cannot break out of the script tag. */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/<\//g, "<\\/");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
