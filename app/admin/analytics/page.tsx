"use client";
import { useState, useEffect } from "react";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';

export default function Analytics() {
  const [attendanceData, setAttendanceData] = useState<any[]>([]);
  const [trendData, setTrendData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [attRes, sessRes] = await Promise.all([
          fetch("/api/attendance"),
          fetch("/api/sessions")
        ]);
        if (attRes.ok && sessRes.ok) {
          const attendances = await attRes.json();
          const sessions = await sessRes.json();

          const attCount: Record<string, number> = {};
          attendances.forEach((a: any) => {
            const title = a.session.title;
            attCount[title] = (attCount[title] || 0) + 1;
          });
          setAttendanceData(Object.keys(attCount).map(k => ({ name: k, value: attCount[k] })));

          const trendCount: Record<string, number> = {};
          attendances.forEach((a: any) => {
            const month = new Date(a.timestamp).toLocaleString('default', { month: 'short' });
            trendCount[month] = (trendCount[month] || 0) + 1;
          });
          setTrendData(Object.keys(trendCount).map(k => ({ month: k, attendance: trendCount[k] })));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const COLORS = ['#FF5F1F', '#FFD700', '#00C49F', '#FF8042'];

  return (
    <div className="max-w-6xl">
      <h1 className="text-3xl font-syne font-bold mb-8">Platform Analytics</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        
        {/* Line Chart */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
          <h2 className="text-xl font-bold font-syne mb-6">Attendance Trends (Line)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="month" stroke="#8884d8" />
                <YAxis stroke="#8884d8" />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                <Legend />
                <Line type="monotone" dataKey="attendance" stroke="#FF5F1F" strokeWidth={3} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
          <h2 className="text-xl font-bold font-syne mb-6">Session Popularity (Bar)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                <XAxis dataKey="name" stroke="#8884d8" />
                <YAxis stroke="#8884d8" />
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
                <Legend />
                <Bar dataKey="value" fill="#FF5F1F" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart */}
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl lg:col-span-2 flex flex-col items-center">
          <h2 className="text-xl font-bold font-syne mb-6 self-start">Distribution by Type (Pie)</h2>
          <div className="h-[300px] w-full max-w-md">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={attendanceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#111', borderColor: '#333' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
