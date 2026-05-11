"use client";
import { useState, useEffect } from "react";
import { Users, CalendarCheck, BarChart3, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalMembers: 0,
    totalSessions: 0,
    avgAttendance: 0,
    growthRate: "0%"
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/stats");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (err) {
        console.error("Failed to fetch stats:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, []);

  const kpis = [
    { title: "Total Members", value: stats.totalMembers.toString(), icon: <Users size={24} className="text-primary" /> },
    { title: "Sessions Held", value: stats.totalSessions.toString(), icon: <CalendarCheck size={24} className="text-primary" /> },
    { title: "Avg. Attendance", value: stats.avgAttendance.toString(), icon: <BarChart3 size={24} className="text-primary" /> },
    { title: "Growth Rate", value: stats.growthRate, icon: <TrendingUp size={24} className="text-primary" /> },
  ];

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-syne font-bold mb-8 text-foreground">Platform Overview</h1>
      
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {kpis.map((kpi, idx) => (
          <motion.div 
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 bg-surface border border-border rounded-xl"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-sm text-t-secondary mb-1">{kpi.title}</p>
                <h3 className="text-3xl font-bold font-syne text-foreground">
                  {loading ? "..." : kpi.value}
                </h3>
              </div>
              <div className="p-2 bg-primary/10 rounded-lg">
                {kpi.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Mastercopy Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Activity */}
        <div className="bg-surface border border-border rounded-xl p-6 lg:col-span-2">
          <h2 className="text-xl font-bold font-syne mb-6 flex items-center gap-2 text-foreground">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            Recent Activity
          </h2>
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="flex items-center justify-between p-4 bg-surface-strong rounded-lg border border-border">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary/20 text-primary rounded-full flex items-center justify-center font-bold">
                    {i === 1 ? 'JD' : i === 2 ? 'SJ' : 'AC'}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">Student checked in</p>
                    <p className="text-sm text-t-secondary">Attended &quot;Intro to React&quot;</p>
                  </div>
                </div>
                <span className="text-xs text-t-muted">{i * 2} hrs ago</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-6">
          {/* Top Attendees */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold font-syne mb-6 text-yellow-500">Top Attendees</h2>
            <div className="space-y-4">
              {['Sarah Jenkins', 'Alex Chen', 'John Doe'].map((name, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-t-muted font-mono">#{idx + 1}</span>
                    <span className="font-medium text-foreground">{name}</span>
                  </div>
                  <span className="text-primary font-bold">{10 - idx}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming Sessions */}
          <div className="bg-surface border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold font-syne mb-6 text-foreground">Upcoming Sessions</h2>
            <div className="p-4 border border-dashed border-border rounded-lg text-center text-t-secondary text-sm">
              <p className="mb-2 text-foreground font-bold">AI Hackathon</p>
              <p>Next Friday, 10:00 AM</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
