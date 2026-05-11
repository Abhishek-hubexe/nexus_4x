"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EditableText from "@/components/EditableText";

type Session = {
  id: string;
  title: string;
  type: string;
  date: string;
  location: string;
  description: string;
};

export default function SessionsPage() {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchSessions() {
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
    }
    fetchSessions();
  }, []);

  return (
    <div className="min-h-screen bg-background pt-24 pb-12 flex flex-col">
      <Navbar />
      <div className="max-w-7xl mx-auto px-6 flex-1 w-full text-center">
        <EditableText as="h1" id="sessions_overview_title" initialValue="Sessions Overview" className="text-4xl md:text-5xl font-syne font-bold mb-8 text-center text-foreground inline-block" />
        
        {loading ? (
          <div className="text-center text-t-secondary py-20 flex flex-col items-center gap-4">
            <span className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></span>
            Loading sessions...
          </div>
        ) : sessions.length === 0 ? (
          <div className="text-center text-t-secondary py-20">No upcoming sessions found. Check back later!</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sessions.map(session => (
              <div key={session.id} className="bg-surface border border-border p-6 rounded-2xl hover:border-border-hover transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold px-2 py-1 bg-primary/20 text-primary rounded-full uppercase tracking-wider">
                    {session.type}
                  </span>
                  <span className="text-sm text-t-secondary">
                    {new Date(session.date).toLocaleDateString()}
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-foreground">{session.title}</h3>
                <p className="text-t-secondary text-sm mb-4 line-clamp-2">{session.description}</p>
                <div className="flex items-center text-sm text-t-muted mb-4">
                  <span className="w-2 h-2 rounded-full bg-surface-hover mr-2" /> {session.location}
                </div>
                
                {/* Expandable details */}
                {expandedId === session.id ? (
                  <div className="mb-4 p-4 bg-surface-strong rounded-lg border border-border text-sm text-t-secondary space-y-2 animate-in fade-in">
                    <p><strong className="text-foreground">Type:</strong> {session.type}</p>
                    <p><strong className="text-foreground">Date:</strong> {new Date(session.date).toLocaleString()}</p>
                    <p><strong className="text-foreground">Location:</strong> {session.location}</p>
                    <p><strong className="text-foreground">Description:</strong> {session.description}</p>
                    <a 
                      href={`/attendance/${session.id}`} 
                      className="inline-block mt-2 px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold hover:bg-primary-hover transition-colors"
                    >
                      Mark Attendance
                    </a>
                  </div>
                ) : null}

                <button 
                  onClick={() => setExpandedId(expandedId === session.id ? null : session.id)}
                  className="w-full py-2.5 border border-border rounded-lg hover:bg-surface-hover text-foreground font-semibold transition-all"
                >
                  {expandedId === session.id ? "Hide Details" : "View Details"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
