import { useState } from 'react';
import { Check, Copy, Eye, FileDown, Mail, MessageSquare } from 'lucide-react';
import { CV_DOWNLOAD_FILENAME, CV_PDF_URL, PROFILE } from '../data/portfolioData';

interface ContactFooterProps {
  onOpenCvModal: () => void;
  onOpenEmailModal: () => void;
}

export function ContactFooter({ onOpenCvModal, onOpenEmailModal }: ContactFooterProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [downloadedCv, setDownloadedCv] = useState(false);

  const handleDownloadClick = () => {
    setDownloadedCv(true);
    window.setTimeout(() => setDownloadedCv(false), 2400);
  };

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      if (field === 'email') {
        window.location.href = `mailto:${PROFILE.email}`;
      }
    }
  };

  return (
    <>
      <section id="kontak" className="py-16 lg:py-20 bg-white border-b border-zinc-200 print:hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium text-zinc-500 mb-2">
                Kesempatan Magang IT · Business Analyst
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-zinc-950 mb-4"
                style={{ textWrap: 'balance' }}
              >
                Siap Berkontribusi dalam Tim Analisis &amp; Pengembangan Sistem Anda.
              </h2>
              <p className="text-[15px] text-zinc-600 leading-relaxed max-w-xl mb-6">
                Apabila tim Anda sedang mencari kandidat magang Business Analyst yang memahami alur teknis aplikasi web, pemodelan data SQL/TiDB, dan pencatatan keuangan yang rapi, silakan hubungi saya melalui email atau telepon di samping.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenEmailModal}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
                >
                  <Mail className="w-4 h-4" />
                  <span>Kirim Email</span>
                </button>

                <a
                  href={PROFILE.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-zinc-600" />
                  <span>WhatsApp</span>
                </a>

                <a
                  href={CV_PDF_URL}
                  download={CV_DOWNLOAD_FILENAME}
                  onClick={handleDownloadClick}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap"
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
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Eye className="w-4 h-4 text-zinc-600" />
                  <span>Lihat CV Digital</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#FAFAFA] border border-zinc-200 rounded-2xl p-6 sm:p-8 divide-y divide-zinc-200">
              <div className="pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-zinc-500">Email Profesional</p>
                  <p className="font-mono text-sm font-medium text-zinc-950 mt-0.5">{PROFILE.email}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors self-start sm:self-auto"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-zinc-500" />
                      <span>Salin Email</span>
                    </>
                  )}
                </button>
              </div>

              <div className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-zinc-500">Telepon / WhatsApp</p>
                  <p className="font-mono text-sm font-medium text-zinc-950 tabular-nums mt-0.5">
                    {PROFILE.phone}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors self-start sm:self-auto"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-zinc-500" />
                      <span>Salin Nomor</span>
                    </>
                  )}
                </button>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-zinc-500">Domisili &amp; Lokasi Studi</p>
                  <p className="text-sm font-medium text-zinc-950 mt-0.5">
                    {PROFILE.location} · Salatiga, Jawa Tengah
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 bg-[#FAFAFA] print:hidden">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 {PROFILE.fullName}. Portofolio Lamaran Magang IT.</p>
          <div className="flex items-center gap-6">
            <a href="#ringkasan" className="hover:text-zinc-950 transition-colors">
              Ringkasan
            </a>
            <a href="#proyek" className="hover:text-zinc-950 transition-colors">
              Proyek
            </a>
            <a href="#pengalaman" className="hover:text-zinc-950 transition-colors">
              Pengalaman
            </a>
            <a href="#keahlian" className="hover:text-zinc-950 transition-colors">
              Keahlian
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
