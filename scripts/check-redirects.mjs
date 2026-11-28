// Requests every legacy Weebly URL against a running site and checks where it lands.
// Usage: npm run check:redirects -- [base URL]   (default http://localhost:3000)
// Works against `npm run dev`, `npm run preview` (http://localhost:8787) or a deployed preview URL.
import { readFileSync } from "node:fs";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");

// Read the mapping without a TypeScript toolchain: pull the object literals out of the source.
const src = readFileSync(new URL("../src/lib/redirects.ts", import.meta.url), "utf8");
const redirects = [...src.matchAll(/source: "([^"]+)",\s*destination: "([^"]+)",\s*permanent: (true|false)/g)].map(
  ([, source, destination, permanent]) => ({ source, destination, permanent: permanent === "true" }),
);

let failures = 0;
for (const r of redirects) {
  const res = await fetch(base + r.source, { redirect: "manual" });
  const location = res.headers.get("location") ?? "";
  const landed = new URL(location, base).pathname;
  const expected = r.permanent ? [301, 308] : [302, 307];
  let ok = expected.includes(res.status) && landed === r.destination;
  if (ok) {
    const page = await fetch(base + r.destination);
    ok = page.status === 200;
  }
  if (!ok) failures++;
  console.log(`${ok ? "ok  " : "FAIL"} ${res.status} ${r.source} -> ${landed || "(none)"}${ok ? "" : `  (expected ${r.destination})`}`);
}

console.log(`\n${redirects.length - failures}/${redirects.length} legacy URLs reach their destination.`);
process.exit(failures ? 1 : 0);
