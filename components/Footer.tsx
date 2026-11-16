import Link from "next/link";
import TrackedLink from "@/components/TrackedLink";
import ArrowIcon from "@/components/ArrowIcon";

export default function Footer() {
  return (
    <footer className="relative border-t border-[#1f1f1f] bg-[#0e0d0d] overflow-hidden">
      {/* Atmospheric glow at top edge */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(240,237,232,0.06) 0%, rgba(240,237,232,0.02) 40%, transparent 70%)",
        }}
      />

      <div className="relative max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="text-sm uppercase tracking-widest text-[#999] mb-3">
            Kairos Performance
          </p>
          <p className="text-[#f0f0eb] text-lg font-medium max-w-sm leading-snug">
            The moment is now. Let&apos;s build your edge.
          </p>
        </div>

        <TrackedLink
          href="/contact"
          ctaName="Book an Intro Call"
          ctaLocation="footer"
          className="group inline-flex items-center gap-2 bg-[#f0f0eb] text-[#0e0d0d] text-sm font-semibold px-6 py-3 rounded-sm shadow-[0_1px_3px_rgba(240,237,232,0.08)] hover:bg-white hover:-translate-y-0.5 hover:shadow-[0_4px_20px_rgba(240,237,232,0.15)] active:translate-y-0 active:shadow-[0_1px_3px_rgba(240,237,232,0.08)] transition-all duration-300 ease-out"
        >
          Book an Intro Call
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
            <ArrowIcon />
          </span>
        </TrackedLink>
      </div>

      <div className="relative border-t border-[#1f1f1f]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-icon.svg"
              alt="Kairos Performance"
              className="h-7 w-auto select-none"
            />
            <p className="text-xs text-[#999]">
              &copy; {new Date().getFullYear()} Kairos Performance. All rights reserved.
            </p>
          </div>
          <nav className="flex items-center gap-6">
            <Link href="/pricing" className="text-xs text-[#999] hover:text-[#999] transition-colors">
              Pricing
            </Link>
            <Link href="/operator-insights" className="text-xs text-[#999] hover:text-[#999] transition-colors">
              Operator Insights
            </Link>
            <Link href="/investors" className="text-xs text-[#999] hover:text-[#999] transition-colors">
              For Investors
            </Link>
            <Link href="/contact" className="text-xs text-[#999] hover:text-[#999] transition-colors">
              Contact
            </Link>
            <Link href="/legal/dpa" className="text-xs text-[#999] hover:text-[#999] transition-colors">
              Data Processing Agreement
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
