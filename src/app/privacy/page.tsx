import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — nickfig.dev",
  description: "How nickfig.dev handles the little data it collects.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy Policy — nickfig.dev",
    description: "How nickfig.dev handles the little data it collects.",
    url: "https://nickfig.dev/privacy",
  },
};

const LAST_UPDATED = "December 31, 2026";

const SECTIONS: { heading: string; body: React.ReactNode }[] = [
  {
    heading: "The short version",
    body: (
      <p>
        This is a personal portfolio site. It doesn&apos;t use cookies, doesn&apos;t run ads,
        doesn&apos;t track you across the web, and never sells your data. The only personal
        information collected is what you choose to send through the contact form.
      </p>
    ),
  },
  {
    heading: "Information you provide",
    body: (
      <>
        <p>
          When you submit the contact form, I receive your name, email address, and message.
          I use this only to respond to your inquiry and, if we work together, to communicate
          about the project.
        </p>
        <p>
          Form submissions are delivered via{" "}
          <a href="https://web3forms.com/privacy" target="_blank" rel="noopener noreferrer">
            Web3Forms
          </a>
          , which forwards them to my email. Web3Forms processes the submission under its own
          privacy policy.
        </p>
      </>
    ),
  },
  {
    heading: "Analytics",
    body: (
      <p>
        This site may use{" "}
        <a
          href="https://www.cloudflare.com/web-analytics/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cloudflare Web Analytics
        </a>{" "}
        to understand aggregate traffic, such as page views and referring sites. It is
        privacy-first: it doesn&apos;t use cookies, local storage, or fingerprinting, and
        doesn&apos;t identify individual visitors.
      </p>
    ),
  },
  {
    heading: "Hosting",
    body: (
      <p>
        The site is hosted on Cloudflare Pages. Like any web host, Cloudflare may process
        standard request data (such as IP address and browser type) to deliver the site and
        protect it from abuse. See{" "}
        <a
          href="https://www.cloudflare.com/privacypolicy/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Cloudflare&apos;s privacy policy
        </a>{" "}
        for details.
      </p>
    ),
  },
  {
    heading: "Sharing",
    body: (
      <p>
        I don&apos;t sell, rent, or share your personal information with third parties, except
        the service providers named above that are needed to run the site, or where required
        by law.
      </p>
    ),
  },
  {
    heading: "Retention",
    body: (
      <p>
        Contact messages are kept in my email for as long as they&apos;re useful for ongoing or
        potential work. You can ask me to delete them at any time.
      </p>
    ),
  },
  {
    heading: "Your rights",
    body: (
      <p>
        Depending on where you live, you may have the right to access, correct, or delete the
        personal information I hold about you. Email me and I&apos;ll take care of it.
      </p>
    ),
  },
  {
    heading: "Links to other sites",
    body: (
      <p>
        This site links to external sites like GitHub, LinkedIn, and live project demos.
        Those sites have their own privacy practices, which I don&apos;t control.
      </p>
    ),
  },
  {
    heading: "Changes",
    body: (
      <p>
        If this policy changes, I&apos;ll update it here and revise the date at the top.
      </p>
    ),
  },
  {
    heading: "Contact",
    body: (
      <p>
        Questions about this policy? Email{" "}
        <a href="mailto:dev@nickfig.dev">dev@nickfig.dev</a>.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
      <div className="mb-12">
        <p className="text-xs font-mono text-[var(--accent)] uppercase tracking-widest mb-3">
          Legal
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold tracking-tight text-[var(--text)]">
          Privacy Policy
        </h1>
        <p className="font-mono text-xs mt-3 text-[var(--faint)]">
          Last updated {LAST_UPDATED}
        </p>
      </div>

      <div className="max-w-2xl flex flex-col gap-10">
        {SECTIONS.map((s) => (
          <section key={s.heading} className="border-t border-[var(--border)] pt-6">
            <h2 className="font-display text-xl font-semibold text-[var(--text)] mb-3">
              {s.heading}
            </h2>
            <div className="flex flex-col gap-3 text-base text-[var(--muted)] leading-relaxed [&_a]:text-[var(--accent)] [&_a:hover]:underline">
              {s.body}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
