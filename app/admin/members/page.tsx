"use client";
import { useState, useEffect } from "react";
import { UserPlus, Users } from "lucide-react";
import { motion } from "framer-motion";

export default function MembersManagement() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Form state
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [role, setRole] = useState("MEMBER");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  
  const fetchMembers = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/members");
      if (res.ok) {
        const data = await res.json();
        setMembers(data);
      }
    } catch (err) {
      console.error("Failed to fetch members:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage("");

    try {
      const res = await fetch("/api/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, studentId, role }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("Member added successfully!");
        setName("");
        setStudentId("");
        setRole("MEMBER");
        fetchMembers(); // Refresh list
      } else {
        setMessage(data.error || "Failed to add member.");
      }
    } catch (err) {
      setMessage("An error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-syne font-bold mb-8 flex items-center gap-3 text-foreground">
        <Users className="text-primary" size={32} />
        Members Management
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Add Member Form */}
        <div className="lg:col-span-1">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-surface border border-border rounded-xl p-6 sticky top-6"
          >
            <h2 className="text-xl font-bold font-syne mb-6 flex items-center gap-2 text-foreground">
              <UserPlus className="text-primary" size={20} />
              Add New Member
            </h2>
            
            <form onSubmit={handleAddMember} className="space-y-4">
              <div>
                <label className="block text-sm text-t-secondary mb-1">Full Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-input-bg border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="e.g. John Doe"
                />
              </div>
              
              <div>
                <label className="block text-sm text-t-secondary mb-1">Student ID</label>
                <input 
                  type="text" 
                  value={studentId}
                  onChange={(e) => setStudentId(e.target.value)}
                  required
                  className="w-full bg-input-bg border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors"
                  placeholder="e.g. 2024CS01"
                />
              </div>

              <div>
                <label className="block text-sm text-t-secondary mb-1">Role</label>
                <select 
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  className="w-full bg-input-bg border border-border rounded-lg px-4 py-2 text-foreground focus:outline-none focus:border-primary transition-colors appearance-none"
                >
                  <option value="MEMBER">Member</option>
                  <option value="LEAD">Lead</option>
                  <option value="ADMIN">Admin</option>
                </select>
              </div>

              {message && (
                <div className={`p-3 rounded-lg text-sm ${message.includes("success") ? "bg-green-500/10 text-green-400 border border-green-500/20" : "bg-red-500/10 text-red-400 border border-red-500/20"}`}>
                  {message}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-primary text-white font-bold rounded-lg px-4 py-3 hover:bg-primary-hover transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                ) : (
                  <>
                    <UserPlus size={18} />
                    Add Member
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>

        {/* Members List */}
        <div className="lg:col-span-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-surface border border-border rounded-xl p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold font-syne text-foreground">All Members</h2>
              <div className="text-sm text-t-secondary bg-surface px-3 py-1 rounded-full border border-border">
                Total: {members.length}
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center items-center py-12">
                <span className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></span>
              </div>
            ) : members.length === 0 ? (
              <div className="text-center py-12 text-t-muted">
                No members found. Add one to get started.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border text-t-secondary text-sm">
                      <th className="pb-3 font-medium">Name</th>
                      <th className="pb-3 font-medium">Student ID</th>
                      <th className="pb-3 font-medium">Role</th>
                      <th className="pb-3 font-medium text-right">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member: any) => (
                      <tr key={member.id} className="border-b border-border hover:bg-surface-hover transition-colors">
                        <td className="py-4 font-medium text-foreground">{member.name}</td>
                        <td className="py-4 text-t-secondary font-mono text-sm">{member.studentId}</td>
                        <td className="py-4">
                          <span className={`text-xs px-2 py-1 rounded-full border ${
                            member.role === 'ADMIN' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                            member.role === 'LEAD' ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20' :
                            'bg-blue-500/10 text-blue-400 border-blue-500/20'
                          }`}>
                            {member.role}
                          </span>
                        </td>
                        <td className="py-4 text-right text-t-muted text-sm">
                          {new Date(member.createdAt).toLocaleDateString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </motion.div>
        </div>

      </div>
    </div>
  );
}
