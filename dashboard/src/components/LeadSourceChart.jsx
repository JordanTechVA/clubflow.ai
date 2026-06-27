const sources = [
  { source: 'Telegram', count: 87, pct: 100, color: '#F97316' },
  { source: 'Direct', count: 0, pct: 0, color: '#333' },
  { source: 'Referral', count: 0, pct: 0, color: '#333' },
];

export default function LeadSourceChart() {
  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5 h-full flex flex-col">
      <h2 className="font-bebas text-xl tracking-widest text-[#888] mb-4">LEAD SOURCES</h2>

      <div className="flex-1 flex flex-col justify-center">
        <div className="relative mx-auto w-28 h-28">
          <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
            <circle cx="18" cy="18" r="15.9" fill="none" stroke="#1a1a1a" strokeWidth="3" />
            <circle
              cx="18" cy="18" r="15.9"
              fill="none"
              stroke="#F97316"
              strokeWidth="3"
              strokeDasharray="100 0"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-bebas text-2xl text-orange-500">100%</span>
            <span className="text-[9px] font-mono text-[#555]">TELEGRAM</span>
          </div>
        </div>

        <div className="mt-5 space-y-2">
          {sources.map((s) => (
            <div key={s.source} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                <span className="text-[11px] font-mono text-[#888]">{s.source}</span>
              </div>
              <span
                className="font-bebas text-base"
                style={{ color: s.pct > 0 ? s.color : '#333' }}
              >
                {s.count}
              </span>
            </div>
          ))}
        </div>

        <p className="text-[9px] font-mono text-[#444] text-center mt-4">
          Expandable as new channels are added
        </p>
      </div>
    </div>
  );
}
