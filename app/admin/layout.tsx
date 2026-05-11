"use client";
import { useState } from "react";
import { LayoutDashboard, CalendarDays, Users, QrCode, Settings, PieChart, Edit3, UserPlus, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEditMode } from "@/components/EditModeContext";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const { isEditMode, toggleEditMode } = useEditMode();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row text-foreground font-sans pt-20">
      
      {/* Mobile Header Toggle */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-border">
        <div className="font-syne text-xl font-bold tracking-wider text-primary">NEXUS Admin</div>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 bg-surface rounded-lg">
          {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Admin Sidebar */}
      <aside className={`${isSidebarOpen ? 'flex' : 'hidden'} md:flex flex-col w-full md:w-64 border-b md:border-b-0 md:border-r border-border p-6 gap-8 bg-surface/30 backdrop-blur-xl relative z-40`}>
        <div className="hidden md:block font-syne text-xl font-bold tracking-wider text-primary">NEXUS Admin</div>
        
        <nav className="flex flex-col gap-2">
          {/* Edit Mode Toggle moved to the top for visibility */}
          <button 
            onClick={toggleEditMode}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all mb-4 ${
              isEditMode 
                ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-[1.02]' 
                : 'bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20'
            }`}
          >
            <Edit3 size={18} />
            {isEditMode ? "Exit Edit Mode" : "Enable Edit Mode"}
          </button>

          <Link href="/admin" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <LayoutDashboard size={18} /> Dashboard
          </Link>
          <Link href="/admin/members" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <UserPlus size={18} /> Members
          </Link>
          <Link href="/admin/sessions" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <CalendarDays size={18} /> Sessions
          </Link>
          <Link href="/admin/attendance" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <Users size={18} /> Attendance
          </Link>
          <Link href="/admin/analytics" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <PieChart size={18} /> Analytics
          </Link>
          <Link href="/admin/qr" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <QrCode size={18} /> QR Manager
          </Link>
          <Link href="/" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <Edit3 size={18} /> Edit Website
          </Link>
          <Link href="/admin/settings" onClick={() => setIsSidebarOpen(false)} className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-surface-hover transition-colors text-sm text-t-secondary hover:text-foreground">
            <Settings size={18} /> Settings
          </Link>
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto custom-scrollbar">
        {children}
      </main>
    </div>
  );
}
