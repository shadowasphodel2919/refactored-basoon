'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getAllProjects } from '@/lib/projects';
import FadeUp from '@/components/ui/FadeUp';

export default function SelectedWork() {
  const projects = getAllProjects();

  return (
    <section className="py-32 md:py-48" aria-labelledby="selected-work-heading">
      <div className="container-narrow">
        {/* Section Header */}
        <FadeUp>
          <div className="flex items-end justify-between mb-20 md:mb-32 flex-wrap gap-4">
            <div>
              <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-3">
                Selected Work
              </p>
              <h2
                id="selected-work-heading"
                className="font-display text-[36px] md:text-[52px] font-semibold tracking-tight text-[#111111] leading-tight"
              >
                Recent Projects
              </h2>
            </div>
            <Link
              href="/portfolio"
              id="selected-work-view-all"
              className="text-[13px] font-medium tracking-wide text-[#666666] hover:text-[#111111] transition-colors duration-300 flex items-center gap-2 group"
            >
              View all work
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </FadeUp>

        {/* Projects — Editorial alternating layout */}
        <div className="space-y-32 md:space-y-48">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                className={`grid md:grid-cols-12 gap-12 md:gap-20 items-center`}
              >
                {/* Image — alternates left/right */}
                <div
                  className={`md:col-span-7 ${
                    isEven ? 'md:order-1' : 'md:order-2'
                  }`}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group block relative overflow-hidden bg-[#F0EDE8]"
                    aria-label={`View ${project.title} project`}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.imageAlt}
                        fill
                        className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 70vw"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-500" />
                    </div>
                  </Link>
                </div>

                {/* Text */}
                <div
                  className={`md:col-span-5 ${
                    isEven ? 'md:order-2 md:pl-6' : 'md:order-1 md:pr-6'
                  }`}
                >
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? 20 : -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.7, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-6">
                      {String(index + 1).padStart(2, '0')} — {project.category}
                    </p>
                    <h3 className="font-display text-[32px] md:text-[42px] lg:text-[48px] font-semibold tracking-tight text-[#111111] leading-tight mb-6">
                      {project.title}
                    </h3>
                    <p className="text-[16px] md:text-[18px] text-[#666666] leading-relaxed mb-10 max-w-md">
                      {project.shortDescription}
                    </p>
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-2 text-[13px] font-medium tracking-wide text-[#111111] group hover:opacity-60 transition-opacity duration-300"
                      aria-label={`View ${project.title} case study`}
                    >
                      View Case Study
                      <span className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                    </Link>
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
