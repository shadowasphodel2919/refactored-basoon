'use client';

import { motion } from 'framer-motion';
import FadeUp from '@/components/ui/FadeUp';

const steps = [
  {
    number: '01',
    title: 'Understand',
    description:
      'Every project begins with deep listening — learning about goals, target audience, brand identity, and what success looks like.',
  },
  {
    number: '02',
    title: 'Explore',
    description:
      'Research informs direction. I explore visual references, UX patterns, and creative opportunities before committing to a path.',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'With a clear foundation, I craft intuitive and aesthetically refined experiences — interfaces that feel inevitable, not arbitrary.',
  },
  {
    number: '04',
    title: 'Refine',
    description:
      'Great design lives in the details. I iterate, polish, and push until every element feels exactly right.',
  },
];

export default function Process() {
  return (
    <section
      className="py-24 md:py-32 border-t border-[#E8E4DF] bg-[#FAF8F5]"
      aria-labelledby="process-heading"
    >
      <div className="container-narrow">
        {/* Header */}
        <FadeUp>
          <div className="mb-16 md:mb-24">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-3">
              Design Philosophy
            </p>
            <h2
              id="process-heading"
              className="font-display text-[36px] md:text-[52px] font-semibold tracking-tight text-[#111111] leading-tight max-w-lg"
            >
              How I approach every project.
            </h2>
          </div>
        </FadeUp>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E8E4DF]">
          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="bg-[#FAF8F5] p-12 md:p-16 group hover:bg-[#FFFFFF] transition-colors duration-300"
            >
              <span className="font-display text-[48px] md:text-[56px] font-semibold text-[#E8E4DF] group-hover:text-[#DDDAD5] transition-colors duration-300 block mb-8 leading-none">
                {step.number}
              </span>
              <h3 className="font-display text-[20px] md:text-[22px] font-semibold tracking-tight text-[#111111] mb-4">
                {step.title}
              </h3>
              <p className="text-[14px] text-[#777777] leading-[1.7]">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
