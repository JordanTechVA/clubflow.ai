const stageColor = {
  'Member Won': 'text-green-400',
  'Trial Attended': 'text-orange-500',
  'Trial Scheduled': 'text-yellow-400',
  'New Lead': 'text-blue-400',
  'No Show': 'text-red-400',
  'Lost': 'text-[#555]',
};

const scoreBadge = {
  hot: 'bg-orange-500/20 text-orange-400',
  warm: 'bg-yellow-500/20 text-yellow-400',
  cold: 'bg-blue-500/20 text-blue-400',
};

function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

export default function ActivityFeed({ activity }) {
  return (
    <div className="bg-[#141414] border border-[#1f1f1f] rounded p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bebas text-xl tracking-widest text-[#888]">LIVE ACTIVITY</h2>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] font-mono text-[#555]">LIVE</span>
        </div>
      </div>
      <div className="space-y-2 overflow-y-auto flex-1">
        {activity.map((item, i) => (
          <div
            key={i}
            className="flex items-start gap-3 py-2 border-b border-[#1a1a1a] last:border-0"
          >
            <div className="w-7 h-7 rounded-full bg-[#222] flex items-center justify-center flex-shrink-0 text-xs font-mono text-[#555]">
              {item.name.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-medium text-white">{item.name}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${scoreBadge[item.score] || 'bg-[#222] text-[#555]'}`}>
                  {item.score}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`text-[11px] font-mono ${stageColor[item.stage] || 'text-[#888]'}`}>
                  {item.stage}
                </span>
                {item.sport && (
                  <span className="text-[10px] text-[#444] font-mono">· {item.sport}</span>
                )}
              </div>
            </div>
            <span className="text-[10px] text-[#444] font-mono flex-shrink-0">
              {timeAgo(item.createdAt)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
