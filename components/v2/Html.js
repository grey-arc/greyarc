import { toPaths } from "@/lib/v2/site";

// Renders one of the page templates from lib/v2/site.js as server HTML,
// with the design's #hash links rewritten to real routes.
export default function Html({ html }) {
  return <div className="fade" dangerouslySetInnerHTML={{ __html: toPaths(html) }} />;
}
