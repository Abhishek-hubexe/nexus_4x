"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [sessions, setSessions] = useState<any[]>([]);

  useEffect(() => {
    // Fetch sessions
    const fetchSessions = async () => {
      try {
        const res = await fetch("/api/sessions");
        if (res.ok) {
          const data = await res.json();
          setSessions(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchSessions();
  }, []);

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 flex-1 w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-syne font-bold mb-4">Session Calendar</h1>
          <p className="text-t-secondary">Plan ahead and never miss a NEXUS session</p>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold font-syne">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex gap-2">
              <button onClick={prevMonth} className="p-2 bg-surface rounded-lg hover:bg-surface-hover transition-colors">
                <ChevronLeft size={20} />
              </button>
              <button onClick={nextMonth} className="p-2 bg-surface rounded-lg hover:bg-surface-hover transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-4 mb-4">
            {days.map(day => (
              <div key={day} className="text-center font-bold text-t-muted uppercase text-xs tracking-wider">
                {day}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-2 md:gap-4">
            {[...Array(firstDayOfMonth)].map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square rounded-xl bg-transparent" />
            ))}
            
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              // Check if any session is on this date
              const daySessions = sessions.filter(s => {
                const sDate = new Date(s.date);
                return sDate.getDate() === day && sDate.getMonth() === currentDate.getMonth() && sDate.getFullYear() === currentDate.getFullYear();
              });

              return (
                <div key={day} className={`aspect-square rounded-xl border p-2 flex flex-col items-start ${daySessions.length > 0 ? 'bg-primary/10 border-primary/30' : 'bg-surface border-border'} hover:border-border-hover transition-colors cursor-pointer group`}>
                  <span className={`font-bold ${daySessions.length > 0 ? 'text-primary' : 'text-t-secondary'}`}>{day}</span>
                  <div className="mt-auto w-full flex flex-col gap-1">
                    {daySessions.map(session => (
                      <div key={session.id} className="text-[10px] md:text-xs bg-primary text-white px-1.5 py-0.5 rounded truncate font-medium">
                        {session.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
