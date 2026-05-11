"use client";
import { useState, use } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { motion } from "framer-motion";

export default function AttendancePortal({ params: paramsPromise }: { params: Promise<{ sessionId: string }> }) {
  const params = use(paramsPromise);
  const [studentId, setStudentId] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const res = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          name,
          sessionId: params.sessionId
        })
      });

      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || "Failed to mark attendance");
      }

      setStatus("success");
      setMessage(`Attendance marked for ${data.user.name}`);
    } catch (err: any) {
      setStatus("error");
      setMessage(err.message);
    }
  };

  if (status === "success") {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-black">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-md w-full bg-white/5 border border-primary/50 p-8 rounded-2xl text-center"
        >
          <CheckCircle2 size={64} className="text-primary mx-auto mb-6" />
          <h1 className="text-2xl font-syne font-bold mb-2">Success!</h1>
          <p className="text-gray-400">{message}</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-black relative">
      <div className="absolute top-0 left-0 w-full h-full bg-primary/5 pointer-events-none" />
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md w-full bg-black border border-white/10 p-8 rounded-2xl relative z-10"
      >
        <div className="text-center mb-8">
          <div className="text-primary font-syne font-bold text-xl mb-2 tracking-widest">NEXUS</div>
          <h1 className="text-2xl font-bold">Mark Attendance</h1>
          <p className="text-sm text-gray-500 mt-2">Session ID: {params.sessionId}</p>
        </div>

        {status === "error" && (
          <div className="bg-red-500/10 border border-red-500/50 text-red-500 p-4 rounded-lg flex items-center gap-3 mb-6 text-sm">
            <AlertCircle size={18} /> {message}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Student Name</label>
            <input 
              type="text" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none transition-colors"
              placeholder="John Doe"
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-1.5">Student ID / Roll No</label>
            <input 
              type="text" 
              required
              className="w-full bg-white/5 border border-white/10 rounded-lg p-3 text-white focus:border-primary focus:outline-none transition-colors"
              placeholder="e.g. 12345678"
              value={studentId}
              onChange={e => setStudentId(e.target.value)}
            />
          </div>
          <button 
            type="submit" 
            disabled={status === "loading"}
            className="w-full bg-primary text-white font-bold rounded-lg p-3 mt-4 hover:bg-orange-600 transition-colors disabled:opacity-50"
          >
            {status === "loading" ? "Processing..." : "Confirm Attendance"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
