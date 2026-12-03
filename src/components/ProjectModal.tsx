import { useEffect } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-2">
              <span className="font-medium text-zinc-800">{project.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{project.role}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono">{project.techStack.join(' / ')}</span>
            </div>
            <h3 id="modal-project-title" className="font-display text-2xl sm:text-3xl font-bold text-zinc-950">
              {project.title} — {project.subtitle}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail proyek"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="py-6 space-y-8">
          <div>
            <h4 className="text-xs font-semibold text-zinc-500 mb-2">
              01. Konteks Masalah Bisnis
            </h4>
            <p className="text-[15px] text-zinc-700 leading-relaxed">
              {project.businessAnalystPerspective.problemStatement}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-zinc-200">
            <div>
              <h4 className="text-xs font-semibold text-zinc-500 mb-3">
                02. Tujuan Sistem
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-700">
                {project.businessAnalystPerspective.systemObjectives.map((obj) => (
                  <li key={obj} className="flex items-start gap-2 leading-relaxed">
                    <span aria-hidden="true" className="text-[#2563EB] font-mono text-xs mt-1">
                      →
                    </span>
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold text-zinc-500 mb-3">
                03. Alur Arsitektur Teknis
              </h4>
              <ul className="space-y-2.5 text-sm text-zinc-700">
                {project.businessAnalystPerspective.architectureFlow.map((step) => (
                  <li key={step} className="flex items-start gap-2 leading-relaxed">
                    <span aria-hidden="true" className="text-zinc-400 font-mono text-xs mt-1">
                      —
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {project.businessAnalystPerspective.roleMatrix && (
            <div className="pt-4 border-t border-zinc-200">
              <h4 className="text-xs font-semibold text-zinc-500 mb-3">
                04. Matriks Hak Akses Pengguna (RBAC)
              </h4>
              <div className="overflow-x-auto border border-zinc-200 rounded-xl">
                <table className="w-full text-left text-sm">
                  <thead className="bg-zinc-50 border-b border-zinc-200 text-xs text-zinc-600">
                    <tr>
                      <th className="py-3 px-4 font-semibold">Peran</th>
                      <th className="py-3 px-4 font-semibold">Tanggung Jawab Sistem</th>
                      <th className="py-3 px-4 font-semibold">Cakupan Akses</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 text-zinc-700">
                    {project.businessAnalystPerspective.roleMatrix.map((row) => (
                      <tr key={row.role}>
                        <td className="py-3 px-4 font-semibold text-zinc-950 whitespace-nowrap">
                          {row.role}
                        </td>
                        <td className="py-3 px-4 leading-relaxed">{row.responsibilities}</td>
                        <td className="py-3 px-4 font-mono text-xs text-zinc-600 whitespace-nowrap">
                          {row.accessScope}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        <div className="pt-4 border-t border-zinc-200 flex items-center justify-between gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap"
            >
              <span>Kunjungi Web</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-600" />
            </a>
          ) : (
            <span className="text-xs text-zinc-500">{project.period}</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#2563EB] rounded-lg transition-colors"
          >
            Tutup Rincian
          </button>
        </div>
      </div>
    </div>
  );
}
