import type { Metadata } from 'next';
import FadeUp from '@/components/ui/FadeUp';
import ContactForm from '@/components/sections/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    "Start a project with Namrata Thakur — UI/UX and Landing Page Designer. Let's create something exceptional together.",
  openGraph: {
    title: "Contact — Namrata Thakur",
    description: "Start a project with Namrata Thakur. Let's create something exceptional together.",
  },
};

export default function ContactPage() {
  return (
    <div className="pt-28 md:pt-36 pb-24 md:pb-32">
      <div className="container-narrow">
        {/* Header */}
        <div className="mb-16 md:mb-24 max-w-4xl">
          <FadeUp>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-4">
              Contact
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display text-[42px] md:text-[64px] lg:text-[80px] font-semibold tracking-tight text-[#111111] leading-[1.0]">
              Let&apos;s Build Something Exceptional
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-6 text-[16px] md:text-[18px] text-[#666666] leading-relaxed max-w-lg">
              Have a project in mind or just want to explore possibilities? I&apos;d love to hear from you.
            </p>
          </FadeUp>
        </div>

        {/* Main content grid */}
        <div className="grid md:grid-cols-12 gap-16 md:gap-20 items-start">
          {/* Form */}
          <div className="md:col-span-7">
            <FadeUp delay={0.15}>
              <ContactForm />
            </FadeUp>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 md:col-start-9">
            <FadeUp delay={0.2}>
              <div className="space-y-10">
                {/* Email */}
                <div>
                  <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-3">
                    Email
                  </p>
                  <a
                    href="mailto:hello@namratathakur.design"
                    className="text-[16px] text-[#111111] hover:text-[#666666] transition-colors duration-300"
                    aria-label="Send email to Namrata Thakur"
                  >
                    hello@namratathakur.design
                  </a>
                </div>

                {/* Dribbble */}
                <div>
                  <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-3">
                    Dribbble
                  </p>
                  <a
                    href="https://dribbble.com/namratathakur"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[16px] text-[#111111] hover:text-[#666666] transition-colors duration-300 flex items-center gap-2 group"
                    aria-label="View Dribbble profile (opens in new tab)"
                  >
                    @namratathakur
                    <span className="text-[#CCBFB5] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
                  </a>
                </div>

                {/* Availability */}
                <div className="p-6 bg-white border border-[#E8E4DF]">
                  <div className="flex items-center gap-2.5 mb-3">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    <p className="text-[12px] font-medium tracking-wide text-[#111111]">
                      Available for projects
                    </p>
                  </div>
                  <p className="text-[13px] text-[#666666] leading-relaxed">
                    Currently accepting new freelance projects. Response time is typically within 1–2 business days.
                  </p>
                </div>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </div>
  );
}
