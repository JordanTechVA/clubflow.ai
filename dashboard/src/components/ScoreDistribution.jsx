import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#333] rounded px-3 py-2">
        <p className="font-bebas text-lg" style={{ color: payload[0].payload.color }}>
          {payload[0].name}: {payload[0].value}
        </p>
      </div>
    );
  }
  return null;
};

export default function ScoreDistribution({ scores }) {
  const total = scores.reduce((s, d) => s + d.count, 0);

  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5 h-full">
      <h2 className="font-bebas text-xl tracking-widest text-[#888] mb-4">AI SCORE MIX</h2>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={scores}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            dataKey="count"
            nameKey="score"
            paddingAngle={3}
          >
            {scores.map((entry) => (
              <Cell key={entry.score} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="space-y-2 mt-3">
        {scores.map((s) => (
          <div key={s.score} className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
              <span className="text-[11px] font-mono text-[#888] uppercase">{s.score}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-[#555] font-mono">
                {Math.round((s.count / total) * 100)}%
              </span>
              <span className="font-bebas text-lg" style={{ color: s.color }}>
                {s.count}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
