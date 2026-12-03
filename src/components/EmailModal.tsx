import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, Mail, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface EmailModalProps {
  open: boolean;
  onClose: () => void;
}

export function EmailModal({ open, onClose }: EmailModalProps) {
  const [senderName, setSenderName] = useState('');
  const [senderContact, setSenderContact] = useState('');
  const [subject, setSubject] = useState('Undangan Wawancara Magang IT — Krista Andhika Permana');
  const [message, setMessage] = useState('');
  const [errorText, setErrorText] = useState('');
  const [copiedMessage, setCopiedMessage] = useState(false);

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

  const formattedBody = [
    `Halo Krista Andhika Permana,`,
    '',
    message.trim(),
    '',
    '---',
    `Pengirim: ${senderName.trim() || '-'}`,
    `Email / Perusahaan: ${senderContact.trim() || '-'}`,
  ].join('\n');

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    subject.trim() || 'Pesan dari Portofolio'
  )}&body=${encodeURIComponent(formattedBody)}`;

  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(subject.trim() || 'Pesan dari Portofolio')}&body=${encodeURIComponent(
    formattedBody
  )}`;

  const validateFields = (): boolean => {
    if (!senderName.trim() || !message.trim()) {
      setErrorText('Mohon lengkapi nama Anda dan isi pesan terlebih dahulu.');
      return false;
    }
    setErrorText('');
    return true;
  };

  const handleLinkAction = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!validateFields()) {
      event.preventDefault();
    }
  };

  const handleCopyMessage = async () => {
    if (!validateFields()) return;
    const fullCopy = `Kepada: ${PROFILE.email}\nSubjek: ${subject.trim()}\n\n${formattedBody}`;
    try {
      await navigator.clipboard.writeText(fullCopy);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2400);
    } catch {
      setErrorText('Gagal menyalin otomatis. Silakan gunakan tombol Kirim via Gmail.');
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    validateFields();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-email-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-zinc-950/60 backdrop-blur-xs print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[90vh] overflow-y-auto bg-white border border-zinc-200 rounded-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-zinc-200">
          <div>
            <p className="text-xs font-medium text-zinc-500">
              Tujuan: <span className="font-mono text-zinc-900">{PROFILE.email}</span>
            </p>
            <h3 id="modal-email-title" className="font-display text-2xl font-bold text-zinc-950 mt-1">
              Kirim Pesan Email
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup jendela kirim email"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950 transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="pt-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="email-sender-name" className="block text-xs font-semibold text-zinc-800 mb-1.5">
                Nama Anda
              </label>
              <input
                id="email-sender-name"
                type="text"
                value={senderName}
                onChange={(e) => {
                  setSenderName(e.target.value);
                  if (errorText) setErrorText('');
                }}
                placeholder="Nama lengkap / HR"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label htmlFor="email-sender-contact" className="block text-xs font-semibold text-zinc-800 mb-1.5">
                Email / Nama Perusahaan
              </label>
              <input
                id="email-sender-contact"
                type="text"
                value={senderContact}
                onChange={(e) => setSenderContact(e.target.value)}
                placeholder="hr@perusahaan.com"
                className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email-subject" className="block text-xs font-semibold text-zinc-800 mb-1.5">
              Subjek Email
            </label>
            <input
              id="email-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors"
            />
          </div>

          <div>
            <label htmlFor="email-message" className="block text-xs font-semibold text-zinc-800 mb-1.5">
              Isi Pesan
            </label>
            <textarea
              id="email-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errorText) setErrorText('');
              }}
              placeholder="Tuliskan informasi posisi magang, jadwal wawancara, atau pertanyaan Anda..."
              className="w-full px-3.5 py-2.5 text-sm text-zinc-950 bg-[#FAFAFA] border border-zinc-200 rounded-lg focus:outline-none focus:border-[#2563EB] focus:bg-white transition-colors resize-y"
            />
          </div>

          {errorText && (
            <p role="alert" className="text-xs font-medium text-rose-600">
              {errorText}
            </p>
          )}

          <div className="pt-4 border-t border-zinc-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={gmailHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleLinkAction}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap"
              >
                <span>Kirim via Gmail</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>

              <a
                href={mailtoHref}
                onClick={handleLinkAction}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-zinc-900 bg-white border border-zinc-200 hover:border-zinc-400 rounded-lg transition-colors whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5 text-zinc-600" />
                <span>Aplikasi Email</span>
              </a>
            </div>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200/80 rounded-lg transition-colors whitespace-nowrap"
            >
              {copiedMessage ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span className="text-zinc-950">Pesan Tersalin</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-zinc-500" />
                  <span>Salin Pesan</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
