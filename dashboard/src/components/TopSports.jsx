export default function TopSports({ sports }) {
  const max = sports[0]?.count || 1;

  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5 h-full">
      <h2 className="font-bebas text-xl tracking-widest text-[#888] mb-5">TOP SPORTS</h2>
      <div className="space-y-3">
        {sports.map((s, i) => {
          const pct = Math.round((s.count / max) * 100);
          return (
            <div key={s.sport}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-mono text-[#888] uppercase tracking-wider">
                  {s.sport}
                </span>
                <span className="font-bebas text-lg text-white">{s.count}</span>
              </div>
              <div className="h-2 bg-[#1a1a1a] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: i === 0 ? '#F97316' : `rgba(249,115,22,${0.7 - i * 0.1})`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
