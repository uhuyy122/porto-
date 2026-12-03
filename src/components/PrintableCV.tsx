import { EDUCATIONS, EXPERIENCES, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData';

export function PrintableCV() {
  const pklExperience = EXPERIENCES.find((exp) => exp.type === 'PKL');
  const orgAndAcademic = EXPERIENCES.filter((exp) => exp.type !== 'PKL');
  const webProjects = PROJECTS.filter((p) => p.id !== 'sistem-apotek-pkl');

  return (
    <article className="hidden print:block bg-white text-zinc-950 max-w-none text-[10.5pt] leading-[1.42]">
      <header className="border-b-2 border-zinc-900 pb-2.5 mb-3.5">
        <h1 className="font-display text-2xl font-bold tracking-tight uppercase">
          {PROFILE.fullName}
        </h1>
        <p className="text-sm text-zinc-700 mt-0.5">
          {PROFILE.location} | {PROFILE.phone} | {PROFILE.email}
        </p>
      </header>

      <section className="mb-3.5">
        <h2 className="text-xs font-bold tracking-wider uppercase border-b border-zinc-300 pb-1 mb-1.5">
          Ringkasan Profesional
        </h2>
        <p className="text-sm text-zinc-800">{PROFILE.summary}</p>
      </section>

      <section className="mb-3.5">
        <h2 className="text-xs font-bold tracking-wider uppercase border-b border-zinc-300 pb-1 mb-1.5">
          Proyek
        </h2>
        <div className="space-y-2.5">
          {webProjects.map((project) => (
            <div key={project.id}>
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-bold text-zinc-950">
                  {project.role} | {project.title} ({project.subtitle})
                </h3>
                <span className="text-xs font-mono text-zinc-600">{project.techStack.join(', ')}</span>
              </div>
              <ul className="list-disc pl-5 mt-1 space-y-0.5 text-sm text-zinc-800">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {pklExperience && (
        <section className="mb-3.5">
          <h2 className="text-xs font-bold tracking-wider uppercase border-b border-zinc-300 pb-1 mb-1.5">
            Pengalaman PKL ({pklExperience.period})
          </h2>
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="text-sm font-bold text-zinc-950">
                {pklExperience.role} (PKL di {pklExperience.organization}, {pklExperience.location})
              </h3>
              {pklExperience.techStack && (
                <span className="text-xs font-mono text-zinc-600">
                  {pklExperience.techStack.join(', ')}
                </span>
              )}
            </div>
            <ul className="list-disc pl-5 mt-1 space-y-0.5 text-sm text-zinc-800">
              {pklExperience.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mb-3.5">
        <h2 className="text-xs font-bold tracking-wider uppercase border-b border-zinc-300 pb-1 mb-1.5">
          Pengalaman Organisasi &amp; Akademik
        </h2>
        <div className="space-y-2">
          {orgAndAcademic.map((exp) => (
            <div key={exp.role}>
              <h3 className="text-sm font-bold text-zinc-950">
                {exp.role} – {exp.organization}
              </h3>
              <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-sm text-zinc-800">
                {exp.details.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-3.5">
        <h2 className="text-xs font-bold tracking-wider uppercase border-b border-zinc-300 pb-1 mb-1.5">
          Pendidikan
        </h2>
        <div className="space-y-1.5">
          {EDUCATIONS.map((edu) => (
            <div key={edu.institution} className="flex items-baseline justify-between">
              <div>
                <p className="text-sm font-bold text-zinc-950">
                  {edu.institution} – {edu.city}
                </p>
                <p className="text-sm text-zinc-800">
                  {edu.degree}
                  {edu.gpa ? ` | IPK: ${edu.gpa}` : ''}
                </p>
              </div>
              <span className="text-sm text-zinc-700">{edu.period}</span>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-xs font-bold tracking-wider uppercase border-b border-zinc-300 pb-1 mb-1.5">
          Keahlian (Skills)
        </h2>
        <p className="text-sm text-zinc-800">
          <span className="font-semibold">Hard Skills:</span> {SKILLS.map((s) => s.name).join(', ')}
        </p>
      </section>
    </article>
  );
}
