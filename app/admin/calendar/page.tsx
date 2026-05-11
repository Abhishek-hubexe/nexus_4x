"use client";
import { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export default function AdminCalendar() {
  const [currentDate, setCurrentDate] = useState(new Date());

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const prevMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const handleDateClick = (day: number) => {
    alert(`This would open the "Create Session" modal pre-filled with ${monthNames[currentDate.getMonth()]} ${day}, ${currentDate.getFullYear()}`);
  };

  return (
    <div className="max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-syne font-bold">Admin Calendar</h1>
          <p className="text-gray-400 mt-1">Click on any date to assign a new session</p>
        </div>
        <button className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors">
          <Plus size={18} /> Quick Add
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold font-syne">
            {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
          </h2>
          <div className="flex gap-2">
            <button onClick={prevMonth} className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextMonth} className="p-2 bg-white/10 rounded-lg hover:bg-white/20 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-7 gap-4 mb-4">
          {days.map(day => (
            <div key={day} className="text-center font-bold text-gray-500 uppercase text-xs tracking-wider">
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
            return (
              <div 
                key={day} 
                onClick={() => handleDateClick(day)}
                className="aspect-square rounded-xl border border-white/10 bg-white/5 p-2 flex flex-col items-start hover:border-primary hover:bg-primary/5 transition-colors cursor-pointer group"
              >
                <span className="font-bold text-gray-400 group-hover:text-primary transition-colors">{day}</span>
                <div className="mt-auto opacity-0 group-hover:opacity-100 transition-opacity w-full text-center">
                  <Plus className="mx-auto text-primary" size={20} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
