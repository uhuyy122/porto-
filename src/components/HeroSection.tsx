import { ArrowDownRight, Check, ExternalLink, Eye, FileDown } from 'lucide-react';
import { useState } from 'react';
import { CV_DOWNLOAD_FILENAME, CV_PDF_URL, KEY_METRICS, PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const [downloadedCv, setDownloadedCv] = useState(false);

  const handleDownloadClick = () => {
    setDownloadedCv(true);
    window.setTimeout(() => setDownloadedCv(false), 2400);
  };

  return (
    <section id="ringkasan" className="pt-10 pb-14 lg:pt-16 lg:pb-20 border-b border-zinc-200 print:hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Split-Screen Hero with stretch alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Typographic Hierarchy & CTAs */}
          <div className="lg:col-span-7 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-medium text-zinc-500 flex flex-wrap items-center gap-2 mb-4">
                <span>{PROFILE.location}</span>
                <span aria-hidden="true">·</span>
                <span>S1 Sistem Informasi UKSW</span>
              </p>

              <h1
                className="font-display font-bold tracking-tight text-zinc-950 leading-[1.08] mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)', textWrap: 'balance' }}
              >
                {PROFILE.fullName}
              </h1>

              <p className="text-[15px] sm:text-base text-zinc-600 leading-relaxed max-w-[65ch] mb-8">
                {PROFILE.heroSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#proyek"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <span>Lihat Studi Kasus</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href={CV_PDF_URL}
                download={CV_DOWNLOAD_FILENAME}
                onClick={handleDownloadClick}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                {downloadedCv ? (
                  <>
                    <Check className="w-4 h-4 text-[#2563EB]" />
                    <span>CV Terunduh</span>
                  </>
                ) : (
                  <>
                    <FileDown className="w-4 h-4 text-[#2563EB]" />
                    <span>Download CV (PDF)</span>
                  </>
                )}
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
              >
                <Eye className="w-4 h-4 text-zinc-600" />
                <span>Lihat CV Digital</span>
              </button>
            </div>
          </div>

          {/* Right Column: Ringkasan Biodata & Tautan Cepat */}
          <div className="lg:col-span-5 flex">
            <div className="w-full h-full bg-white border border-zinc-200 rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-4 pb-4 border-b border-zinc-200">
                  <div>
                    <p className="text-xs font-medium text-zinc-500">Biodata Singkat</p>
                    <h2 className="font-display text-lg font-semibold text-zinc-950 mt-0.5">
                      Profil Kandidat Magang IT
                    </h2>
                  </div>
                  <span className="font-mono text-xs font-medium text-[#2563EB] tabular-nums">
                    IPK 3,89 / 4,00
                  </span>
                </div>

                <dl className="divide-y divide-zinc-200 mt-1 text-sm">
                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-zinc-500 shrink-0">Target Posisi</dt>
                    <dd className="font-medium text-zinc-950 text-right">Business Analyst (Magang)</dd>
                  </div>

                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-zinc-500 shrink-0">Pendidikan</dt>
                    <dd className="font-medium text-zinc-950 text-right">
                      S1 Sistem Informasi UKSW · SMK RPL
                    </dd>
                  </div>

                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-zinc-500 shrink-0">Pengalaman Kunci</dt>
                    <dd className="font-medium text-zinc-950 text-right">
                      Asisten Dosen AE &amp; PKL Bandung
                    </dd>
                  </div>

                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-zinc-500 shrink-0">Domisili</dt>
                    <dd className="font-medium text-zinc-950 text-right">{PROFILE.location}</dd>
                  </div>

                  <div className="py-3 flex items-baseline justify-between gap-4">
                    <dt className="text-zinc-500 shrink-0">WhatsApp</dt>
                    <dd className="font-mono text-xs font-medium text-zinc-950 tabular-nums text-right">
                      <a
                        href={PROFILE.whatsappHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#2563EB] transition-colors"
                      >
                        {PROFILE.phone}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="pt-4 mt-2 border-t border-zinc-200 flex items-center justify-between gap-3 text-xs">
                <span className="text-zinc-500">Web Proyek Aktif:</span>
                <div className="flex items-center gap-4">
                  <a
                    href="https://kravent-bike-nine.vercel.app/#sewa"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-900 hover:text-[#2563EB] transition-colors"
                  >
                    <span>Kravent Bike</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                  <a
                    href="https://gamegemati-pi.vercel.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-zinc-900 hover:text-[#2563EB] transition-colors"
                  >
                    <span>Gemati</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Proof Strip directly below Hero Split */}
        <div className="mt-10 pt-8 border-t border-zinc-200 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KEY_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-zinc-950 tabular-nums">
                {metric.value}
              </span>
              <span className="text-sm font-semibold text-zinc-800 mt-1">{metric.label}</span>
              <span className="text-xs text-zinc-500 mt-0.5">{metric.context}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
