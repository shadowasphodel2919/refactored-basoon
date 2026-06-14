import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { getAllProjects } from '@/lib/projects';
import FadeUp from '@/components/ui/FadeUp';

export const metadata: Metadata = {
  title: 'Portfolio',
  description:
    'Browse the full portfolio of Namrata Thakur — UI/UX and Landing Page design projects spanning beauty, F&B, sports, healthcare, fashion, and lifestyle brands.',
  openGraph: {
    title: 'Portfolio — Namrata Thakur',
    description:
      'A curated collection of UI/UX and Landing Page design projects by Namrata Thakur.',
  },
};

export default function PortfolioPage() {
  const projects = getAllProjects();

  return (
    <div className="pt-28 md:pt-36">
      <div className="container-narrow">
        {/* Header */}
        <div className="mb-16 md:mb-24 max-w-3xl">
          <FadeUp>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-4">
              Portfolio
            </p>
          </FadeUp>
          <FadeUp delay={0.1}>
            <h1 className="font-display text-[40px] md:text-[60px] lg:text-[72px] font-semibold tracking-tight text-[#111111] leading-[1.05]">
              Selected Work
            </h1>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="mt-6 text-[16px] md:text-[18px] text-[#666666] leading-relaxed max-w-xl">
              A curated collection of digital experiences across brands, industries, and creative
              challenges.
            </p>
          </FadeUp>
        </div>

        {/* Project Grid — Magazine style */}
        <div className="space-y-8 md:space-y-16">
          {/* Row 1: Large + Small */}
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            {projects[0] && (
              <div className="md:col-span-8">
                <PortfolioItem project={projects[0]} aspectClass="aspect-[16/10]" index={0} />
              </div>
            )}
            {projects[1] && (
              <div className="md:col-span-4">
                <PortfolioItem project={projects[1]} aspectClass="aspect-[4/5] md:h-full" index={1} />
              </div>
            )}
          </div>

          {/* Row 2: Equal three */}
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {projects[2] && (
              <PortfolioItem project={projects[2]} aspectClass="aspect-[4/3]" index={2} />
            )}
            {projects[3] && (
              <PortfolioItem project={projects[3]} aspectClass="aspect-[4/3]" index={3} />
            )}
            {projects[4] && (
              <PortfolioItem project={projects[4]} aspectClass="aspect-[4/3]" index={4} />
            )}
          </div>

          {/* Row 3: Full width */}
          {projects[5] && (
            <PortfolioItem project={projects[5]} aspectClass="aspect-[21/8]" index={5} fullWidth />
          )}
        </div>

        {/* Footer CTA */}
        <FadeUp>
          <div className="py-16 md:py-24 text-center border-t border-[#E8E4DF] mt-16">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-4">
              Open to new projects
            </p>
            <h2 className="font-display text-[32px] md:text-[48px] font-semibold tracking-tight text-[#111111] mb-8">
              Let&apos;s create something exceptional.
            </h2>
            <Link
              href="/contact"
              id="portfolio-contact-cta"
              className="inline-flex items-center gap-2 text-[14px] font-medium tracking-wide px-7 py-3.5 bg-[#111111] text-white rounded-full hover:bg-[#333333] transition-colors duration-300 group"
            >
              Get In Touch
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </FadeUp>
      </div>
    </div>
  );
}

// Internal component for portfolio grid item
function PortfolioItem({
  project,
  aspectClass,
  index,
  fullWidth = false,
}: {
  project: ReturnType<typeof getAllProjects>[0];
  aspectClass: string;
  index: number;
  fullWidth?: boolean;
}) {
  return (
    <FadeUp delay={index * 0.08} className={fullWidth ? 'w-full' : ''}>
      <Link
        href={`/portfolio/${project.slug}`}
        className="group block relative overflow-hidden bg-[#F0EDE8]"
        aria-label={`View ${project.title} project`}
      >
        <div className={`relative ${aspectClass} overflow-hidden`}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Project info on hover */}
          <div className="absolute bottom-0 left-0 right-0 p-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-white/80 mb-2">
              {project.category}
            </p>
            <h3 className="font-display text-[24px] md:text-[32px] font-semibold text-white tracking-tight">
              {project.title}
            </h3>
          </div>

          {/* Always-visible number */}
          <div className="absolute top-6 left-6">
            <span className="text-[13px] font-medium text-white/60 tracking-[0.2em]">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </div>
      </Link>
    </FadeUp>
  );
}
