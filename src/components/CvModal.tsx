import { useEffect, useState } from 'react';
import { Check, FileDown, X } from 'lucide-react';
import {
  CV_DOWNLOAD_FILENAME,
  CV_PDF_URL,
  EDUCATIONS,
  EXPERIENCES,
  PROFILE,
  PROJECTS,
  SKILLS,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const webProjects = PROJECTS.filter((p) => p.id !== 'sistem-apotek-pkl');
  const pklExperience = EXPERIENCES.find((exp) => exp.type === 'PKL');
  const orgAndAcademic = EXPERIENCES.filter((exp) => exp.type !== 'PKL');
  // Chronological order matching the uploaded CV PDF (SMK first, then UKSW)
  const chronologicalEducations = [...EDUCATIONS].reverse();

  const handleDownloadClick = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-cv-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/65 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col bg-white border border-zinc-200 rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="px-6 py-4 bg-zinc-50 border-b border-zinc-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div>
            <p className="text-xs text-zinc-500">Dokumen CV Resmi</p>
            <h3 id="modal-cv-title" className="font-display text-base font-bold text-zinc-950">
              CV — {PROFILE.fullName}
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={CV_PDF_URL}
              download={CV_DOWNLOAD_FILENAME}
              onClick={handleDownloadClick}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
            >
              {downloaded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>CV Terunduh</span>
                </>
              ) : (
                <>
                  <FileDown className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </>
              )}
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup pratinjau CV"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Crisp A4 Document View Matching Uploaded PDF */}
        <div className="overflow-y-auto bg-zinc-100 p-4 sm:p-8">
          <div className="max-w-[780px] mx-auto bg-white border border-zinc-200 shadow-xs rounded-lg p-6 sm:p-12 text-zinc-900">
            <header className="text-center pb-5 mb-5">
              <h4 className="text-xl sm:text-2xl font-bold tracking-wide text-zinc-950 uppercase">
                {PROFILE.fullName}
              </h4>
              <p className="text-xs sm:text-sm text-zinc-700 mt-1.5">
                {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
              </p>
            </header>

            <div className="space-y-5 text-[13.5px] leading-[1.55] text-zinc-800">
              <section>
                <h5 className="text-xs font-bold tracking-wider uppercase text-zinc-950 border-b border-zinc-900 pb-1 mb-2">
                  Ringkasan Profesional
                </h5>
                <p>{PROFILE.summary}</p>
              </section>

              <section>
                <h5 className="text-xs font-bold tracking-wider uppercase text-zinc-950 border-b border-zinc-900 pb-1 mb-2.5">
                  Proyek
                </h5>
                <div className="space-y-3">
                  {webProjects.map((project) => (
                    <div key={project.id}>
                      <p className="font-bold text-zinc-950">
                        {project.role} | {project.title} ({project.subtitle}){' '}
                        <span className="font-normal">– {project.techStack.join(', ')}</span>
                      </p>
                      <ul className="list-disc pl-5 mt-1 space-y-0.5">
                        {project.highlights.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {pklExperience && (
                <section>
                  <h5 className="text-xs font-bold tracking-wider uppercase text-zinc-950 border-b border-zinc-900 pb-1 mb-2.5">
                    Pengalaman PKL ({pklExperience.period})
                  </h5>
                  <div>
                    <p className="font-bold text-zinc-950">
                      {pklExperience.role} (PKL di {pklExperience.organization},{' '}
                      {pklExperience.location}){' '}
                      {pklExperience.techStack && (
                        <span className="font-normal">– {pklExperience.techStack.join(', ')}</span>
                      )}
                    </p>
                    <ul className="list-disc pl-5 mt-1 space-y-0.5">
                      {pklExperience.details.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </section>
              )}

              <section>
                <h5 className="text-xs font-bold tracking-wider uppercase text-zinc-950 border-b border-zinc-900 pb-1 mb-2.5">
                  Pengalaman Organisasi &amp; Akademik
                </h5>
                <div className="space-y-2.5">
                  {orgAndAcademic.map((exp) => (
                    <div key={exp.role}>
                      <p className="font-bold text-zinc-950">
                        {exp.role}{' '}
                        <span className="font-normal">– {exp.organization}</span>
                      </p>
                      {exp.type === 'Akademik' && (
                        <ul className="list-disc pl-5 mt-1 space-y-0.5">
                          {exp.details.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h5 className="text-xs font-bold tracking-wider uppercase text-zinc-950 border-b border-zinc-900 pb-1 mb-2.5">
                  Pendidikan
                </h5>
                <div className="space-y-2">
                  {chronologicalEducations.map((edu) => (
                    <div key={edu.institution}>
                      <p className="font-bold text-zinc-950">
                        {edu.institution} <span className="font-normal">– {edu.city}</span>
                      </p>
                      <p className="italic text-zinc-800">
                        {edu.degree}
                        {edu.gpa ? ` | IPK: ${edu.gpa}` : ''} | {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h5 className="text-xs font-bold tracking-wider uppercase text-zinc-950 border-b border-zinc-900 pb-1 mb-2">
                  Keahlian (Skills)
                </h5>
                <ul className="list-disc pl-5">
                  <li>
                    <span className="font-bold text-zinc-950">Hard Skills:</span>{' '}
                    {SKILLS.map((s) => s.name).join(', ')}
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
