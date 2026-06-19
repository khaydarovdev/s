import { useState } from "react";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { BadgeCheck, Check, Sparkles, DollarSign, Globe2, Upload } from "lucide-react";
import { toast } from "sonner";

const BecomeMentor = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success("Application received — our team will verify within 48h.");
  };

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />

      <section className="relative overflow-hidden border-b border-border bg-ink text-parchment">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl" />
        <div className="container max-w-7xl py-20 grid lg:grid-cols-2 gap-12 items-center relative">
          <div>
            <div className="eyebrow text-gold mb-4">For verified alumni</div>
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.05]">
              Get paid for the advice you've been giving for free.
            </h1>
            <p className="mt-6 text-lg text-parchment/70 max-w-xl">
              You've already replied to a dozen DMs this month from students chasing your scholarship.
              ScholarQuest gives you the tools, scheduling, payments, and protection to do it professionally.
            </p>
            <div className="mt-8 flex flex-wrap gap-6 text-sm">
              {["You set the rates", "Keep 85% of every booking", "Free intro calls grow your reach", "Verified-only marketplace"].map(b => (
                <div key={b} className="flex items-center gap-2 text-parchment/85">
                  <Check className="w-4 h-4 text-gold" /> {b}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { v: "$2,400", l: "avg / mo top earners" },
              { v: "85%", l: "you keep" },
              { v: "48h", l: "verification" },
              { v: "184", l: "active mentors" },
              { v: "94%", l: "5★ reviews" },
              { v: "47", l: "scholarships" },
            ].map(s => (
              <div key={s.l} className="p-5 border border-parchment/15 rounded-sm bg-parchment/5 backdrop-blur">
                <div className="font-serif text-2xl text-gold">{s.v}</div>
                <div className="text-xs text-parchment/60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 border-b border-border">
        <div className="container max-w-7xl grid lg:grid-cols-3 gap-12">
          {[
            { icon: BadgeCheck, t: "Apply & get verified", d: "Upload your award letter and university ID. Our team verifies in under 48 hours." },
            { icon: Sparkles, t: "Build your profile", d: "Tell your story. List free help and premium packages. Set hourly rate and languages." },
            { icon: DollarSign, t: "Get paid, weekly", d: "ScholarQuest handles scheduling, payments, refunds, and disputes. You focus on mentoring." },
          ].map(({ icon: Icon, t, d }) => (
            <div key={t}>
              <div className="w-12 h-12 rounded-sm bg-gold/15 flex items-center justify-center mb-4">
                <Icon className="w-5 h-5 text-gold" />
              </div>
              <h3 className="font-serif text-2xl">{t}</h3>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Application form */}
      <section className="py-20">
        <div className="container max-w-3xl">
          <div className="eyebrow text-gold mb-3">Apply to mentor</div>
          <h2 className="font-serif text-4xl mb-2">Tell us about your scholarship.</h2>
          <p className="text-muted-foreground mb-10">We review every application personally. Verification typically takes 24–48 hours.</p>

          {submitted ? (
            <div className="bg-card border border-border p-10 rounded-sm text-center">
              <div className="w-14 h-14 mx-auto rounded-full bg-success/10 flex items-center justify-center">
                <Check className="w-7 h-7 text-success" />
              </div>
              <h3 className="font-serif text-2xl mt-5">Application received</h3>
              <p className="text-muted-foreground mt-2 max-w-md mx-auto">
                Thanks. Our verification team will review your award letter and reach out within 48 hours.
                Watch your inbox.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-card border border-border p-8 rounded-sm space-y-6">
              <div className="grid sm:grid-cols-2 gap-5">
                <div><Label>Full name</Label><Input className="mt-1.5 rounded-sm" placeholder="e.g. Amara Okafor" required /></div>
                <div><Label>Email</Label><Input className="mt-1.5 rounded-sm" type="email" placeholder="you@university.edu" required /></div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label>Scholarship</Label>
                  <Input className="mt-1.5 rounded-sm" placeholder="e.g. Rhodes Scholarship" required />
                </div>
                <div>
                  <Label>Cohort year</Label>
                  <Input className="mt-1.5 rounded-sm" type="number" placeholder="2024" required />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div><Label>University</Label><Input className="mt-1.5 rounded-sm" placeholder="e.g. University of Oxford" required /></div>
                <div><Label>Field of study</Label><Input className="mt-1.5 rounded-sm" placeholder="e.g. MSc Economics" required /></div>
              </div>
              <div>
                <Label>Languages you can mentor in</Label>
                <Input className="mt-1.5 rounded-sm" placeholder="English, Spanish, Hindi…" required />
                <p className="text-xs text-muted-foreground mt-1.5">English required. Additional languages can be premium-only if you prefer.</p>
              </div>
              <div>
                <Label>In your own words: how would you help applicants?</Label>
                <Textarea
                  className="mt-1.5 rounded-sm min-h-[140px]"
                  placeholder="What did you wish someone told you before you applied? What patterns do you see in weak applications?"
                  required
                />
              </div>
              <div>
                <Label>Proof of award</Label>
                <div className="mt-1.5 border border-dashed border-border rounded-sm p-8 text-center bg-parchment">
                  <Upload className="w-6 h-6 mx-auto text-muted-foreground" />
                  <div className="mt-2 text-sm">Upload award letter, acceptance email, or scholarship contract</div>
                  <div className="text-xs text-muted-foreground mt-1">PDF or image · Will be reviewed privately by our verification team</div>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <Label>Desired hourly rate (USD)</Label>
                  <Input className="mt-1.5 rounded-sm" type="number" placeholder="100" required />
                </div>
                <div>
                  <Label>What you want to charge for premium packages</Label>
                  <Input className="mt-1.5 rounded-sm" placeholder="e.g. essay edit $120, mock $150" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-ink text-parchment hover:bg-ink/90 h-12 rounded-sm">
                Submit application
              </Button>
              <p className="text-xs text-muted-foreground text-center">By applying, you agree to our mentor terms & verification policy.</p>
            </form>
          )}
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default BecomeMentor;
