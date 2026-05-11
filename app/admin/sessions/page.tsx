"use client";
import { useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Session = {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
};

export default function AdminSessions() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  // Form State
  const [formData, setFormData] = useState({
    title: "",
    type: "Workshop",
    description: "",
    date: "",
    location: "",
    duration: "60"
  });

  const fetchSessions = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/sessions");
      if (res.ok) {
        const data = await res.json();
        setSessions(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSessions();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setIsModalOpen(false);
        setFormData({ title: "", type: "Workshop", description: "", date: "", location: "", duration: "60" });
        fetchSessions();
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-5xl relative">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-syne font-bold">Manage Sessions</h1>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-lg hover:bg-orange-600 transition-colors"
        >
          <Plus size={18} /> Add Session
        </button>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-white/5 border-b border-white/10">
            <tr>
              <th className="p-4 font-semibold">Title</th>
              <th className="p-4 font-semibold">Type</th>
              <th className="p-4 font-semibold">Date</th>
              <th className="p-4 font-semibold">Location</th>
              <th className="p-4 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={5} className="p-4 text-center text-gray-400">Loading...</td></tr>
            ) : sessions.length === 0 ? (
              <tr><td colSpan={5} className="p-4 text-center text-gray-400">No sessions found.</td></tr>
            ) : sessions.map(session => (
              <tr key={session.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="p-4 font-medium">{session.title}</td>
                <td className="p-4 text-sm text-gray-400">{session.type}</td>
                <td className="p-4 text-sm text-gray-400">{new Date(session.date).toLocaleString()}</td>
                <td className="p-4 text-sm text-gray-400">{session.location}</td>
                <td className="p-4 flex gap-2">
                  <button className="text-sm text-primary hover:underline">Edit</button>
                  <button className="text-sm text-red-500 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-black border border-white/10 rounded-2xl w-full max-w-lg p-8 relative"
            >
              <button onClick={() => setIsModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-white">
                <X size={24} />
              </button>
              <h2 className="text-2xl font-syne font-bold mb-6">Create New Session</h2>
              <form onSubmit={handleCreate} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Title</label>
                  <input 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:border-primary focus:outline-none"
                    value={formData.title}
                    onChange={e => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Type</label>
                    <select 
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none"
                      value={formData.type}
                      onChange={e => setFormData({...formData, type: e.target.value})}
                    >
                      <option>Workshop</option>
                      <option>Hackathon</option>
                      <option>Seminar</option>
                      <option>Regular Talk</option>
                      <option>Meeting</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Location</label>
                    <input 
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none"
                      value={formData.location}
                      onChange={e => setFormData({...formData, location: e.target.value})}
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Date & Time</label>
                    <input 
                      type="datetime-local"
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none"
                      value={formData.date}
                      onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-1">Duration (mins)</label>
                    <input 
                      type="number"
                      className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none"
                      value={formData.duration}
                      onChange={e => setFormData({...formData, duration: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-gray-400 mb-1">Description</label>
                  <textarea 
                    className="w-full bg-white/5 border border-white/10 rounded-lg p-2.5 text-white focus:outline-none h-24"
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>
                <button type="submit" className="w-full bg-primary text-white font-bold py-3 rounded-lg mt-4 hover:bg-orange-600 transition-colors">
                  Create Session
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
