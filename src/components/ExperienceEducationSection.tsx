import { EDUCATIONS, EXPERIENCES } from '../data/portfolioData';

export function ExperienceEducationSection() {
  return (
    <section id="pengalaman" className="py-16 lg:py-20 border-b border-zinc-200 print:hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="mb-10">
          <p className="text-xs font-medium text-zinc-500 mb-2">
            Riwayat Pendidikan, Pengalaman PKL, Akademik &amp; Organisasi
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
            style={{ textWrap: 'balance' }}
          >
            Pendidikan &amp; Pengalaman
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Pendidikan (UKSW + SMK Angkasa) */}
          <div className="lg:col-span-5 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-zinc-500 pb-4 border-b border-zinc-200">
                <span>Pendidikan Formal</span>
                <span className="font-mono tabular-nums">2020 – sekarang</span>
              </div>

              <div className="divide-y divide-zinc-200">
                {EDUCATIONS.map((edu) => (
                  <div key={edu.institution} className="py-6 first:pt-5 last:pb-2">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-xl font-bold text-zinc-950">
                        {edu.institution}
                      </h3>
                      <span className="font-mono text-xs text-zinc-500 whitespace-nowrap tabular-nums">
                        {edu.period}
                      </span>
                    </div>

                    <p className="text-sm font-medium text-zinc-700 mt-1">{edu.degree}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">{edu.city}</p>

                    {edu.gpa && (
                      <div className="mt-4 pt-3 border-t border-zinc-100 flex items-baseline justify-between">
                        <span className="text-xs font-medium text-zinc-600">
                          Indeks Prestasi Kumulatif
                        </span>
                        <span className="font-display text-lg font-bold text-[#2563EB] tabular-nums">
                          {edu.gpa}
                        </span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Pengalaman PKL, Akademik & Organisasi */}
          <div className="lg:col-span-7 bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 text-xs text-zinc-500 pb-4 border-b border-zinc-200">
                <span>Pengalaman PKL, Akademik &amp; Organisasi</span>
                <span>3 Peran Aktif</span>
              </div>

              <div className="divide-y divide-zinc-200">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.role} className="py-6 first:pt-5 last:pb-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500 mb-1.5">
                      <span className="font-semibold text-[#2563EB]">
                        Pengalaman {exp.type}
                      </span>
                      {exp.period && (
                        <span className="font-mono tabular-nums text-zinc-600">{exp.period}</span>
                      )}
                    </div>

                    <h3 className="font-display text-xl font-bold text-zinc-950">
                      {exp.role}
                    </h3>
                    <p className="text-sm text-zinc-600 mt-0.5">
                      {exp.organization}, {exp.location}
                      {exp.techStack ? ` · ${exp.techStack.join(', ')}` : ''}
                    </p>

                    <ul className="space-y-2 text-sm text-zinc-700 mt-3.5">
                      {exp.details.map((detail) => (
                        <li key={detail} className="flex items-start gap-2.5 leading-relaxed">
                          <span aria-hidden="true" className="text-zinc-400 font-mono text-xs mt-1">
                            —
                          </span>
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
