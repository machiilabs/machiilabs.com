import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/lib/supabase/auth";
import { stanScore, type StanHost } from "@/data/stan-score";
import { signOutAdmin } from "../actions";

export const metadata: Metadata = {
  title: "Siphon",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

function formatUpdated(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    timeZone: "America/Los_Angeles",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function HostReasons({ hosts }: { hosts: StanHost[] }) {
  return (
    <ul className="mt-4 divide-y divide-white/10 border-y border-white/10">
      {hosts.map((item) => (
        <li key={item.host} className="py-3">
          <p className="font-medium text-snow">{item.host}</p>
          <p className="mt-0.5 text-sm text-fog">{item.reason}</p>
        </li>
      ))}
    </ul>
  );
}

export default async function SiphonDashboardPage() {
  if (
    stanScore.successes.length !== stanScore.working ||
    stanScore.successes.length + stanScore.fails.length !== stanScore.tested
  ) {
    throw new Error("Stan snapshot counts do not match its lists");
  }

  const user = await requireAdmin();
  const score = stanScore.intelligence.toFixed(1);

  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-14">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-8">
        <div>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-afterburn uppercase">
            Mach II Labs
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-snow">
            Siphon
          </h1>
          <p className="mt-2 text-sm text-fog">Signed in as {user.email}</p>
        </div>
        <form action={signOutAdmin}>
          <button
            type="submit"
            className="rounded-md border border-white/15 px-3 py-2 text-sm text-fog transition hover:border-white/30 hover:text-snow"
          >
            Sign out
          </button>
        </form>
      </header>

      <section className="mt-10 rounded-lg border border-white/10 bg-white/[0.03] px-5 py-6">
        <p className="text-xs tracking-wide text-fog uppercase">
          Stan Score · updated {formatUpdated(stanScore.updated)}
        </p>
        <p className="mt-2 font-display text-6xl font-bold tracking-tight text-snow">
          {score}%
        </p>
        <p className="mt-3 text-lg text-snow">
          {stanScore.working} working of {stanScore.tested} tested
        </p>
        <p className="mt-3 max-w-2xl text-sm text-fog">
          If I try a site I’ve never tried before, the chance it will succeed is about {score}%.
        </p>
        <p className="mt-3 max-w-2xl text-sm text-fog">{stanScore.note}</p>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-snow">
          How the score moved
        </h2>
        <p className="mt-1 text-sm text-fog">
          The number after each batch, across every site scored so far.
        </p>
        <ol className="mt-6 space-y-3">
          {stanScore.history.map((point) => (
            <li key={point.label} className="grid grid-cols-[5.5rem_1fr_auto] items-center gap-3">
              <span className="text-sm text-fog">{point.label}</span>
              <span className="h-2 overflow-hidden rounded-full bg-white/10">
                <span
                  className="block h-full rounded-full bg-afterburn"
                  style={{ width: `${point.intelligence}%` }}
                />
              </span>
              <span className="text-right text-sm text-snow tabular-nums">
                {point.intelligence.toFixed(1)}%
                <span className="ml-2 text-fog">
                  {point.working}/{point.tested}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-snow">
          Working
          <span className="ml-2 text-sm font-normal text-fog">
            {stanScore.successes.length}
          </span>
        </h2>
        <ul className="mt-4 grid gap-x-8 sm:grid-cols-2 lg:grid-cols-3">
          {stanScore.successes.map((host) => (
            <li
              key={host}
              className="border-b border-white/10 py-2 text-sm text-snow"
            >
              {host}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-snow">
          Failed, and in the score
          <span className="ml-2 text-sm font-normal text-fog">
            {stanScore.fails.length}
          </span>
        </h2>
        <p className="mt-1 text-sm text-fog">
          A guest can watch these. The download did not succeed, so they count
          against the score.
        </p>
        <HostReasons hosts={stanScore.fails} />
      </section>

      <section className="mt-12">
        <h2 className="font-display text-lg font-semibold text-snow">
          Evaluated, not in the score
          <span className="ml-2 text-sm font-normal text-fog">
            {stanScore.excluded.length}
          </span>
        </h2>
        <p className="mt-1 text-sm text-fog">
          Unreachable, DRM, paid-only, or not a video a guest can watch.
        </p>
        <HostReasons hosts={stanScore.excluded} />
      </section>

      <p className="mt-12 text-sm text-fog">
        <Link
          href="/admin"
          className="text-snow underline-offset-4 hover:underline"
        >
          ← Admin
        </Link>
      </p>
    </main>
  );
}
