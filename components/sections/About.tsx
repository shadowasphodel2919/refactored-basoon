import FadeUp from '@/components/ui/FadeUp';

export default function About() {
  return (
    <section
      className="py-24 md:py-32 border-t border-[#E8E4DF]"
      aria-labelledby="about-heading"
    >
      <div className="container-narrow">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16 items-start">
          {/* Label */}
          <FadeUp className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] md:pt-2">
              About
            </p>
          </FadeUp>

          {/* Content */}
          <div className="md:col-span-9">
            <FadeUp delay={0.1}>
              <h2
                id="about-heading"
                className="font-display text-[32px] md:text-[48px] lg:text-[56px] font-semibold tracking-tight text-[#111111] leading-[1.1] mb-10"
              >
                Turning ideas into intuitive, beautifully crafted digital experiences.
              </h2>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="text-[16px] md:text-[18px] text-[#555555] leading-[1.75] max-w-2xl">
                I&apos;m a UI/UX and landing page designer passionate about creating digital
                experiences that feel intuitive, visually engaging, and purpose-driven. I enjoy
                transforming ideas into thoughtful interfaces that balance aesthetics with
                usability — where every detail is considered and nothing is accidental.
              </p>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
