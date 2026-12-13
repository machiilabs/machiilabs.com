import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  title: "Privacy Statement",
  description:
    "How Mach II Labs handles the website, downloads, announcement list, and apps, including Liszt Mail.",
  alternates: { canonical: "https://machiilabs.com/privacy" },
};

const lastUpdated = "December 12, 2026";

export default function PrivacyPage() {
  return (
    <div className="min-h-dvh bg-[#fafafa] text-[#1a1a1a]">
      <style>{`body{background:#fafafa;color:#1a1a1a}`}</style>
      <SiteHeader active="privacy" tone="light" />

      <main className="mx-auto w-full max-w-2xl px-6 py-16 sm:px-10">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          Privacy Statement
        </h1>
        <p className="mt-3 text-sm text-[#4b5563]">Last updated {lastUpdated}</p>
        <p className="mt-6 text-base leading-relaxed text-[#1a1a1a] sm:text-lg">
          Mach II Labs operates machiilabs.com and the software we publish from
          it. We do not collect, sell, or otherwise distribute your data. Our
          apps do not send reports unless you choose to write to us.
        </p>

        <section className="mt-12">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            Scope
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            This statement covers the website (machiilabs.com), application
            downloads, the optional product-announcement list, support email,
            and Mach II Labs applications including Liszt Mail, Skagway, and
            15CE Flasher.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            What we promise about the software
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4b5563]">
            <li>
              No invisible reports from the apps. Usage logs, crash reports,
              and other telemetry stay on your device unless you send them.
            </li>
            <li>
              The software lives on your device. There is no Mach II Labs
              account and no backend we can turn off in order for the app to
              keep running.
            </li>
            <li>
              Bug reports and diagnostics are user-initiated. Email you send is
              read by a person. It is not an automatic signup for announcements.
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            Information we collect
          </h2>

          <h3 className="mt-6 text-base font-semibold text-[#1a1a1a]">
            Website visits
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            We use Vercel Analytics and Cloudflare to see aggregate traffic:
            which pages are viewed, roughly how often, and similar visit
            counts. We use this to run the site. These tools are cookieless
            and are not used for advertising.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Hosting and CDN providers see ordinary request data (such as IP
            address, browser type, and the page requested) in order to
            deliver the site. We do not use those logs as a visitor list.
          </p>

          <h3 className="mt-6 text-base font-semibold text-[#1a1a1a]">
            Downloads
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Download buttons go through a short redirect on our site so we can
            count how often each application is downloaded. That count is the
            product name only. The file itself is served from
            downloads.machiilabs.com.
          </p>

          <h3 className="mt-6 text-base font-semibold text-[#1a1a1a]">
            Product announcements
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            If you opt in, we store your email address so we can send
            occasional product announcements (new releases and important
            updates). We keep that address only for that purpose. We do not
            sell or distribute it. You can leave anytime via the unsubscribe
            link in an announcement; that removes your address from the list.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Newsletter images load from machiilabs.com when your mail app
            shows them. Every subscriber gets the same image and page links,
            so we can&apos;t tell who opened a newsletter or what they clicked.
            Only the unsubscribe link is personal, and it does nothing except
            unsubscribe you.
          </p>

          <h3 className="mt-6 text-base font-semibold text-[#1a1a1a]">
            Support mail
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            If you write to{" "}
            <a
              href="mailto:support@machiilabs.com"
              className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline"
            >
              support@machiilabs.com
            </a>{" "}
            or{" "}
            <a
              href="mailto:contact@machiilabs.com"
              className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline"
            >
              contact@machiilabs.com
            </a>
            , we read the message to help you and keep it as long as needed to
            handle the conversation.
          </p>

          <h3 className="mt-6 text-base font-semibold text-[#1a1a1a]">
            Liszt Mail
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Liszt Mail connects your device directly to your mail providers.
            Your mail, passwords, and settings stay on your devices and with
            your mail provider. Mach II Labs never receives any of it. Remote
            images are off until you load them.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Your tags, Smart Views, pins and decisions about senders are kept
            in a folder named Liszt in your own mail accounts, so your devices
            stay in step. The app also downloads a public list of known
            trackers about once a week. That request says nothing about you or
            your mail.
          </p>
          <h4 className="mt-5 text-sm font-semibold text-[#1a1a1a]">
            Gmail: what Liszt Mail accesses
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            When you add a Gmail account and sign in with Google, Liszt Mail
            accesses your Gmail messages (headers, text and attachments), your
            folders and labels, whether messages are read or starred, and the
            email address of your Google account. It uses Gmail&apos;s
            standard mail connections (IMAP and SMTP) with the access you
            grant.
          </p>
          <h4 className="mt-5 text-sm font-semibold text-[#1a1a1a]">
            Gmail: how it is used
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Only to give you the app&apos;s features: showing, searching and
            organizing your mail, applying the rules you set, telling you
            about new mail, and sending the mail you write. Your email address
            tells the app which account you signed in to. Liszt Mail never
            uses your Gmail data for advertising, or to train or run AI
            models.
          </p>
          <h4 className="mt-5 text-sm font-semibold text-[#1a1a1a]">
            Gmail: sharing
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Liszt Mail connects directly from your device to Google. Mach II
            Labs has no server that receives your Gmail data or your sign-in,
            no person at Mach II Labs can read it, and we never sell it or
            transfer it to anyone. If you use iCloud Keychain, Apple syncs
            your sign-in between your own devices with end-to-end encryption,
            so neither Apple nor Mach II Labs can read it.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Liszt Mail&apos;s use and transfer of information received from
            Google APIs will adhere to the{" "}
            <a href="https://developers.google.com/terms/api-services-user-data-policy" className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline">
              Google API Services User Data Policy
            </a>
            , including the Limited Use requirements.
          </p>
          <h4 className="mt-5 text-sm font-semibold text-[#1a1a1a]">
            Gmail: how it is protected
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Every connection to Google is encrypted (TLS). You sign in on
            Google&apos;s own page, so Liszt Mail never sees your Google
            password. Your sign-in is kept in the system Keychain. Your mail
            is kept in the app&apos;s own private storage on your device,
            which iPhone and iPad encrypt, as does a Mac with FileVault turned
            on.
          </p>
          <h4 className="mt-5 text-sm font-semibold text-[#1a1a1a]">
            Gmail: how long it is kept, and how to delete it
          </h4>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Your mail stays on your device while the account is in Liszt
            Mail. Removing the account deletes its mail from that device,
            including attachments the app downloaded and its search index.
            Files you saved elsewhere are yours and stay where you put them.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            When you remove the account, you choose whether to remove it from
            your other devices as well. If you do, Liszt Mail also deletes
            your saved sign-in and cancels its access at Google. If you remove
            it from one device only, your sign-in stays in your Keychain for
            the others. You can cancel access yourself at any time in your{" "}
            <a href="https://myaccount.google.com/permissions" className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline">
              Google Account
            </a>
            .
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            On iPhone and iPad, deleting the app also deletes the mail it
            stored. On a Mac, remove your accounts before deleting the app,
            because macOS keeps an app&apos;s data when the app goes in the
            Trash. Mail at Google is not affected by removing an account or
            deleting the app.
          </p>

          <h3 className="mt-6 text-base font-semibold text-[#1a1a1a]">
            Applications
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Mach II Labs apps do not send usage analytics or silent
            diagnostics. Your library, files, and mail stay on your devices.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Some apps offer optional update checks that are off by default. If
            you turn them on, or choose Check for Updates, the app only asks
            whether a newer build exists. That request goes to our download
            host.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            How we use information
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4b5563]">
            <li>To operate and improve the website and downloads</li>
            <li>To count visits and downloads in aggregate</li>
            <li>To send announcements you asked for</li>
            <li>To answer support and contact mail</li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            Cookies
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            We do not use advertising or tracking cookies on the public site.
            The visit metrics described above are cookieless.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            Service providers
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            We use third parties for hosting the site. They see only what is
            needed to deliver the pages and downloads.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            How long we keep it
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Announcement emails are kept until you unsubscribe. Support mail is
            kept as long as we need it to help you. Aggregate visit and
            download counts are kept to understand traffic over time. Hosting
            logs follow each provider&apos;s ordinary retention. Mail in Liszt
            Mail is never on our systems; how long it stays on your device is
            described under Liszt Mail above.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            Your choices
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#4b5563]">
            <li>
              You can use the site and download software without joining the
              announcement list.
            </li>
            <li>
              You can unsubscribe from announcements at any time using the
              link in those emails, or write to us and ask to be removed.
            </li>
            <li>
              You can leave automatic update checks off. The apps keep
              working.
            </li>
            <li>
              If you want us to delete support mail or an announcement
              address, email{" "}
              <a
                href="mailto:support@machiilabs.com"
                className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline"
              >
                support@machiilabs.com
              </a>
              .
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-display text-lg font-semibold text-[#8a5a20]">
            Contact
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4b5563]">
            Mach II Labs
            <br />
            <a
              href="mailto:contact@machiilabs.com"
              className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline"
            >
              contact@machiilabs.com
            </a>
          </p>
        </section>

        <p className="mt-14 text-sm text-[#4b5563]">
          <Link href="/" className="text-[#1a1a1a] underline-offset-4 hover:text-[#8a5a20] hover:underline">
            ← Home
          </Link>
        </p>
      </main>
    </div>
  );
}
