"use client";
import { useState, useEffect } from "react";
import { CalendarClock } from "lucide-react";

export default function CountdownTimer({ targetDate }: { targetDate: string }) {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="bg-primary/10 border border-primary/30 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6">
      <div className="flex items-center gap-4">
        <div className="bg-primary p-3 rounded-full text-white glow-box">
          <CalendarClock size={24} />
        </div>
        <div>
          <h3 className="font-syne font-bold text-xl">Next Session</h3>
          <p className="text-t-secondary text-sm">Advanced AI Workshop</p>
        </div>
      </div>
      
      <div className="flex gap-4 text-center">
        {Object.entries(timeLeft).map(([unit, value]) => (
          <div key={unit} className="flex flex-col">
            <span className="text-3xl font-syne font-bold text-primary">{value.toString().padStart(2, '0')}</span>
            <span className="text-xs text-t-muted uppercase tracking-wider">{unit}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
