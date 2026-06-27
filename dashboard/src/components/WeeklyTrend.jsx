import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="bg-[#1a1a1a] border border-[#333] rounded px-3 py-2">
        <p className="text-[10px] text-[#888] font-mono">{label}</p>
        <p className="text-orange-500 font-bebas text-xl">{payload[0].value} leads</p>
      </div>
    );
  }
  return null;
};

export default function WeeklyTrend({ trend }) {
  const shown = trend.filter((_, i) => i % 3 === 0).map(d => d.date);

  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5">
      <div className="flex items-center justify-between mb-5">
        <h2 className="font-bebas text-xl tracking-widest text-[#888]">WEEKLY LEAD TREND</h2>
        <span className="text-[10px] font-mono text-[#555]">LAST 30 DAYS</span>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <AreaChart data={trend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="orangeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#F97316" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#F97316" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f1f1f" />
          <XAxis
            dataKey="date"
            tick={{ fill: '#555', fontSize: 10, fontFamily: 'monospace' }}
            tickLine={false}
            axisLine={false}
            interval={2}
          />
          <YAxis
            tick={{ fill: '#555', fontSize: 10, fontFamily: 'monospace' }}
            tickLine={false}
            axisLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="count"
            stroke="#F97316"
            strokeWidth={2}
            fill="url(#orangeGrad)"
            dot={false}
            activeDot={{ r: 4, fill: '#F97316', strokeWidth: 0 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
