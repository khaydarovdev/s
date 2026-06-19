import { Link } from "react-router-dom";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { useAuth } from "@/contexts/AuthContext";
import { ALUMNI } from "@/lib/alumni";
import { Button } from "@/components/ui/button";
import { BadgeCheck, Calendar, Clock, MessageSquare, Star, ArrowRight, Bookmark, FileText, Video } from "lucide-react";

const Dashboard = () => {
  const { user, profile } = useAuth();
  const name = profile?.full_name?.split(" ")[0] || user?.email?.split("@")[0] || "Scholar";

  const upcoming = [
    { alum: ALUMNI[0], type: "Mock Rhodes interview", when: "Thu · Feb 27 · 14:30", duration: "75 min", status: "Confirmed" },
    { alum: ALUMNI[4], type: "Free intro call", when: "Sat · Mar 1 · 10:00", duration: "20 min", status: "Confirmed" },
  ];

  const saved = ALUMNI.slice(1, 5);

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />
      <section className="border-b border-border bg-card">
        <div className="container max-w-7xl py-10">
          <div className="eyebrow text-gold mb-2">Your dashboard</div>
          <h1 className="font-serif text-4xl">Welcome back, {name}.</h1>
          <p className="text-muted-foreground mt-2">Two sessions ahead. Six saved mentors. Keep moving — the deadline is sooner than it looks.</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-7xl grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-12">
            {/* Upcoming */}
            <div>
              <div className="flex items-end justify-between mb-5">
                <h2 className="font-serif text-2xl">Upcoming sessions</h2>
                <Link to="/alumni" className="text-xs text-gold hover:underline">Book another →</Link>
              </div>
              <div className="space-y-px bg-border">
                {upcoming.map((u, i) => (
                  <div key={i} className="bg-card p-5 flex items-center gap-5">
                    <img src={u.alum.avatar} className="w-12 h-12 rounded-full object-cover" alt="" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <div className="font-medium">{u.alum.name}</div>
                        <BadgeCheck className="w-3.5 h-3.5 text-gold" />
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">{u.type} · {u.duration}</div>
                    </div>
                    <div className="text-right hidden sm:block">
                      <div className="text-sm font-medium">{u.when}</div>
                      <div className="text-xs text-success">● {u.status}</div>
                    </div>
                    <Button size="sm" className="bg-ink text-parchment hover:bg-ink/90 rounded-sm">
                      <Video className="w-3.5 h-3.5 mr-1.5" /> Join
                    </Button>
                  </div>
                ))}
              </div>
            </div>

            {/* Saved mentors */}
            <div>
              <div className="flex items-end justify-between mb-5">
                <h2 className="font-serif text-2xl">Saved mentors</h2>
                <Link to="/alumni" className="text-xs text-gold hover:underline">Explore all →</Link>
              </div>
              <div className="grid sm:grid-cols-2 gap-px bg-border">
                {saved.map(a => (
                  <Link key={a.id} to={`/alumni/${a.id}`} className="bg-card p-5 hover:bg-parchment transition-colors">
                    <div className="flex items-start gap-3">
                      <img src={a.avatar} className="w-12 h-12 rounded-full object-cover" alt="" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <div className="font-serif text-base">{a.name}</div>
                          <BadgeCheck className="w-3.5 h-3.5 text-gold" />
                        </div>
                        <div className="text-xs text-muted-foreground">{a.scholarshipShort} · {a.university}</div>
                      </div>
                      <Bookmark className="w-4 h-4 fill-gold text-gold" />
                    </div>
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-gold text-gold" />{a.rating}</span>
                      <span className="text-gold">${a.hourlyRate}/hr →</span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-ink text-parchment p-6 rounded-sm">
              <div className="eyebrow text-gold mb-3">Your application tracker</div>
              <div className="space-y-3 text-sm">
                {[
                  { name: "Rhodes Scholarship", due: "in 32 days", progress: 60 },
                  { name: "Chevening", due: "in 78 days", progress: 25 },
                ].map(app => (
                  <div key={app.name} className="border-b border-parchment/10 pb-3 last:border-0">
                    <div className="flex justify-between">
                      <span className="font-medium">{app.name}</span>
                      <span className="text-parchment/60 text-xs">{app.due}</span>
                    </div>
                    <div className="mt-2 h-1 bg-parchment/10 rounded-full overflow-hidden">
                      <div className="h-full bg-gold" style={{ width: `${app.progress}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-5 border-parchment/20 text-parchment hover:bg-parchment/10 rounded-sm">
                <FileText className="w-4 h-4 mr-2" /> Manage applications
              </Button>
            </div>

            <div className="bg-card border border-border p-6 rounded-sm">
              <div className="eyebrow text-muted-foreground mb-3">Messages</div>
              <div className="space-y-4">
                {ALUMNI.slice(0, 3).map(a => (
                  <div key={a.id} className="flex items-start gap-3">
                    <img src={a.avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{a.name}</div>
                      <div className="text-xs text-muted-foreground truncate">Sent you a draft annotation…</div>
                    </div>
                    <div className="text-[10px] text-muted-foreground">2h</div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4 rounded-sm border-ink/15">
                <MessageSquare className="w-4 h-4 mr-2" /> Open inbox
              </Button>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Dashboard;
