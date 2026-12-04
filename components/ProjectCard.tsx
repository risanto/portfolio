'use client';

import { useState } from 'react';
import Image from 'next/image';
import type { Project } from '@/lib/data';
import ScreenCarousel from './ScreenCarousel';

export default function ProjectCard({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <article className="group rounded-lg border border-line bg-paper/70 p-5 sm:p-6 transition hover:-translate-y-0.5 hover:shadow-md hover:duration-300">
        {project.screens?.items.length ? (
          <div className="-mx-5 -mt-5 mb-4 overflow-hidden rounded-t-lg sm:-mx-6 sm:-mt-6">
            <ScreenCarousel {...project.screens} label={`${project.name} app screens`} />
          </div>
        ) : project.image ? (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="relative -mx-5 -mt-5 sm:-mt-6 mb-4 block aspect-video w-[calc(100%+2.5rem)] cursor-zoom-in overflow-hidden rounded-t-lg sm:-mx-6 sm:w-[calc(100%+3rem)]"
            style={{ backgroundColor: project.image.bg }}
            aria-label={`View ${project.image.alt} fullscreen`}
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-contain transition duration-300 group-hover:scale-105"
            />
          </button>
        ) : null}

        <div className="flex items-start justify-between gap-4">
          <h3 className="font-mono text-lg font-medium text-ink">{project.name}</h3>

          {project.metric ? (
            <span className="shrink-0 rounded bg-diff-add-bg px-2 py-0.5 font-mono text-xs text-diff-add">
              +{project.metric.value} {project.metric.label}
            </span>
          ) : null}
        </div>

        <p className="mt-2 text-ink/90">{project.summary}</p>
        <p className="mt-3 text-sm text-ink-soft">{project.detail}</p>

        {project.role && (
          <p className="mt-3 text-sm text-ink-soft">
            <span className="font-semibold">Role: </span> {project.role}
          </p>
        )}

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-line px-2 py-0.5 font-mono text-xs text-ink-soft"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.links?.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm text-diff-add underline decoration-diff-add/30 underline-offset-4 hover:decoration-diff-add"
            >
              {link.label} →
            </a>
          ))}
        </div>
      </article>

      {isOpen && project.image && !project.screens?.items.length && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setIsOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={project.image.alt}
        >
          <button
            type="button"
            className="absolute right-4 top-4 z-10 text-3xl text-white"
            onClick={() => setIsOpen(false)}
            aria-label="Close fullscreen image"
          >
            ×
          </button>

          <div
            className="relative aspect-video w-full max-w-6xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={project.image.src}
              alt={project.image.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
