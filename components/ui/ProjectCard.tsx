import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Project } from '@/lib/types';

interface ProjectCardProps {
  project: Project;
  index?: number;
  variant?: 'default' | 'large';
}

export default function ProjectCard({ project, index = 0, variant = 'default' }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
      className="group"
    >
      <Link
        href={`/portfolio/${project.slug}`}
        className="block"
        aria-label={`View ${project.title} case study`}
      >
        {/* Image */}
        <div className={`relative overflow-hidden bg-[#F0EDE8] ${variant === 'large' ? 'aspect-[4/3]' : 'aspect-[4/3]'}`}>
          <Image
            src={project.image}
            alt={project.imageAlt}
            fill
            className="object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
          {/* View project pill */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
            <span className="text-[12px] font-medium tracking-widest uppercase bg-white text-[#111111] px-5 py-2.5 rounded-full whitespace-nowrap">
              View Project
            </span>
          </div>
        </div>

        {/* Meta */}
        <div className="pt-5">
          <p className="text-[11px] font-medium tracking-widest uppercase text-[#999999] mb-2">
            {project.category}
          </p>
          <h3 className="font-display text-[22px] md:text-[26px] font-semibold tracking-tight text-[#111111] group-hover:opacity-70 transition-opacity duration-300">
            {project.title}
          </h3>
          <p className="mt-2 text-[14px] text-[#666666] leading-relaxed line-clamp-2">
            {project.shortDescription}
          </p>
        </div>
      </Link>
    </motion.article>
  );
}
