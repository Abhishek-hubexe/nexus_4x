"use client";
import { useState, useEffect } from "react";
import { Download } from "lucide-react";
import Papa from "papaparse";

export default function AdminAttendance() {
  const [attendance, setAttendance] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAttendance() {
      try {
        const res = await fetch("/api/attendance");
        if (res.ok) {
          const data = await res.json();
          setAttendance(data);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchAttendance();
  }, []);

  const exportCSV = () => {
    if (attendance.length === 0) return;
    
    const csvData = attendance.map(record => ({
      "Student Name": record.user.name,
      "Student ID": record.user.studentId,
      "Session Title": record.session.title,
      "Check-in Time": new Date(record.timestamp).toLocaleString()
    }));

    const csv = Papa.unparse(csvData);
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `attendance_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-syne font-bold">Attendance Records</h1>
        <button 
          onClick={exportCSV}
          className="flex items-center gap-2 border border-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/10 transition-colors"
        >
          <Download size={18} /> Export CSV
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="p-4 font-semibold">Student Name</th>
              <th className="p-4 font-semibold">Roll No / ID</th>
              <th className="p-4 font-semibold">Session</th>
              <th className="p-4 font-semibold">Check-in Time</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-4 text-center text-gray-400">Loading...</td></tr>
            ) : attendance.length === 0 ? (
              <tr><td colSpan={4} className="p-4 text-center text-gray-400">No attendance records yet.</td></tr>
            ) : attendance.map(record => (
              <tr key={record.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4 font-medium">{record.user.name}</td>
                <td className="p-4 text-sm text-gray-400">{record.user.studentId}</td>
                <td className="p-4 text-sm text-gray-400">{record.session.title}</td>
                <td className="p-4 text-sm text-gray-400">{new Date(record.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
