'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import AnimatedText from '@/components/ui/AnimatedText';

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center px-6 overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage: `linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">

        {/* Main Headline */}
        <AnimatedText
          text="Refined digital experiences."
          tag="h1"
          delay={0.2}
          staggerDelay={0.055}
          className="font-display text-[44px] sm:text-[56px] md:text-[72px] lg:text-[88px] xl:text-[96px] font-semibold tracking-tight text-[#111111] leading-[1.05] mb-8 md:mb-10"
        />

        {/* Sub copy */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1, ease: [0.4, 0, 0.2, 1] }}
          className="text-[17px] md:text-[20px] text-[#666666] max-w-xl mx-auto leading-relaxed mb-10 md:mb-12"
        >
          I&apos;m Namrata Thakur, a UI/UX and Landing Page Designer crafting user-focused
          interfaces for modern brands.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease: [0.4, 0, 0.2, 1] }}
          className="flex items-center justify-center gap-8 flex-wrap"
        >
          <Link
            href="/portfolio"
            id="hero-cta-work"
            className="text-[14px] font-medium tracking-wide px-10 py-4 bg-[#111111] text-white rounded-full hover:bg-[#333333] transition-colors duration-300"
          >
            View Work
          </Link>
          <Link
            href="/contact"
            id="hero-cta-contact"
            className="text-[14px] font-medium tracking-wide px-10 py-4 border border-[#CCBFB5] text-[#111111] rounded-full hover:border-[#111111] transition-colors duration-300"
          >
            Get In Touch
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-[10px] font-medium tracking-[0.2em] uppercase text-[#AAAAAA]">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-10 bg-gradient-to-b from-[#AAAAAA] to-transparent"
        />
      </motion.div>
    </section>
  );
}
