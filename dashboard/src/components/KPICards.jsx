const cards = [
  { key: 'totalLeads', label: 'TOTAL LEADS', suffix: '', accent: false, large: true },
  { key: 'trialRate', label: 'TRIAL RATE', suffix: '%', accent: false },
  { key: 'conversionRate', label: 'CONVERSION', suffix: '%', accent: true },
  { key: 'hotLeads', label: 'HOT LEADS', suffix: '', accent: false },
  { key: 'membersWon', label: 'MEMBERS WON', suffix: '', accent: true },
  { key: 'noShowRate', label: 'NO-SHOW RATE', suffix: '%', accent: false, warn: true },
  { key: 'lostLeads', label: 'LOST LEADS', suffix: '', accent: false, warn: true },
];

export default function KPICards({ kpis }) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
      {cards.map(({ key, label, suffix, accent, warn, large }) => (
        <div
          key={key}
          className={`bg-[#141414] border rounded p-4 flex flex-col gap-1 ${
            accent
              ? 'border-orange-500/50'
              : warn
              ? 'border-[#2a1a1a]'
              : 'border-[#1f1f1f]'
          }`}
        >
          <span className="text-[10px] font-mono tracking-widest text-[#555] uppercase">
            {label}
          </span>
          <span
            className={`font-bebas tracking-wide ${
              large ? 'text-5xl' : 'text-4xl'
            } ${
              accent
                ? 'text-orange-500'
                : warn
                ? 'text-red-400'
                : 'text-white'
            }`}
          >
            {kpis[key]}{suffix}
          </span>
        </div>
      ))}
    </div>
  );
}
