import { useState } from 'react';
import demoData from './data/demo-data.json';
import KPICards from './components/KPICards';
import FunnelChart from './components/FunnelChart';
import WeeklyTrend from './components/WeeklyTrend';
import ScoreDistribution from './components/ScoreDistribution';
import TopSports from './components/TopSports';
import FollowupEffectiveness from './components/FollowupEffectiveness';
import ActivityFeed from './components/ActivityFeed';
import LeadSourceChart from './components/LeadSourceChart';

const SYNC_URL = null; // Set to your n8n WF5 webhook URL when live

export default function App() {
  const [data] = useState(demoData);
  const [isDemo] = useState(true);

  const lastSynced = new Date(data.generatedAt).toLocaleString('en-US', {
    month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      {/* Header */}
      <header className="border-b border-[#1f1f1f] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-2 h-8 bg-orange-500 rounded-sm" />
          <h1 className="font-bebas text-4xl tracking-widest text-white">CLUBFLOW AI</h1>
          <span className="text-[#444] text-sm font-bebas tracking-widest ml-2">ANALYTICS</span>
        </div>
        <div className="flex items-center gap-4">
          {isDemo && (
            <span className="text-xs border border-orange-500 text-orange-500 px-2 py-1 rounded font-mono">
              DEMO DATA
            </span>
          )}
          <span className="text-[#555] text-xs font-mono">
            Last sync: {lastSynced}
          </span>
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        </div>
      </header>

      <main className="px-6 py-6 space-y-6 max-w-[1600px] mx-auto">
        {/* KPI Cards */}
        <KPICards kpis={data.kpis} />

        {/* Row 2: Funnel + Score + Activity */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-4">
            <FunnelChart stages={data.funnelStages} />
          </div>
          <div className="col-span-12 lg:col-span-3">
            <ScoreDistribution scores={data.scoreDistribution} />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <ActivityFeed activity={data.recentActivity} />
          </div>
        </div>

        {/* Row 3: Weekly Trend */}
        <WeeklyTrend trend={data.weeklyTrend} />

        {/* Row 4: Top Sports + Follow-up Effectiveness + Lead Source */}
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 lg:col-span-4">
            <TopSports sports={data.topSports} />
          </div>
          <div className="col-span-12 lg:col-span-5">
            <FollowupEffectiveness data={data.followupEffectiveness} />
          </div>
          <div className="col-span-12 lg:col-span-3">
            <LeadSourceChart />
          </div>
        </div>
      </main>
    </div>
  );
}
