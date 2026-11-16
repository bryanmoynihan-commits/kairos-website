import type { Metadata } from "next";
import type { ReactNode } from "react";
import Footer from "@/components/Footer";
import FadeIn from "@/components/FadeIn";
import TrackedLink from "@/components/TrackedLink";
import ArrowIcon from "@/components/ArrowIcon";

export const metadata: Metadata = {
  title: "For Investors & Operating Partners",
  description:
    "Premium exits go to companies that run AI-native and grow efficiently. Kairos Performance builds the AI-native revenue operations that let businesses grow faster than they hire.",
  openGraph: {
    title: "For Investors & Operating Partners | Kairos Performance",
    url: "https://kairosperformance.ai/investors",
  },
};

const PARTNER_CONTACT_HREF =
  "/contact?from=partners&utm_source=website&utm_medium=investors-page&utm_campaign=partner-referral";
const ONE_PAGER_HREF = "/downloads/kairos-referral-guide.pdf";

const primaryButtonClass =
  "group inline-flex items-center gap-2 bg-[#f0f0eb] text-[#0e0d0d] text-sm font-semibold px-8 py-4 rounded-sm shadow-[0_1px_3px_rgba(240,237,232,0.08)] hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(240,237,232,0.15)] active:translate-y-0 active:shadow-[0_1px_3px_rgba(240,237,232,0.08)] transition-all duration-300 ease-out";

const secondaryButtonClass =
  "group inline-flex items-center gap-2 border border-[#333] text-[#f0f0eb] text-sm font-semibold px-8 py-4 rounded-sm hover:border-[#666] hover:-translate-y-0.5 transition-all duration-300 ease-out";

const ladderLinkClass =
  "group inline-flex items-center gap-2 text-sm font-medium text-[#c0bdb8] hover:text-[#f0f0eb] underline underline-offset-[6px] decoration-[#2a2a2a] hover:decoration-[#555] transition-colors duration-300 py-2";

function Arrow() {
  return (
    <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
      <ArrowIcon />
    </span>
  );
}

function CTAButtons({ location }: { location: string }) {
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <TrackedLink
        href={PARTNER_CONTACT_HREF}
        ctaName="Talk about a portfolio company"
        ctaLocation={location}
        className={primaryButtonClass}
      >
        Talk about a portfolio company
        <Arrow />
      </TrackedLink>
      <TrackedLink
        href={ONE_PAGER_HREF}
        ctaName="Download the referral guide (PDF)"
        ctaLocation={location}
        className={secondaryButtonClass}
      >
        Download the referral guide (PDF)
        <Arrow />
      </TrackedLink>
    </div>
  );
}

function LadderLink({ href, label, location }: { href: string; label: string; location: string }) {
  return (
    <TrackedLink href={href} ctaName={label} ctaLocation={location} className={ladderLinkClass}>
      {label}
      <Arrow />
    </TrackedLink>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <FadeIn delay={0}>
      <p className="text-sm uppercase tracking-widest text-[#999] mb-4">{children}</p>
    </FadeIn>
  );
}

function Heading({ children }: { children: ReactNode }) {
  return (
    <FadeIn delay={0.1}>
      <h2 className="text-3xl sm:text-4xl font-semibold text-[#f0f0eb] leading-snug mb-6">
        {children}
      </h2>
    </FadeIn>
  );
}

// The marker sits inline with vertical-align: middle, which centers it on the
// font's own x-height (where lowercase text visually sits), not the line box.
// pl-6 + -indent-6 hang it in the gutter so wrapped lines align with the text.
function Marker() {
  return (
    <svg
      width="8"
      height="10"
      viewBox="0 0 8 10"
      aria-hidden="true"
      className="inline-block align-middle mr-4 text-[#2dd4bf]"
    >
      <path d="M0 0L8 5L0 10Z" fill="currentColor" />
    </svg>
  );
}

function BulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-4">
      {items.map((item, i) => (
        <FadeIn key={i} delay={0.15 + i * 0.06}>
          <li className="pl-6 -indent-6 text-[#c0bdb8] text-base leading-relaxed">
            <Marker />
            {item}
          </li>
        </FadeIn>
      ))}
    </ul>
  );
}

function Lead({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-[#f0f0eb]">{children}</strong>;
}

const valueBullets = [
  <>
    <Lead>Growth first.</Lead> More capacity, faster cycles, a pipeline you can predict.
  </>,
  <>
    <Lead>Margin as proof.</Lead> The same work shows up in EBITDA.
  </>,
  <>
    <Lead>Built for the buyer&apos;s eye.</Lead> Every fix ties to a number worth showing in diligence.
  </>,
];

const inHouseBullets = [
  <>
    <Lead>Speed wins.</Lead> A good hire takes months to land and more to ramp. We deliver quick
    wins in 30 days and structural fixes in 90.
  </>,
  <>
    <Lead>Exit on the calendar?</Lead> We make revenue operations diligence-ready: records that
    reconcile, reporting a buyer can trust, processes they can underwrite.
  </>,
  <>
    <Lead>Yours from day one.</Lead> We build inside your systems, under your accounts. The
    know-how transfers to your team as we go.
  </>,
];

const lanes = [
  {
    label: "Value leaks from",
    software: "Fragmented systems, numbers that don't reconcile, manual handoffs",
    services: "Repetitive manual work inside delivery",
  },
  {
    label: "We build",
    software: "An AI-native revenue operating system",
    services: "Automation inside the delivery workflow",
  },
  {
    label: "You see it in",
    software: "Pipeline, productivity, GTM efficiency",
    services: "Gross margin and EBITDA",
  },
];

const cappingGrowth = [
  "Growth outran the systems underneath it",
  "An acquisition left three CRMs and data that doesn't match",
  "Delivery runs on manual, repeatable work",
];

const familiar = [
  "No RevOps function, or one person underwater",
  "Nobody trusts the forecast",
  "The board wants an AI plan. There isn't one.",
  "A past automation project stalled",
  "A new CRO or COO inherited a mess",
];

const startBullets = [
  <>
    <Lead>Start small.</Lead> A $2K to $5K Discovery Sprint, credited in full toward what comes
    next.
  </>,
  <>
    <Lead>Senior ownership.</Lead> The people who scope the work deliver it.
  </>,
  <>
    <Lead>Transparent pricing.</Lead> Every engagement is published.
  </>,
];

const stats = [
  { value: "$12M → $25M+", label: "ARR" },
  { value: "−30% → +17%", label: "EBITDA margin" },
  { value: "+40%", label: "CRM data accuracy" },
  { value: "−45%", label: "Time spent searching for information" },
];

const wrongCall = [
  "Pure financial engineering, no operational plan",
  "Biotech and research-driven life sciences",
  "Legacy on-premise systems, no appetite to modernize",
  "Buyers who want extra hands, not change",
];

export default function InvestorsPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-[#1f1f1f] pt-16 pb-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>For investors and operating partners</Eyebrow>
          <FadeIn delay={0.1}>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold text-[#f0f0eb] leading-[1.1] tracking-tight mb-6">
              <span className="block">
                Premium exits go to companies that run AI-native and grow efficiently.
              </span>
              <span className="block">We build the revenue side of that story.</span>
            </h1>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#c0bdb8] text-lg leading-relaxed mb-10">
              We build AI-native revenue operations that let businesses grow faster than they
              hire.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <CTAButtons location="investors_hero" />
          </FadeIn>
        </div>
      </section>

      {/* Why it moves the exit */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>Where the value is</Eyebrow>
          <Heading>Buyers pay for efficient growth.</Heading>
          <FadeIn delay={0.15}>
            <div className="space-y-5 text-[#c0bdb8] text-base leading-relaxed mb-10">
              <p>
                The highest multiples go to businesses that scale revenue without scaling headcount.
                How a company runs now drives what it&apos;s worth.
              </p>
              <p>
                Most have the growth plan. Few have the foundation to execute it. We build that
                foundation: connected systems, defined process, data you can rely on, and AI agents
                that run the work day to day.
              </p>
            </div>
          </FadeIn>
          <BulletList items={valueBullets} />
        </div>
      </section>

      {/* After the 100-day plan */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>Where we fit</Eyebrow>
          <Heading>We&apos;re what happens after the 100-day plan.</Heading>
          <FadeIn delay={0.15}>
            <p className="text-[#c0bdb8] text-base leading-relaxed mb-12">
              The first hundred days get all the attention. Months four through twenty-four decide
              whether the plan compounds or stalls. That&apos;s where we work.
            </p>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h3 className="text-xl font-semibold text-[#f0f0eb] mb-6">
              Building it in-house? We partner with your team to get there faster.
            </h3>
          </FadeIn>
          <BulletList items={inHouseBullets} />
        </div>
      </section>

      {/* Two business models */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>How the value shows up</Eyebrow>
          <Heading>Two business models. One foundation.</Heading>
          <FadeIn delay={0.15}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {(["software", "services"] as const).map((key) => (
                <div
                  key={key}
                  className="h-full p-8 border border-[#1f1f1f] border-t-2 border-t-[#2dd4bf] rounded-sm"
                >
                  <h3 className="text-lg font-semibold text-[#f0f0eb] mb-6">
                    {key === "software" ? "B2B software" : "Tech-enabled services"}
                  </h3>
                  <dl className="space-y-5">
                    {lanes.map((row) => (
                      <div key={row.label}>
                        <dt className="text-sm uppercase tracking-wider text-[#999] mb-1">
                          {row.label}
                        </dt>
                        <dd className="text-[#c0bdb8] text-base leading-relaxed">{row[key]}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Send us a company if */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>Pattern-match in 30 seconds</Eyebrow>
          <Heading>Send us a company if:</Heading>
          <FadeIn delay={0.15}>
            <div className="text-[#c0bdb8] text-base leading-relaxed mb-10">
              <p>
                <Lead>It fits the shape.</Lead> $5M to $100M revenue is typical, not a cap. Larger
                companies with immature revenue operations fit too.
              </p>
              <p>B2B software or tech-enabled services.</p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
            <div>
              <FadeIn delay={0.1}>
                <h3 className="text-lg font-semibold text-[#f0f0eb] mb-5">
                  Something&apos;s capping growth.
                </h3>
              </FadeIn>
              <BulletList items={cappingGrowth} />
            </div>
            <div>
              <FadeIn delay={0.1}>
                <h3 className="text-lg font-semibold text-[#f0f0eb] mb-5">
                  And one of these sounds familiar.
                </h3>
              </FadeIn>
              <BulletList items={familiar} />
            </div>
          </div>
          <FadeIn delay={0.1}>
            <p className="text-[#f0f0eb] text-lg leading-relaxed">
              Leadership turnover and active M&amp;A aren&apos;t dealbreakers. They&apos;re usually
              why we get the call.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Who else to introduce */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>Beyond the portfolio</Eyebrow>
          <Heading>One introduction can open several doors.</Heading>
          <FadeIn delay={0.15}>
            <p className="text-[#c0bdb8] text-base leading-relaxed mb-6">
              Operating partners. Fractional CROs. Board members. Growth investors. Bankers and
              advisors who see a lot of companies.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="text-[#c0bdb8] text-base leading-relaxed">
              <Lead>The easy question:</Lead> which of your portfolio companies has the most manual,
              fragmented operations? Start there.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* How it starts */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>How it starts</Eyebrow>
          <Heading>A measured way in.</Heading>
          <div className="mb-10">
            <BulletList items={startBullets} />
          </div>
          <FadeIn delay={0.1}>
            <div className="p-8 border border-[#1f1f1f] border-l-2 border-l-[#2dd4bf] rounded-sm mb-8">
              <p className="text-sm uppercase tracking-widest text-[#999] mb-3">Our guarantee</p>
              <p className="text-[#f0f0eb] text-lg font-medium leading-snug mb-3">
                If we can&apos;t build it and prove its impact, we don&apos;t recommend it.
              </p>
              <p className="text-[#c0bdb8] text-base leading-relaxed">
                Every engagement starts with an agreed scope and definition of done. If something
                we deliver doesn&apos;t meet it, we fix it at no additional fee. We build to be
                effective, not to be needed.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <LadderLink href="/pricing" label="See pricing" location="investors_start" />
          </FadeIn>
        </div>
      </section>

      {/* Proof */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>Done, not studied</Eyebrow>
          <Heading>We&apos;ve done this inside a PE-backed business.</Heading>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {stats.map((stat, i) => (
              <FadeIn key={stat.label} delay={i * 0.08}>
                <div className="h-full p-3.5 sm:p-6 border border-[#1f1f1f] rounded-sm transition-all duration-300 hover:border-[#333] hover:bg-[#2d2a2b]/40">
                  <p className="text-[clamp(0.9rem,4vw,1.25rem)] sm:text-xl xl:text-2xl font-semibold text-[#f0f0eb] mb-2 leading-tight whitespace-nowrap">
                    {stat.value}
                  </p>
                  <p className="text-xs uppercase tracking-wider text-[#999] text-balance">
                    {stat.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Wrong call */}
      <section className="border-b border-[#1f1f1f] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Eyebrow>Saving everyone time</Eyebrow>
          <Heading>Where we&apos;re the wrong call</Heading>
          <div className="mb-10">
            <BulletList items={wrongCall} />
          </div>
          <FadeIn delay={0.1}>
            <LadderLink
              href="/operator-insights/is-kairos-performance-the-right-fit"
              label="Read the full fit guide"
              location="investors_wrong_call"
            />
          </FadeIn>
        </div>
      </section>

      {/* CTA band */}
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <Heading>Have a portfolio company in mind?</Heading>
          <FadeIn delay={0.15}>
            <p className="text-[#c0bdb8] text-base leading-relaxed mb-10">
              Thirty minutes on one company. You get a straight read on whether we&apos;re the right
              call, from a principal, not an SDR.
            </p>
          </FadeIn>
          <FadeIn delay={0.2}>
            <CTAButtons location="investors_end" />
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
