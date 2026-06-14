import Link from 'next/link';
import FadeUp from '@/components/ui/FadeUp';

export default function ContactCTA() {
  return (
    <section
      className="py-24 md:py-32 border-t border-[#E8E4DF]"
      aria-labelledby="contact-cta-heading"
    >
      <div className="container-narrow">
        <div className="max-w-4xl">
          <FadeUp>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-6">
              Let&apos;s Work Together
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h2
              id="contact-cta-heading"
              className="font-display text-[40px] sm:text-[56px] md:text-[72px] lg:text-[84px] font-semibold tracking-tight text-[#111111] leading-[1.05] mb-10"
            >
              Have a project in mind?
            </h2>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="text-[16px] md:text-[18px] text-[#666666] leading-relaxed max-w-xl mb-10">
              Let&apos;s create something meaningful together. I&apos;m open to new projects, collaborations, and conversations.
            </p>
          </FadeUp>
          <FadeUp delay={0.3}>
            <Link
              href="/contact"
              id="cta-contact-button"
              className="inline-flex items-center gap-3 text-[15px] font-medium tracking-wide px-10 py-5 bg-[#111111] text-white rounded-full hover:bg-[#333333] transition-colors duration-300 group"
            >
              Start a Conversation
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
