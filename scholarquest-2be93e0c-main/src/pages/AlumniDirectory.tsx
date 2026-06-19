import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { ALUMNI, SCHOLARSHIPS, LANGUAGES } from "@/lib/alumni";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BadgeCheck, Search, Star, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const AlumniDirectory = () => {
  const [q, setQ] = useState("");
  const [scholarship, setScholarship] = useState<string | null>(null);
  const [language, setLanguage] = useState<string | null>(null);
  const [sort, setSort] = useState<"top" | "price-low" | "price-high" | "new">("top");

  const filtered = useMemo(() => {
    let list = ALUMNI.filter(a => {
      if (q && !`${a.name} ${a.scholarship} ${a.university} ${a.field} ${a.country}`.toLowerCase().includes(q.toLowerCase())) return false;
      if (scholarship && a.scholarshipShort !== scholarship) return false;
      if (language && !a.languages.includes(language)) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sort === "price-low") return a.hourlyRate - b.hourlyRate;
      if (sort === "price-high") return b.hourlyRate - a.hourlyRate;
      if (sort === "new") return b.year - a.year;
      return b.sessions - a.sessions;
    });
    return list;
  }, [q, scholarship, language, sort]);

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />

      {/* Header */}
      <section className="border-b border-border bg-card">
        <div className="container max-w-7xl py-12">
          <div className="eyebrow text-gold mb-3">Directory · {ALUMNI.length} verified alumni shown of 2,400+</div>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight max-w-2xl">
            Find the person who won the scholarship you're chasing.
          </h1>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Every mentor below has provided proof of award and identity. Click a profile to read their story,
            see what they offer for free, and book a paid 1:1 session.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="border-b border-border sticky top-16 bg-parchment/95 backdrop-blur z-30">
        <div className="container max-w-7xl py-4 flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[240px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              value={q}
              onChange={e => setQ(e.target.value)}
              placeholder="Search by name, scholarship, university…"
              className="pl-9 rounded-sm bg-parchment border-border"
            />
          </div>
          <select
            value={scholarship ?? ""}
            onChange={e => setScholarship(e.target.value || null)}
            className="h-10 px-3 rounded-sm bg-parchment border border-border text-sm"
          >
            <option value="">All scholarships</option>
            {SCHOLARSHIPS.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
          <select
            value={language ?? ""}
            onChange={e => setLanguage(e.target.value || null)}
            className="h-10 px-3 rounded-sm bg-parchment border border-border text-sm"
          >
            <option value="">Any language</option>
            {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
          </select>
          <select
            value={sort}
            onChange={e => setSort(e.target.value as typeof sort)}
            className="h-10 px-3 rounded-sm bg-parchment border border-border text-sm ml-auto"
          >
            <option value="top">Most booked</option>
            <option value="new">Most recent cohort</option>
            <option value="price-low">Lowest hourly</option>
            <option value="price-high">Highest hourly</option>
          </select>
        </div>
      </section>

      {/* Results */}
      <section className="py-12">
        <div className="container max-w-7xl">
          <div className="text-sm text-muted-foreground mb-6">{filtered.length} mentor{filtered.length === 1 ? "" : "s"} match</div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {filtered.map(a => (
              <Link
                key={a.id}
                to={`/alumni/${a.id}`}
                className="bg-card p-7 hover:bg-parchment transition-colors group block"
              >
                <div className="flex items-start gap-4">
                  <img src={a.avatar} className="w-16 h-16 rounded-full object-cover ring-2 ring-parchment shadow-editorial" alt="" />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-serif text-lg truncate">{a.name}</h3>
                      {a.verified && <BadgeCheck className="w-4 h-4 text-gold fill-gold/20 shrink-0" />}
                    </div>
                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" /> {a.country}
                    </div>
                  </div>
                </div>

                <div className="mt-5 pb-4 border-b border-border">
                  <div className="font-medium text-sm">{a.scholarship}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{a.university} · '{String(a.year).slice(2)}</div>
                  <div className="text-xs text-muted-foreground italic mt-1">{a.field}</div>
                </div>

                <p className="mt-4 text-sm text-muted-foreground line-clamp-3 leading-relaxed">{a.bio}</p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {a.languages.slice(0, 4).map(l => (
                    <span key={l} className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 bg-parchment-deep text-ink/70 rounded-sm">
                      {l}
                    </span>
                  ))}
                </div>

                <div className="mt-5 pt-4 border-t border-border flex items-center justify-between text-xs">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-gold text-gold" /><span className="font-medium text-ink">{a.rating}</span></span>
                    <span className="text-muted-foreground">{a.sessions} sessions</span>
                    <span className="text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />{a.responseTime}</span>
                  </div>
                  <span className="font-serif text-base text-gold">${a.hourlyRate}<span className="text-xs text-muted-foreground">/hr</span></span>
                </div>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-24 text-muted-foreground">
              No mentors match. Try removing a filter.
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default AlumniDirectory;
