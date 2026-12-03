import { useState } from 'react';
import { SKILLS, SkillItem } from '../data/portfolioData';

type SkillGroupFilter = 'semua' | SkillItem['group'];

export function SkillsSection() {
  const [groupFilter, setGroupFilter] = useState<SkillGroupFilter>('semua');

  const filteredSkills =
    groupFilter === 'semua' ? SKILLS : SKILLS.filter((skill) => skill.group === groupFilter);

  return (
    <section id="keahlian" className="py-16 lg:py-20 border-b border-zinc-200 print:hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Keahlian Teknis &amp; Penerapannya dalam Analisis Bisnis
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              Matriks Keahlian (Hard Skills)
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter kelompok keahlian"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-zinc-100 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setGroupFilter('semua')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                groupFilter === 'semua'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Semua ({SKILLS.length})
            </button>
            <button
              type="button"
              onClick={() => setGroupFilter('database')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                groupFilter === 'database'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Basis Data
            </button>
            <button
              type="button"
              onClick={() => setGroupFilter('bahasa')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                groupFilter === 'bahasa'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Bahasa &amp; Logika
            </button>
            <button
              type="button"
              onClick={() => setGroupFilter('web')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                groupFilter === 'web'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Web &amp; Framework
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs text-zinc-500 mb-2">{skill.groupLabel}</p>
                <h3 className="font-display text-xl font-bold text-zinc-950">{skill.name}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed mt-3">{skill.baApplication}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500">
                <span>Penerapan</span>
                <span className="font-medium text-zinc-800">{skill.projectEvidence}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
