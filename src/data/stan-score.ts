/**
 * Snapshot of Project Rebel's Stan Score.
 * Source: Siphon research/coverage/intelligence.json (local, not in git).
 * Copied 2026-11-30 after batch rebel-2026-11-30-b11.
 * Only neutral-sample deep passes are in the score. Handed-over site fixes are not.
 */

export type StanHost = {
  host: string;
  reason: string;
};

export type StanCheckpoint = {
  label: string;
  date: string;
  intelligence: number;
  working: number;
  tested: number;
};

export const stanScore = {
  updated: "2026-11-30",
  intelligence: 97.6,
  working: 41,
  tested: 42,
  batch: "rebel-2026-11-30-b11",
  note: "41 of 42 tested sites worked. A tested site is one a guest can watch. A geo-restricted video is tested with the VPN set to the country where a guest can watch it. Hosts that do not resolve, are DRM, are paid-only, or that Siphon will not attempt are evaluated and then left out of both counts.",
  successes: [
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
    "[site]",
  ],
  fails: [
    {
      host: "[site]",
      reason: "The player info request returns HTTP 500.",
    },
  ] satisfies StanHost[],
  excluded: [
    {
      host: "[site]",
      reason: "Product marketing site, not a video a guest watches.",
    },
    {
      host: "[site]",
      reason: "Developer portal, not a watch page.",
    },
    { host: "[site]", reason: "Unreachable." },
    {
      host: "[site]",
      reason: "Does not resolve. A CDN hostname, not a watch page.",
    },
    { host: "[site]", reason: "Kakao TV, the video service, has ended." },
    { host: "[site]", reason: "Unreachable." },
    { host: "[site]", reason: "Unreachable." },
    { host: "[site]", reason: "DRM." },
    { host: "[site]", reason: "Unreachable." },
    { host: "[site]", reason: "Does not resolve." },
    {
      host: "[site]",
      reason: "Marketing site. The only clips are a few seconds long.",
    },
    { host: "[site]", reason: "Does not resolve." },
    { host: "[site]", reason: "Unreachable." },
    { host: "[site]", reason: "Unreachable." },
    { host: "[site]", reason: "No public video a guest can watch." },
    {
      host: "[site]",
      reason: "The watch page loads, and the player host is down.",
    },
    {
      host: "[site]",
      reason: "Not a site. Parsed from a Downie report.",
    },
  ] satisfies StanHost[],
  history: [
    { label: "Batch 1", date: "2026-11-23", intelligence: 81.8, working: 9, tested: 11 },
    { label: "Batch 2", date: "2026-11-23", intelligence: 64.7, working: 11, tested: 17 },
    { label: "Batch 3", date: "2026-11-23", intelligence: 57.9, working: 11, tested: 19 },
    { label: "Batch 4", date: "2026-11-23", intelligence: 63.2, working: 12, tested: 19 },
    { label: "Batch 5", date: "2026-11-23", intelligence: 73.7, working: 14, tested: 19 },
    { label: "Batch 6", date: "2026-11-23", intelligence: 89.5, working: 17, tested: 19 },
    { label: "Batch 7", date: "2026-11-23", intelligence: 82.1, working: 23, tested: 28 },
    { label: "Batch 8", date: "2026-11-23", intelligence: 92.6, working: 25, tested: 27 },
    { label: "Batch 9", date: "2026-11-30", intelligence: 91.7, working: 33, tested: 36 },
    { label: "UK retest", date: "2026-11-30", intelligence: 94.4, working: 34, tested: 36 },
    { label: "Italy retest", date: "2026-11-30", intelligence: 97.2, working: 35, tested: 36 },
    { label: "Batch 10", date: "2026-11-30", intelligence: 97.4, working: 38, tested: 39 },
    { label: "Batch 11", date: "2026-11-30", intelligence: 97.6, working: 41, tested: 42 },
  ] satisfies StanCheckpoint[],
};
