const RIBBON_ITEMS = [
  'Business Analyst Intern Candidate',
  'Asisten Dosen Arsitektur Enterprise',
  'Full Stack Developer · 3 Sistem',
  'PKL Lawang Berkah Kreasi Bandung',
  'S1 Sistem Informasi UKSW · IPK 3,89',
  'Python · Laravel · React · SQL · MySQL · TiDB',
];

export function MarqueeRibbon() {
  const repeated = [...RIBBON_ITEMS, ...RIBBON_ITEMS, ...RIBBON_ITEMS];

  return (
    <div
      aria-hidden="true"
      className="overflow-hidden border-b border-zinc-200 bg-white py-3.5 select-none print:hidden"
    >
      <div className="animate-marquee items-center gap-6 text-xs font-medium text-zinc-500">
        {repeated.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-6 whitespace-nowrap">
            <span>{item}</span>
            <span className="text-zinc-300">·</span>
          </div>
        ))}
      </div>
    </div>
  );
}
