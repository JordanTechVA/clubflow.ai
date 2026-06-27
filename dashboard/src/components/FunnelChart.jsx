const COLORS = ['#F97316', '#FB923C', '#FDBA74', '#FED7AA'];

export default function FunnelChart({ stages }) {
  const max = stages[0]?.count || 1;

  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5 h-full">
      <h2 className="font-bebas text-xl tracking-widest text-[#888] mb-5">PIPELINE FUNNEL</h2>
      <div className="space-y-3">
        {stages.map((s, i) => {
          const pct = Math.round((s.count / max) * 100);
          const convPct = i === 0 ? 100 : Math.round((s.count / stages[0].count) * 100);
          return (
            <div key={s.stage}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs font-mono text-[#888] uppercase tracking-wider">
                  {s.stage}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#555] font-mono">{convPct}%</span>
                  <span
                    className="font-bebas text-xl"
                    style={{ color: COLORS[i] }}
                  >
                    {s.count}
                  </span>
                </div>
              </div>
              <div className="h-7 bg-[#1a1a1a] rounded overflow-hidden">
                <div
                  className="h-full rounded transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    backgroundColor: COLORS[i],
                    opacity: 0.85,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-5 pt-4 border-t border-[#1f1f1f]">
        <div className="flex justify-between text-[10px] font-mono text-[#555]">
          <span>LEAD → MEMBER</span>
          <span className="text-orange-500">
            {Math.round((stages[stages.length - 1]?.count / stages[0]?.count) * 100)}% overall
          </span>
        </div>
      </div>
    </div>
  );
}
