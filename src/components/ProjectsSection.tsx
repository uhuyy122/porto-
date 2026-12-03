import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Minus, Plus } from 'lucide-react';
import { PROJECTS, ProjectItem } from '../data/portfolioData';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

type FilterCategory = 'semua' | 'sistem-bisnis' | 'edukasi';

const ROLE_VIEWS = {
  User: {
    actionLabel: 'Pilih Sepeda & Durasi Sewa',
    detail: 'Melihat ketersediaan unit sepeda dan membuat pengajuan sewa sesuai kebutuhan.',
  },
  Kasir: {
    actionLabel: 'Verifikasi Transaksi & Hitung Biaya',
    detail: 'Memproses pembayaran sewa dengan perhitungan tarif otomatis dan pencatatan harian.',
  },
  Owner: {
    actionLabel: 'Tinjau Rekap Laporan Otomatis',
    detail: 'Memantau total pendapatan sewa, ringkasan transaksi, dan laporan operasional.',
  },
} as const;

const APOTEK_STAGES = [
  {
    step: '01',
    title: 'Antarmuka Web (Laravel)',
    detail: 'Pengelolaan modul operasional apotek, navigasi alur pengguna, dan tampilan data.',
  },
  {
    step: '02',
    title: 'Logika Sistem (Python)',
    detail: 'Pemrosesan aturan kerja sistem dari tahap awal hingga akhir pengembangan PKL.',
  },
  {
    step: '03',
    title: 'Basis Data (MySQL)',
    detail: 'Penyimpanan terstruktur untuk data operasional apotek dengan relasi tabel yang rapi.',
  },
] as const;

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [filter, setFilter] = useState<FilterCategory>('semua');
  const [activeRole, setActiveRole] = useState<'User' | 'Kasir' | 'Owner'>('Kasir');
  const [rentalHours, setRentalHours] = useState<number>(3);
  const [numA, setNumA] = useState<number>(-2);
  const [numB, setNumB] = useState<number>(5);
  const [activeApotekStage, setActiveApotekStage] = useState<number>(0);

  const hourlyRate = 15000;
  const computedCost = rentalHours * hourlyRate;

  const filteredProjects =
    filter === 'semua' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  const sumResult = numA + numB;
  const lineRange = [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6];

  return (
    <section id="proyek" className="py-16 lg:py-20 border-b border-zinc-200 print:hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-zinc-500 mb-2">
              Karya Terpilih · Pengembangan Full Stack (3 Sistem)
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950"
              style={{ textWrap: 'balance' }}
            >
              Studi Kasus Proyek &amp; PKL
            </h2>
          </div>

          {/* Functional Segmented Filter */}
          <div
            role="group"
            aria-label="Filter kategori proyek"
            className="inline-flex items-center gap-1 p-1 bg-zinc-100 rounded-lg self-start md:self-auto"
          >
            <button
              type="button"
              onClick={() => setFilter('semua')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'semua'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Semua ({PROJECTS.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('sistem-bisnis')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'sistem-bisnis'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Sistem Bisnis
            </button>
            <button
              type="button"
              onClick={() => setFilter('edukasi')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                filter === 'edukasi'
                  ? 'bg-white text-zinc-950 shadow-xs'
                  : 'text-zinc-600 hover:text-zinc-950'
              }`}
            >
              Media Pembelajaran
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {filteredProjects.map((project) => {
            const isKravent = project.id === 'kravent-bike';
            const isGemati = project.id === 'gemati';
            const isApotek = project.id === 'sistem-apotek-pkl';

            let colSpanClass = 'lg:col-span-12';
            if (filter === 'semua') {
              if (isKravent) colSpanClass = 'lg:col-span-7';
              else if (isGemati) colSpanClass = 'lg:col-span-5';
              else colSpanClass = 'lg:col-span-12';
            } else if (filter === 'sistem-bisnis') {
              colSpanClass = isKravent ? 'lg:col-span-7' : 'lg:col-span-5';
            }

            return (
              <article
                key={project.id}
                className={`${colSpanClass} bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between`}
              >
                <div>
                  {/* Unboxed Metadata Line */}
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-3">
                    <span className="font-medium text-zinc-800">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.role}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono text-zinc-600">{project.techStack.join(' / ')}</span>
                  </div>

                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-2xl font-bold tracking-tight text-zinc-950">
                        {project.title}
                      </h3>
                      <p className="text-sm font-medium text-zinc-600 mt-0.5">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="text-[15px] text-zinc-600 leading-relaxed mb-6">{project.summary}</p>

                  {/* Interactive Architectural Preview Visual */}
                  {isKravent && (
                    <div className="bg-[#FAFAFA] border border-zinc-200 rounded-xl p-5 mb-6">
                      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-zinc-200">
                        <span className="text-xs font-semibold text-zinc-800">
                          Simulasi Interaktif: 3 Peran &amp; Tarif Otomatis
                        </span>
                        <div className="flex items-center gap-1 p-0.5 bg-zinc-200/70 rounded-md">
                          {(['User', 'Kasir', 'Owner'] as const).map((role) => (
                            <button
                              key={role}
                              type="button"
                              onClick={() => setActiveRole(role)}
                              className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap ${
                                activeRole === role
                                  ? 'bg-white text-zinc-950 shadow-xs'
                                  : 'text-zinc-600 hover:text-zinc-950'
                              }`}
                            >
                              {role}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-5 items-center">
                        <div>
                          <p className="text-xs font-mono text-[#2563EB] mb-1">
                            Peran Aktif: {activeRole}
                          </p>
                          <p className="text-sm font-semibold text-zinc-900">
                            {ROLE_VIEWS[activeRole].actionLabel}
                          </p>
                          <p className="text-xs text-zinc-600 leading-relaxed mt-1">
                            {ROLE_VIEWS[activeRole].detail}
                          </p>
                        </div>

                        <div className="bg-white border border-zinc-200 rounded-lg p-3.5">
                          <div className="flex items-center justify-between text-xs text-zinc-500 mb-2">
                            <span>Simulasi Durasi Sewa</span>
                            <span className="font-mono font-medium text-zinc-900 tabular-nums">
                              {rentalHours} jam
                            </span>
                          </div>
                          <input
                            type="range"
                            min={1}
                            max={8}
                            value={rentalHours}
                            onChange={(e) => setRentalHours(Number(e.target.value))}
                            aria-label="Durasi sewa sepeda dalam jam"
                            className="w-full accent-[#2563EB] cursor-pointer"
                          />
                          <div className="mt-3 pt-2.5 border-t border-zinc-200 flex items-baseline justify-between">
                            <span className="text-xs text-zinc-500">Total Biaya Otomatis</span>
                            <span className="font-mono text-sm font-semibold text-zinc-950 tabular-nums">
                              Rp {computedCost.toLocaleString('id-ID')}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {isGemati && (
                    <div className="bg-[#FAFAFA] border border-zinc-200 rounded-xl p-5 mb-6">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-zinc-200">
                        <span className="text-xs font-semibold text-zinc-800">
                          Pratinjau Modul: Operasi Bilangan Bulat
                        </span>
                        <span className="font-mono text-xs text-[#2563EB] tabular-nums">
                          {numA} + ({numB >= 0 ? `+${numB}` : numB}) = {sumResult}
                        </span>
                      </div>

                      <div className="pt-4 space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          <div className="bg-white border border-zinc-200 rounded-lg p-2.5 flex items-center justify-between">
                            <span className="text-xs text-zinc-500">Nilai Awal</span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setNumA((v) => Math.max(-4, v - 1))}
                                aria-label="Kurangi nilai awal"
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-zinc-200 hover:bg-zinc-100 text-zinc-700"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono text-xs font-semibold w-6 text-center tabular-nums">
                                {numA}
                              </span>
                              <button
                                type="button"
                                onClick={() => setNumA((v) => Math.min(4, v + 1))}
                                aria-label="Tambah nilai awal"
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-zinc-200 hover:bg-zinc-100 text-zinc-700"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>

                          <div className="bg-white border border-zinc-200 rounded-lg p-2.5 flex items-center justify-between">
                            <span className="text-xs text-zinc-500">Operasi</span>
                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => setNumB((v) => Math.max(-3, v - 1))}
                                aria-label="Kurangi bilangan operasi"
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-zinc-200 hover:bg-zinc-100 text-zinc-700"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-mono text-xs font-semibold w-6 text-center tabular-nums">
                                {numB >= 0 ? `+${numB}` : numB}
                              </span>
                              <button
                                type="button"
                                onClick={() => setNumB((v) => Math.min(5, v + 1))}
                                aria-label="Tambah bilangan operasi"
                                className="w-6 h-6 inline-flex items-center justify-center rounded border border-zinc-200 hover:bg-zinc-100 text-zinc-700"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <div className="pt-1">
                          <div className="grid grid-cols-13 gap-0.5 text-center">
                            {lineRange.map((tick) => {
                              const isResult = tick === sumResult;
                              const isStart = tick === numA;
                              return (
                                <div key={tick} className="flex flex-col items-center">
                                  <div
                                    className={`w-full h-1.5 rounded-full mb-1.5 ${
                                      isResult
                                        ? 'bg-[#2563EB]'
                                        : isStart
                                          ? 'bg-zinc-900'
                                          : 'bg-zinc-200'
                                    }`}
                                  />
                                  <span
                                    className={`font-mono text-[10px] tabular-nums ${
                                      isResult
                                        ? 'font-bold text-[#2563EB]'
                                        : isStart
                                          ? 'font-semibold text-zinc-900'
                                          : 'text-zinc-400'
                                    }`}
                                  >
                                    {tick}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {isApotek && (
                    <div className="bg-[#FAFAFA] border border-zinc-200 rounded-xl p-5 mb-6">
                      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-200">
                        <span className="text-xs font-semibold text-zinc-800">
                          Arsitektur Sistem Apotek · Lawang Berkah Kreasi, Bandung
                        </span>
                        <span className="font-mono text-xs text-zinc-500">
                          {project.period}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
                        {APOTEK_STAGES.map((stage, idx) => {
                          const isActive = activeApotekStage === idx;
                          return (
                            <button
                              key={stage.step}
                              type="button"
                              onClick={() => setActiveApotekStage(idx)}
                              className={`text-left p-3.5 rounded-lg border transition-colors ${
                                isActive
                                  ? 'bg-white border-[#2563EB]'
                                  : 'bg-white border-zinc-200 hover:border-zinc-400'
                              }`}
                            >
                              <span
                                className={`font-mono text-xs font-semibold ${
                                  isActive ? 'text-[#2563EB]' : 'text-zinc-400'
                                }`}
                              >
                                {stage.step}.
                              </span>
                              <p className="text-sm font-semibold text-zinc-950 mt-1">
                                {stage.title}
                              </p>
                              <p className="text-xs text-zinc-600 leading-relaxed mt-1">
                                {stage.detail}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  <ul className="space-y-2.5 text-sm text-zinc-600 mb-6">
                    {project.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 leading-relaxed">
                        <span aria-hidden="true" className="text-zinc-400 font-mono text-xs mt-1">
                          —
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                    >
                      <span>Kunjungi Web</span>
                      <ExternalLink className="w-3.5 h-3.5 text-zinc-600" />
                    </a>
                  ) : (
                    <span className="text-xs text-zinc-500">
                      Proyek PKL · Lawang Berkah Kreasi, Bandung
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-zinc-950 hover:bg-[#2563EB] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <span>Bedah Analisis Sistem</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
