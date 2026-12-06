import React, { useEffect } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onStartSimilar: (projectTitle: string) => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  onClose,
  onStartSimilar,
}) => {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/75 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-white text-zinc-950 rounded-2xl border border-zinc-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-white/95 backdrop-blur border-b border-zinc-200">
          <div className="flex items-center gap-2 text-xs text-zinc-500 font-mono tabular-nums">
            <span>{project.index}</span>
            <span aria-hidden="true">/</span>
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors focus-visible:outline-2 focus-visible:outline-blue-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div className="h-64 sm:h-80 rounded-xl overflow-hidden border border-zinc-200">
            <ProjectArtwork variant={project.visualVariant} title={project.title} featured />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-8 space-y-5">
              <h2
                id="project-modal-title"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 text-balance"
              >
                {project.title}
              </h2>
              <p className="text-base text-zinc-600 leading-relaxed">{project.summary}</p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-zinc-200">
                <div>
                  <h3 className="text-xs font-semibold text-zinc-900 mb-1.5">The Challenge</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.challenge}</p>
                </div>
                <div>
                  <h3 className="text-xs font-semibold text-zinc-900 mb-1.5">The Solution</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{project.solution}</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 space-y-5 border-t md:border-t-0 md:border-l border-zinc-200 pt-5 md:pt-0 md:pl-6">
              <div>
                <div className="text-xs text-zinc-500">Client</div>
                <div className="text-sm font-medium text-zinc-950 mt-0.5">{project.client}</div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Measured Outcome</div>
                <div className="text-sm font-semibold text-emerald-700 mt-0.5 tabular-nums">
                  {project.outcome}
                </div>
              </div>
              <div>
                <div className="text-xs text-zinc-500">Deliverables</div>
                <div className="text-sm text-zinc-800 mt-1 space-y-1">
                  {project.deliverables.map((item) => (
                    <div key={item} className="text-sm text-zinc-700">
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  onStartSimilar(project.title);
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-orange-600"
              >
                <span>Inquire About Similar Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
