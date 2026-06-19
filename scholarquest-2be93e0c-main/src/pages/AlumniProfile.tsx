import { Link, useParams, useNavigate } from "react-router-dom";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { ALUMNI } from "@/lib/alumni";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BadgeCheck, Star, MapPin, Clock, MessageSquare, Calendar, Sparkles, Check, ArrowRight, Globe2, GraduationCap } from "lucide-react";

const AlumniProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const alum = ALUMNI.find(a => a.id === id);

  if (!alum) {
    return (
      <div className="min-h-screen bg-parchment text-ink">
        <SiteNav />
        <div className="container max-w-3xl py-32 text-center">
          <h1 className="font-serif text-4xl">Mentor not found</h1>
          <Button asChild className="mt-6"><Link to="/alumni">Back to directory</Link></Button>
        </div>
      </div>
    );
  }

  const related = ALUMNI.filter(a => a.id !== alum.id && (a.scholarshipShort === alum.scholarshipShort || a.tags.some(t => alum.tags.includes(t)))).slice(0, 3);

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />

      {/* HERO */}
      <section className="border-b border-border bg-card relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gold/8 rounded-full blur-3xl" />
        <div className="container max-w-7xl py-12 relative">
          <Link to="/alumni" className="text-xs text-muted-foreground hover:text-ink inline-flex items-center gap-1 mb-8">
            ← Back to directory
          </Link>
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8 flex flex-col md:flex-row gap-6">
              <img src={alum.avatar} className="w-32 h-32 rounded-sm object-cover shadow-deep" alt="" />
              <div className="flex-1">
                <div className="eyebrow text-gold flex items-center gap-2">
                  <BadgeCheck className="w-3.5 h-3.5" /> Verified Alumnus
                </div>
                <h1 className="font-serif text-4xl md:text-5xl mt-2">{alum.name}</h1>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{alum.country}</span>
                  <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />Responds {alum.responseTime}</span>
                  <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 fill-gold text-gold" />{alum.rating} · {alum.sessions} sessions</span>
                </div>
                <div className="mt-6 p-5 bg-parchment-deep/60 border-l-2 border-gold">
                  <div className="flex items-baseline gap-3 flex-wrap">
                    <GraduationCap className="w-5 h-5 text-gold shrink-0 translate-y-1" />
                    <div>
                      <div className="font-serif text-xl">{alum.scholarship}</div>
                      <div className="text-sm text-muted-foreground mt-0.5">{alum.university} · Class of {alum.year}</div>
                      <div className="text-sm italic mt-1">{alum.field}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky booking card */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-ink text-parchment p-6 rounded-sm shadow-deep">
                <div className="eyebrow text-gold mb-1">1:1 Mentorship</div>
                <div className="flex items-baseline gap-2">
                  <span className="font-serif text-4xl">${alum.hourlyRate}</span>
                  <span className="text-sm text-parchment/60">/ hour</span>
                </div>
                <div className="mt-5 space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-parchment/80"><Check className="w-4 h-4 text-gold" />Free intro available</div>
                  <div className="flex items-center gap-2 text-parchment/80"><Check className="w-4 h-4 text-gold" />Payment held until session ends</div>
                  <div className="flex items-center gap-2 text-parchment/80"><Check className="w-4 h-4 text-gold" />Cancel up to 24h before</div>
                </div>
                <Button onClick={() => navigate(`/alumni/${alum.id}/book`)} className="w-full mt-6 bg-gold hover:bg-gold/90 text-ink h-11 rounded-sm">
                  <Calendar className="w-4 h-4 mr-2" /> Book a session
                </Button>
                <Button variant="outline" className="w-full mt-2 border-parchment/20 text-parchment hover:bg-parchment/10 h-11 rounded-sm">
                  <MessageSquare className="w-4 h-4 mr-2" /> Message {alum.name.split(" ")[0]}
                </Button>
                <div className="mt-5 pt-5 border-t border-parchment/10 text-xs text-parchment/60 leading-relaxed">
                  Sessions speak the language you book in. Languages offered:{" "}
                  <span className="text-parchment">{alum.languages.join(" · ")}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="py-16">
        <div className="container max-w-7xl grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-16">
            {/* About */}
            <div>
              <div className="eyebrow text-muted-foreground mb-3">About {alum.name.split(" ")[0]}</div>
              <h2 className="font-serif text-3xl mb-4">In their own words</h2>
              <p className="font-serif text-xl leading-relaxed text-ink/85 text-pretty">
                "{alum.bio}"
              </p>
            </div>

            {/* How they help */}
            <div>
              <div className="eyebrow text-muted-foreground mb-3">Specialties</div>
              <h2 className="font-serif text-3xl mb-6">How {alum.name.split(" ")[0]} can help</h2>
              <ul className="space-y-px bg-border">
                {alum.helps.map((h, i) => (
                  <li key={i} className="bg-card p-5 flex items-start gap-4">
                    <span className="font-mono text-xs text-gold mt-1">{String(i + 1).padStart(2, "0")}</span>
                    <span className="text-base">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <div className="eyebrow text-muted-foreground mb-3">Offerings</div>
              <h2 className="font-serif text-3xl mb-8">Free & premium services</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border p-6 rounded-sm">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl">Free for everyone</h3>
                    <Badge className="bg-success/10 text-success border-0 rounded-sm">Always free</Badge>
                  </div>
                  <ul className="space-y-3">
                    {alum.freeServices.map(s => (
                      <li key={s} className="flex items-start gap-2.5 text-sm">
                        <Check className="w-4 h-4 text-success shrink-0 mt-0.5" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full mt-6 rounded-sm border-ink/15">Request free intro</Button>
                </div>

                <div className="bg-ink text-parchment p-6 rounded-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-gold/15 rounded-full blur-2xl" />
                  <div className="flex items-center justify-between mb-4 relative">
                    <h3 className="font-serif text-xl">Premium packages</h3>
                    <Sparkles className="w-4 h-4 text-gold" />
                  </div>
                  <ul className="space-y-4 relative">
                    {alum.premiumServices.map(s => (
                      <li key={s.title} className="flex items-start justify-between gap-4 pb-3 border-b border-parchment/10 last:border-0">
                        <div>
                          <div className="text-sm font-medium">{s.title}</div>
                          <div className="text-xs text-parchment/60 mt-0.5">{s.duration}</div>
                        </div>
                        <div className="font-serif text-lg text-gold whitespace-nowrap">${s.price}</div>
                      </li>
                    ))}
                  </ul>
                  <Button onClick={() => navigate(`/alumni/${alum.id}/book`)} className="w-full mt-6 bg-gold hover:bg-gold/90 text-ink rounded-sm">
                    Book a package
                  </Button>
                </div>
              </div>
            </div>

            {/* Reviews */}
            <div>
              <div className="eyebrow text-muted-foreground mb-3">Mentee reviews</div>
              <h2 className="font-serif text-3xl mb-6">What previous mentees say</h2>
              <div className="space-y-px bg-border">
                {[
                  { name: "Aisha K.", sch: "Applied Rhodes '25", text: "She rewrote the framing of my entire personal statement in one call. Got shortlisted on my first attempt.", stars: 5 },
                  { name: "Mateo R.", sch: "Won Chevening '25", text: "Honest, surgical feedback. Told me which paragraphs were lying and which were singing. Worth every dollar.", stars: 5 },
                  { name: "Lena P.", sch: "Erasmus shortlist '25", text: "Free intro alone gave me a usable timeline. Booked the full package and never regretted it.", stars: 5 },
                ].map((r, i) => (
                  <div key={i} className="bg-card p-6">
                    <div className="flex items-center gap-2 mb-2">
                      {Array.from({ length: r.stars }).map((_, j) => (
                        <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-base leading-relaxed text-ink/85">"{r.text}"</p>
                    <div className="mt-3 text-xs text-muted-foreground">— {r.name}, {r.sch}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side meta */}
          <aside className="lg:col-span-4 space-y-8">
            <div className="bg-card border border-border p-6 rounded-sm">
              <div className="eyebrow text-muted-foreground mb-4">At a glance</div>
              <dl className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Scholarship</dt>
                  <dd className="font-medium text-right">{alum.scholarshipShort}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Cohort year</dt>
                  <dd className="font-medium">{alum.year}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">University</dt>
                  <dd className="font-medium text-right">{alum.university}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Field</dt>
                  <dd className="font-medium text-right">{alum.field}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">From → To</dt>
                  <dd className="font-medium">{alum.country}</dd>
                </div>
                <div className="flex justify-between items-start">
                  <dt className="text-muted-foreground">Languages</dt>
                  <dd className="font-medium text-right flex flex-wrap gap-1 justify-end">
                    {alum.languages.map(l => <span key={l}>{l}</span>).reduce((acc: any, el, i, arr) => acc.concat(i < arr.length - 1 ? [el, " · "] : [el]), [] as any)}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="bg-card border border-border p-6 rounded-sm">
              <Globe2 className="w-5 h-5 text-gold mb-3" />
              <div className="font-serif text-lg leading-snug">Languages for sessions</div>
              <p className="mt-2 text-xs text-muted-foreground">
                English is always available. Other languages may be reserved for premium tiers or specific session types.
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {alum.languages.map((l, i) => (
                  <span key={l} className={`text-xs px-2 py-1 rounded-sm border ${i === 0 ? "border-success/30 bg-success/10 text-success" : "border-border bg-parchment text-ink/70"}`}>
                    {l}{i === 0 && " · always free"}{i > 0 && " · premium"}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-16 border-t border-border bg-parchment-deep/40">
          <div className="container max-w-7xl">
            <h2 className="font-serif text-3xl mb-8">Other alumni you might learn from</h2>
            <div className="grid md:grid-cols-3 gap-px bg-border">
              {related.map(a => (
                <Link key={a.id} to={`/alumni/${a.id}`} className="bg-card p-6 hover:bg-parchment transition-colors">
                  <div className="flex items-start gap-3">
                    <img src={a.avatar} className="w-12 h-12 rounded-full object-cover" alt="" />
                    <div className="min-w-0">
                      <div className="font-serif text-base flex items-center gap-1">{a.name}<BadgeCheck className="w-3 h-3 text-gold" /></div>
                      <div className="text-xs text-muted-foreground">{a.scholarshipShort} · {a.university}</div>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground line-clamp-2">{a.bio}</p>
                  <div className="mt-3 flex justify-between text-xs">
                    <span className="text-muted-foreground">${a.hourlyRate}/hr</span>
                    <span className="text-gold inline-flex items-center gap-1">View <ArrowRight className="w-3 h-3" /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
};

export default AlumniProfile;
