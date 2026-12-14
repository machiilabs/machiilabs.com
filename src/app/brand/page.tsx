import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Brand",
  description:
    "Download the Mach II Labs logo as SVG or PNG, for light and dark backgrounds.",
  alternates: { canonical: "https://machiilabs.com/brand" },
};

const LOGOS = [
  {
    file: "mach-ii-labs-logo-light-background",
    name: "Logo for light backgrounds",
    width: 4096,
    height: 1126,
    preview: "bg-white",
    size: "w-full max-w-md",
  },
  {
    file: "mach-ii-labs-logo-dark-background",
    name: "Logo for dark backgrounds",
    width: 4096,
    height: 1126,
    preview: "bg-[#070b12]",
    size: "w-full max-w-md",
  },
  {
    file: "mach-ii-labs-mark",
    name: "Symbol, for any background",
    width: 4096,
    height: 2725,
    preview: "bg-[linear-gradient(90deg,#fff_50%,#070b12_50%)]",
    size: "w-full max-w-56",
  },
];

const downloadClass =
  "rounded-md border border-[#d1d5db] bg-white px-4 py-2 text-sm font-semibold text-[#1a1a1a] transition-colors hover:border-[#8a5a20] hover:text-[#8a5a20]";

export default function BrandPage() {
  return (
    <div className="min-h-dvh bg-[#fafafa] text-[#1a1a1a]">
      <style>{`body{background:#fafafa;color:#1a1a1a}`}</style>
      <SiteHeader active="brand" tone="light" />

      <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:px-10">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Brand
        </h1>
        <p className="mt-6 text-base leading-relaxed sm:text-lg">
          The Mach II Labs logo, with a transparent background. SVG stays sharp
          at any size. PNG is 4096 pixels wide.
        </p>

        {LOGOS.map((logo) => (
          <section
            key={logo.file}
            className="mt-10 overflow-hidden rounded-lg border border-[#e5e7eb] bg-white"
          >
            <div
              className={`flex justify-center px-8 py-12 sm:px-12 ${logo.preview}`}
            >
              <Image
                src={`/brand/${logo.file}.svg`}
                alt={logo.name}
                width={logo.width}
                height={logo.height}
                className={`h-auto ${logo.size}`}
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[#e5e7eb] px-5 py-4">
              <h2 className="font-display text-base font-semibold">
                {logo.name}
              </h2>
              <div className="flex gap-3">
                {/* ?download=1 skips the dark preview page that next.config.ts shows for the bare address. */}
                <a
                  href={`/brand/${logo.file}.svg?download=1`}
                  download={`${logo.file}.svg`}
                  aria-label={`Download SVG: ${logo.name}`}
                  className={downloadClass}
                >
                  SVG
                </a>
                <a
                  href={`/brand/${logo.file}.png`}
                  download={`${logo.file}.png`}
                  aria-label={`Download PNG: ${logo.name}`}
                  className={downloadClass}
                >
                  PNG
                </a>
              </div>
            </div>
          </section>
        ))}

        <p className="mt-14 text-sm text-[#4b5563]">
          <Link
            href="/"
            className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline"
          >
            ← Home
          </Link>
        </p>
      </main>
    </div>
  );
}
