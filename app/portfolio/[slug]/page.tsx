import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getAllProjects, getProjectBySlug, getAdjacentProjects } from '@/lib/projects';
import FadeUp from '@/components/ui/FadeUp';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found' };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Namrata Thakur`,
      description: project.shortDescription,
      images: [{ url: project.image, alt: project.imageAlt }],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <article className="pt-24 md:pt-32">
      {/* ── HERO ─────────────────────────────────── */}
      <div className="container-narrow mb-12 md:mb-16">
        <FadeUp>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-[12px] font-medium tracking-wide text-[#999999] hover:text-[#111111] transition-colors duration-300 mb-10 md:mb-14 group"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">←</span>
            All Projects
          </Link>
        </FadeUp>

        <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-end">
          <div className="md:col-span-7">
            <FadeUp>
              <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-4">
                {project.category} · {project.year}
              </p>
            </FadeUp>
            <FadeUp delay={0.1}>
              <h1 className="font-display text-[40px] md:text-[64px] lg:text-[80px] font-semibold tracking-tight text-[#111111] leading-[1.0]">
                {project.title}
              </h1>
            </FadeUp>
          </div>
          <div className="md:col-span-5">
            <FadeUp delay={0.2}>
              <p className="text-[16px] md:text-[18px] text-[#666666] leading-relaxed">
                {project.shortDescription}
              </p>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* ── HERO IMAGE ────────────────────────────── */}
      <FadeUp>
        <div className="w-full bg-[#F0EDE8]">
          <div className="relative w-full max-w-6xl mx-auto px-4 md:px-8 py-10 md:py-16">
            <Image
              src={project.coverImage ?? project.image}
              alt={project.coverImageAlt ?? project.imageAlt}
              width={1400}
              height={900}
              priority
              className="w-full h-auto object-contain rounded shadow-2xl shadow-black/15"
              sizes="(max-width: 768px) 95vw, 85vw"
            />
          </div>
        </div>
      </FadeUp>

      {/* ── PROJECT OVERVIEW ──────────────────────── */}
      <div className="container-narrow mt-20 md:mt-32">
        <div className="grid md:grid-cols-12 gap-8 md:gap-16">
          {/* Overview */}
          <div className="md:col-span-7">
            <FadeUp>
              <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-5">
                Project Overview
              </p>
              <p className="text-[17px] md:text-[19px] text-[#444444] leading-[1.8]">
                {project.description}
              </p>
            </FadeUp>
          </div>

          {/* Tags */}
          <div className="md:col-span-4 md:col-start-9">
            <FadeUp delay={0.1}>
              <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-5">
                Disciplines
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[12px] font-medium tracking-wide px-3.5 py-1.5 border border-[#E8E4DF] text-[#666666] rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeUp>
          </div>
        </div>

        {/* ── DESIGN GOALS ─────────────────────────── */}
        <div className="mt-20 md:mt-28 pt-16 md:pt-20 border-t border-[#E8E4DF]">
          <FadeUp>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-8">
              Design Goals
            </p>
          </FadeUp>
          <div className="grid md:grid-cols-2 gap-4">
            {project.designGoals.map((goal, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="flex items-start gap-4 p-6 bg-white border border-[#E8E4DF]">
                  <span className="font-display text-[13px] font-semibold text-[#CCBFB5] mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[15px] text-[#555555] leading-relaxed">{goal}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>

        {/* ── DESIGN HIGHLIGHTS ────────────────────── */}
        <div className="mt-20 md:mt-28 pt-16 md:pt-20 border-t border-[#E8E4DF]">
          <FadeUp>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999] mb-12">
              Design Highlights
            </p>
          </FadeUp>
          <div className="space-y-16 md:space-y-20">
            {project.designHighlights.map((highlight, i) => (
              <FadeUp key={i} delay={0.1}>
                <div className="grid md:grid-cols-12 gap-6 md:gap-12">
                  <div className="md:col-span-4">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-[11px] font-medium text-[#CCBFB5] tracking-wider">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <div className="h-px flex-1 bg-[#E8E4DF]" />
                    </div>
                    <h3 className="font-display text-[22px] md:text-[26px] font-semibold tracking-tight text-[#111111]">
                      {highlight.title}
                    </h3>
                  </div>
                  <div className="md:col-span-7 md:col-start-6">
                    <p className="text-[16px] text-[#666666] leading-[1.8] pt-2 md:pt-8">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* ── FULL DESIGN PRESENTATION ──────────────── */}
      <div className="mt-20 md:mt-32">
        <div className="container-narrow mb-8">
          <FadeUp>
            <p className="text-[11px] font-medium tracking-[0.25em] uppercase text-[#999999]">
              Full Design
            </p>
          </FadeUp>
        </div>
        <FadeUp>
          <div className="relative w-full bg-[#F5F3F0] py-12 md:py-20 px-4 md:px-16 lg:px-24">
            <div className="relative max-w-4xl mx-auto shadow-2xl shadow-black/10 overflow-hidden">
              <Image
                src={project.fullImage ?? project.image}
                alt={`Full design presentation of ${project.title}`}
                width={1200}
                height={800}
                className="w-full h-auto object-contain"
                sizes="(max-width: 768px) 95vw, 75vw"
              />
            </div>
          </div>
        </FadeUp>
      </div>

      {/* ── NEXT PROJECT NAVIGATION ───────────────── */}
      <div className="container-narrow mt-20 md:mt-32 pb-24 md:pb-32 pt-12 border-t border-[#E8E4DF]">
        <div className="flex items-center justify-between gap-8 flex-wrap">
          {prev ? (
            <FadeUp>
              <Link
                href={`/portfolio/${prev.slug}`}
                className="group flex items-center gap-4 hover:opacity-70 transition-opacity duration-300"
                aria-label={`Previous project: ${prev.title}`}
              >
                <span className="text-[24px] text-[#CCBFB5] transition-transform duration-300 group-hover:-translate-x-1">←</span>
                <div>
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#999999] mb-1">
                    Previous
                  </p>
                  <p className="font-display text-[18px] md:text-[22px] font-semibold tracking-tight text-[#111111]">
                    {prev.title}
                  </p>
                </div>
              </Link>
            </FadeUp>
          ) : (
            <div />
          )}

          {next ? (
            <FadeUp delay={0.1}>
              <Link
                href={`/portfolio/${next.slug}`}
                className="group flex items-center gap-4 text-right hover:opacity-70 transition-opacity duration-300"
                aria-label={`Next project: ${next.title}`}
              >
                <div>
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#999999] mb-1">
                    Next
                  </p>
                  <p className="font-display text-[18px] md:text-[22px] font-semibold tracking-tight text-[#111111]">
                    {next.title}
                  </p>
                </div>
                <span className="text-[24px] text-[#CCBFB5] transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
            </FadeUp>
          ) : (
            <div />
          )}
        </div>
      </div>
    </article>
  );
}
