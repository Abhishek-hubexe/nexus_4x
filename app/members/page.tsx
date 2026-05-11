"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import { QRCodeSVG } from "qrcode.react";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import EditableText from "@/components/EditableText";

export default function MembersDirectory() {
  const [members, setMembers] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");

  useEffect(() => {
    async function fetchMembers() {
      try {
        const res = await fetch("/api/members");
        if (res.ok) {
          const data = await res.json();
          setMembers(data);
        }
      } catch (err) {
        console.error(err);
      }
    }
    fetchMembers();
  }, []);

  const filteredMembers = members.filter(m => 
    (roleFilter === "All" || m.role === roleFilter) &&
    (m.name.toLowerCase().includes(search.toLowerCase()) || m.studentId.includes(search))
  );

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-white/[0.02] pointer-events-none" />
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <div className="text-center mb-16">
          <EditableText as="h1" id="members_directory_title" initialValue="Network Directory" className="text-4xl md:text-6xl font-syne font-bold mb-4 text-foreground tracking-tight inline-block" />
          <div className="flex justify-center">
            <EditableText as="p" id="members_directory_subtitle" initialValue="Connect with the elite developers of NEXUS. Filter by expertise and role." className="text-t-secondary max-w-2xl mx-auto" />
          </div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col md:flex-row gap-4 mb-12 bg-surface/40 p-4 rounded-3xl border border-border/50 backdrop-blur-md"
        >
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-t-muted" size={20} />
            <input 
              type="text" 
              placeholder="Search by name or ID..." 
              className="w-full bg-surface-strong/50 border border-border rounded-2xl py-4 pl-12 pr-4 text-foreground focus:outline-none focus:border-primary transition-all placeholder:text-t-muted"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3 bg-surface-strong/50 border border-border rounded-2xl px-4 py-2">
            <SlidersHorizontal size={18} className="text-t-muted" />
            <select 
              className="bg-transparent border-none text-foreground focus:outline-none cursor-pointer font-medium text-sm"
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
            >
              <option value="All" className="bg-background">All Roles</option>
              <option value="ADMIN" className="bg-background">Admin</option>
              <option value="LEAD" className="bg-background">Lead</option>
              <option value="MEMBER" className="bg-background">Member</option>
            </select>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredMembers.map((member, idx) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="group relative bg-surface border border-border p-8 rounded-[2rem] flex flex-col items-center text-center hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/10 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 w-32 h-32 bg-white/5 p-4 rounded-3xl mb-6 backdrop-blur-md border border-white/10 group-hover:scale-105 transition-transform duration-500">
                <div className="bg-white p-2 rounded-2xl h-full w-full flex items-center justify-center">
                  <QRCodeSVG 
                    value={`${typeof window !== 'undefined' ? window.location.origin : ''}/verify/${member.studentId}`} 
                    size={90} 
                    level="H" 
                  />
                </div>
              </div>
              
              <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors mb-1">{member.name}</h3>
              <p className="text-t-muted text-xs font-mono tracking-widest mb-6 uppercase">{member.studentId}</p>
              
              <div className="mt-auto pt-4 border-t border-border/50 w-full flex justify-center">
                <span className={`text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-tighter ${
                  member.role === 'ADMIN' ? 'bg-red-500 text-white shadow-lg shadow-red-500/20' : 
                  member.role === 'LEAD' ? 'bg-primary text-white shadow-lg shadow-primary/20' : 
                  'bg-surface-strong text-t-secondary border border-border'
                }`}>
                  {member.role}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
