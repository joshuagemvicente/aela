import posthog from "posthog-js";

const key = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://eu.i.posthog.com";

function isLocalhost(hostname: string) {
  return (
    hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]"
  );
}

// Only real deployments report to PostHog. Development sessions (next dev) run
// with NODE_ENV "development", and any localhost host stays silent, so error
// tracking does not collect noise from local work.
const enabled =
  Boolean(key) &&
  process.env.NODE_ENV === "production" &&
  typeof window !== "undefined" &&
  !isLocalhost(window.location.hostname);

if (enabled) {
  posthog.init(key as string, {
    api_host: host,
    defaults: "2025-05-24",
  });
}
