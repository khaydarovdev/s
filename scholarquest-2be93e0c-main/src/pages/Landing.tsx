import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Logo } from "@/components/Logo";
import { ALUMNI } from "@/lib/alumni";
import { ArrowRight, BadgeCheck, Globe2, MessageSquare, Sparkles, Star, Quote } from "lucide-react";

const stats = [
  { value: "2,400+", label: "Verified scholarship alumni" },
  { value: "47", label: "Scholarships represented" },
  { value: "112", label: "Countries of origin" },
  { value: "94%", label: "Mentees recommend their mentor" },
];

const scholarships = [
  "Rhodes", "Fulbright", "Chevening", "Gates Cambridge", "Erasmus Mundus",
  "Schwarzman", "Knight-Hennessy", "DAAD", "MEXT", "Marshall",
  "MasterCard Foundation", "Mandela Rhodes",
];

const Landing = () => {
  const featured = ALUMNI.slice(0, 3);

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />

      {/* HERO */}
      <section className="relative overflow-hidden border-b border-border/60">
        <div className="absolute inset-0 grain" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4" />
        <div className="container max-w-7xl relative  py-[69px] lg:py-[69px] grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 border border-border bg-parchment rounded-full text-xs">
              <Sparkles className="w-3 h-3 text-gold" />
              <span className="font-medium">Now in private beta — 184 mentors onboarded</span>
            </div>
            <h1 className="mt-8 font-serif text-[clamp(2.75rem,6vw,5.25rem)] leading-[1.02] font-medium tracking-tight text-balance">
              The <em className="text-gold not-italic font-normal">LinkedIn</em> for the world's<br />
              hardest scholarships.
            </h1>
            <p className="mt-7 text-lg text-parchment/70 max-w-xl leading-relaxed text-pretty">
              Stop asking <em>"what scholarships exist?"</em>. Start asking{" "}
              <span className="text-ink font-medium">"who won this before me, and how can I learn from them?"</span>{" "}
              ScholarQuest connects you directly with verified Rhodes, Fulbright, Chevening and 40+ other alumni —
              for honest advice, essay edits, and 1:1 mentorship.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild size="lg" className="bg-ink text-parchment hover:bg-ink/90 h-12 px-7 text-sm rounded-sm">
                <Link to="/alumni">Browse alumni <ArrowRight className="ml-2 w-4 h-4" /></Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-7 text-sm rounded-sm border-ink/20">
                <Link to="/mentor">I'm an alum — apply to mentor</Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-xs text-parchment/70">
              <div className="flex -space-x-2">
                {ALUMNI.slice(0, 5).map(a => (
                  <img key={a.id} src={a.avatar} alt="" className="w-8 h-8 rounded-full border-2 border-parchment object-cover" />
                ))}
              </div>
              <span>Joined this week by alumni from Oxford, MIT, Stanford, Cambridge & TU München</span>
            </div>
          </div>

          {/* Hero card stack */}
          <div className="lg:col-span-5 relative h-[480px] hidden lg:block">
            <div className="absolute top-0 right-0 w-[340px] bg-card border border-border shadow-deep p-6 rounded-sm rotate-2">
              <div className="flex items-start gap-3">
                <img src={featured[0].avatar} className="w-14 h-14 rounded-full object-cover" alt="" />
                <div>
                  <div className="flex items-center gap-1.5">
                    <div className="font-serif font-semibold text-base">{featured[0].name}</div>
                    <BadgeCheck className="w-4 h-4 text-gold fill-gold/20" />
                  </div>
                  <div className="text-xs text-parchment/70">{featured[0].scholarshipShort} '22 · Oxford</div>
                </div>
              </div>
              <div className="mt-4 text-sm leading-relaxed text-ink/80">
                "Three rejection letters and 41 rewrites later, I walked through the Rad Cam as a Rhodes Scholar."
              </div>
              <div className="mt-5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1"><Star className="w-3 h-3 fill-gold text-gold" /><span className="font-medium">4.97</span><span className="text-parchment/70">· 184 sessions</span></div>
                <span className="text-gold font-medium">$110/hr</span>
              </div>
            </div>

            <div className="absolute top-32 left-0 w-[300px] bg-ink text-parchment border border-ink shadow-deep p-6 rounded-sm -rotate-3">
              <div className="eyebrow text-gold mb-3">Live mentorship</div>
              <div className="font-serif text-xl leading-snug">
                "I help LATAM applicants translate engineering minds into stories that breathe."
              </div>
              <div className="mt-5 flex items-center gap-3">
                <img src={featured[1].avatar} className="w-10 h-10 rounded-full object-cover" alt="" />
                <div className="text-sm">
                  <div className="font-medium">{featured[1].name}</div>
                  <div className="text-xs text-parchment/60">Fulbright '23 · MIT</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-8 w-[280px] bg-parchment-deep border border-border shadow-deep p-5 rounded-sm rotate-1">
              <div className="flex items-center justify-between mb-3">
                <div className="eyebrow text-parchment/70">Booking</div>
                <span className="text-xs text-success font-medium">● Available Thu</span>
              </div>
              <div className="text-sm font-medium">Mock Chevening interview</div>
              <div className="text-xs text-parchment/70 mt-1">with Priya Raman · 60 min</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="font-serif text-2xl">$120</span>
                <span className="text-xs text-parchment/70">flat</span>
              </div>
              <Button size="sm" className="w-full mt-3 bg-gold hover:bg-gold/90 text-ink rounded-sm">Book session</Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-border/60 bg-ink text-parchment">
        <div className="container max-w-7xl py-10 grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map(s => (
            <div key={s.label}>
              <div className="font-serif text-4xl md:text-5xl text-gold">{s.value}</div>
              <div className="text-xs uppercase tracking-[0.18em] text-parchment/60 mt-2">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Scholarships rail */}
      <section className="py-16 border-b border-border/60">
        <div className="container max-w-7xl">
          <div className="eyebrow text-parchment/70 text-center mb-8">Mentors from</div>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {scholarships.map(s => (
              <div key={s} className="font-serif text-lg md:text-xl text-ink/70 hover:text-ink transition-colors">{s}</div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 border-b border-border/60">
        <div className="container max-w-7xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="eyebrow text-gold mb-4">How ScholarQuest works</div>
              <h2 className="font-serif text-4xl md:text-5xl leading-tight">
                Three steps between you and someone who's been there.
              </h2>
              <p className="mt-6 text-parchment/70 leading-relaxed">
                Most scholarship guidance comes from people selling courses. Ours comes from people
                holding the certificate.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-px">
              {[
                {
                  n: "01",
                  title: "Search by scholarship, country, field, or language.",
                  body: "Every alum is verified — we check their award letter, university enrolment, and identity. No bots, no recruiters, no anonymous gurus."
                },
                {
                  n: "02",
                  title: "Read their story, then start free.",
                  body: "Every mentor offers free intros, document reviews, or templates. You'll know exactly who they are before any money changes hands."
                },
                {
                  n: "03",
                  title: "Book a paid 1:1 session when you're ready.",
                  body: "Mock interviews, end-to-end coaching, essay edits — pay per session or per project. ScholarQuest holds the payment until your session ends."
                },
              ].map(step => (
                <div key={step.n} className="grid grid-cols-[80px_1fr] gap-6 py-8 border-t border-border first:border-t-0">
                  <div className="font-mono text-sm text-gold pt-1">{step.n}</div>
                  <div>
                    <h3 className="font-serif text-2xl leading-snug">{step.title}</h3>
                    <p className="mt-3 text-parchment/70 leading-relaxed max-w-2xl">{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured mentors */}
      <section className="py-24 border-b border-border/60 bg-parchment-deep/40">
        <div className="container max-w-7xl">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="eyebrow text-gold mb-3">Featured mentors</div>
              <h2 className="font-serif text-4xl md:text-5xl">This week's most-booked alumni</h2>
            </div>
            <Button asChild variant="outline" className="hidden md:inline-flex rounded-sm border-ink/20">
              <Link to="/alumni">See all 184 mentors <ArrowRight className="ml-2 w-4 h-4" /></Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-px bg-border">
            {ALUMNI.slice(0, 3).map(a => (
              <Link key={a.id} to={`/alumni/${a.id}`} className="bg-card p-8 hover:bg-parchment transition-colors group">
                <div className="flex items-start justify-between">
                  <img src={a.avatar} className="w-16 h-16 rounded-full object-cover" alt="" />
                  <div className="flex items-center gap-1 text-xs"><Star className="w-3 h-3 fill-gold text-gold" /><span className="font-medium">{a.rating}</span></div>
                </div>
                <div className="mt-5 flex items-center gap-1.5">
                  <h3 className="font-serif text-xl">{a.name}</h3>
                  <BadgeCheck className="w-4 h-4 text-gold fill-gold/20" />
                </div>
                <div className="text-xs text-parchment/70 mt-1">{a.country}</div>
                <div className="mt-4 text-sm">
                  <span className="font-medium">{a.scholarshipShort} '{String(a.year).slice(2)}</span>
                  <span className="text-parchment/70"> · {a.university}</span>
                </div>
                <p className="mt-4 text-sm text-parchment/70 leading-relaxed line-clamp-3">{a.bio}</p>
                <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                  <div className="text-xs text-parchment/70">{a.sessions} sessions · {a.responseTime}</div>
                  <div className="text-sm font-medium text-gold">${a.hourlyRate}/hr →</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 border-b border-border/60">
        <div className="container max-w-4xl text-center">
          <Quote className="w-10 h-10 text-gold mx-auto mb-8" />
          <blockquote className="font-serif text-3xl md:text-4xl leading-snug text-balance">
            "I'd paid $1,800 for an admissions consultant who'd never won a single scholarship.
            Two free calls on ScholarQuest with actual Chevening alumni gave me more than the entire course."
          </blockquote>
          <div className="mt-10 flex items-center justify-center gap-4">
            <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120" className="w-12 h-12 rounded-full object-cover" alt="" />
            <div className="text-left">
              <div className="font-medium">Maya Patel</div>
              <div className="text-xs text-parchment/70">Chevening Scholar '25 · LSE</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-ink text-parchment py-24 relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl" />
        <div className="container max-w-5xl relative">
          <div className="grid md:grid-cols-[1fr_auto] items-end gap-10">
            <div>
              <Logo invert variant="mark" className="mb-8" />
              <h2 className="font-serif text-5xl md:text-6xl leading-[1.05] text-balance">
                Your future scholarship has<br />
                <em className="text-gold not-italic">a human face</em>. Go meet them.
              </h2>
            </div>
            <div className="flex flex-col gap-3">
              <Button asChild size="lg" className="bg-gold hover:bg-gold/90 text-ink h-12 px-8 rounded-sm">
                <Link to="/auth?mode=signup">Create free account</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-parchment/30 text-parchment hover:bg-parchment/10 h-12 px-8 rounded-sm">
                <Link to="/alumni">Explore as guest</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default Landing;
