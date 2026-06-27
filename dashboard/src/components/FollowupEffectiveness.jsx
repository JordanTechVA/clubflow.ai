import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#333] rounded px-3 py-2 text-xs font-mono">
        <p className="text-[#888]">{label}</p>
        <p className="text-orange-500">{payload[0].value}% converted</p>
        <p className="text-[#555]">{payload[0].payload.converted} / {payload[0].payload.sent} leads</p>
      </div>
    );
  }
  return null;
};

export default function FollowupEffectiveness({ data }) {
  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5 h-full">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bebas text-xl tracking-widest text-[#888]">FOLLOW-UP EFFECTIVENESS</h2>
        <span className="text-[10px] font-mono text-[#555]">% CONVERTED PER TOUCHPOINT</span>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" vertical={false} />
          <XAxis
            dataKey="followUp"
            tick={{ fill: '#555', fontSize: 10, fontFamily: 'monospace' }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            tick={{ fill: '#555', fontSize: 10, fontFamily: 'monospace' }}
            tickLine={false}
            axisLine={false}
            unit="%"
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
          <Bar dataKey="rate" radius={[3, 3, 0, 0]}>
            {data.map((entry, i) => (
              <Cell
                key={i}
                fill={`rgba(249,115,22,${1 - i * 0.17})`}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
