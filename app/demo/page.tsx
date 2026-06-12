// Server wrapper — forces dynamic (streamed) rendering so the route-level
// loading.tsx boundary actually streams, matching the conditions where the
// bug was observed (force-dynamic pages behind loading.tsx).
import { DemoClient } from "./DemoClient";

export const dynamic = "force-dynamic";

export default async function Demo() {
  // small server delay so the page content misses the first flush
  await new Promise((r) => setTimeout(r, 150));
  return <DemoClient />;
}
