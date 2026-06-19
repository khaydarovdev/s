import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { ALUMNI } from "@/lib/alumni";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { BadgeCheck, Check, Calendar, Clock, ShieldCheck, CreditCard, Lock } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const TIME_SLOTS = ["09:00", "10:30", "13:00", "14:30", "16:00", "17:30"];

function getNextDays(n: number) {
  return Array.from({ length: n }).map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return d;
  });
}

const BookSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const alum = ALUMNI.find(a => a.id === id);

  type SessionType = { id: string; title: string; duration: string; price: number; free?: boolean; premium?: boolean };
  const sessionTypes: SessionType[] = alum ? [
    { id: "intro", title: "Free intro call", duration: "15 min", price: 0, free: true },
    { id: "qa", title: "1:1 Q&A session", duration: "60 min", price: alum.hourlyRate },
    ...alum.premiumServices.map((s, i) => ({ id: `pkg-${i}`, title: s.title, duration: s.duration, price: s.price, premium: true })),
  ] : [];

  const [type, setType] = useState(sessionTypes[1]?.id ?? "");
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [language, setLanguage] = useState(alum?.languages[0] ?? "English");
  const [notes, setNotes] = useState("");
  const [step, setStep] = useState<1 | 2 | 3>(1);

  if (!alum) return null;

  const selected = sessionTypes.find(s => s.id === type)!;
  const days = getNextDays(7);

  const canContinue1 = !!type;
  const canContinue2 = !!day && !!slot;

  const handleConfirm = () => {
    toast.success("Session booked — confirmation sent to your inbox.");
    setTimeout(() => navigate("/dashboard"), 1200);
  };

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />

      <section className="border-b border-border bg-card">
        <div className="container max-w-6xl py-8">
          <Link to={`/alumni/${alum.id}`} className="text-xs text-muted-foreground hover:text-ink">← Back to profile</Link>
          <div className="mt-4 flex items-center gap-4">
            <img src={alum.avatar} className="w-14 h-14 rounded-full object-cover" alt="" />
            <div>
              <div className="eyebrow text-gold">Book a session</div>
              <h1 className="font-serif text-3xl mt-0.5 flex items-center gap-2">
                with {alum.name} <BadgeCheck className="w-5 h-5 text-gold fill-gold/20" />
              </h1>
            </div>
          </div>
          {/* Stepper */}
          <div className="mt-8 flex items-center gap-4 text-xs">
            {[
              { n: 1, label: "Session type" },
              { n: 2, label: "Date & time" },
              { n: 3, label: "Confirm & pay" },
            ].map((s, i, arr) => (
              <div key={s.n} className="flex items-center gap-4 flex-1">
                <div className={cn("flex items-center gap-2", step >= s.n ? "text-ink" : "text-muted-foreground")}>
                  <div className={cn(
                    "w-6 h-6 rounded-full font-mono flex items-center justify-center text-[10px] border",
                    step > s.n ? "bg-gold text-ink border-gold" : step === s.n ? "bg-ink text-parchment border-ink" : "border-border bg-parchment"
                  )}>
                    {step > s.n ? <Check className="w-3 h-3" /> : s.n}
                  </div>
                  <span className="font-medium uppercase tracking-wider">{s.label}</span>
                </div>
                {i < arr.length - 1 && <div className="flex-1 h-px bg-border" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-6xl grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="bg-card border border-border p-8 rounded-sm">
                <h2 className="font-serif text-2xl mb-6">Choose a session type</h2>
                <div className="space-y-3">
                  {sessionTypes.map(s => (
                    <button
                      key={s.id}
                      onClick={() => setType(s.id)}
                      className={cn(
                        "w-full text-left p-5 border rounded-sm transition-all",
                        type === s.id ? "border-gold bg-gold/5 shadow-editorial" : "border-border hover:border-ink/30"
                      )}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <div className="font-medium">{s.title}</div>
                            {s.free && <span className="text-[10px] bg-success/10 text-success px-1.5 py-0.5 rounded-sm uppercase tracking-wider">Free</span>}
                            {s.premium && <span className="text-[10px] bg-gold/15 text-gold px-1.5 py-0.5 rounded-sm uppercase tracking-wider">Premium</span>}
                          </div>
                          <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1.5">
                            <Clock className="w-3 h-3" /> {s.duration}
                          </div>
                        </div>
                        <div className="font-serif text-xl text-gold whitespace-nowrap">
                          {s.price === 0 ? "Free" : `$${s.price}`}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-8 flex justify-end">
                  <Button disabled={!canContinue1} onClick={() => setStep(2)} className="bg-ink text-parchment hover:bg-ink/90 rounded-sm">
                    Continue →
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="bg-card border border-border p-8 rounded-sm">
                <h2 className="font-serif text-2xl mb-2">Pick a date</h2>
                <p className="text-sm text-muted-foreground mb-6">Times shown in your local timezone.</p>
                <div className="grid grid-cols-7 gap-2">
                  {days.map(d => {
                    const sel = day && d.toDateString() === day.toDateString();
                    return (
                      <button
                        key={d.toISOString()}
                        onClick={() => { setDay(d); setSlot(null); }}
                        className={cn(
                          "p-3 rounded-sm border text-center transition",
                          sel ? "bg-ink text-parchment border-ink" : "border-border hover:border-ink/30 bg-parchment"
                        )}
                      >
                        <div className="text-[10px] uppercase tracking-wider opacity-70">
                          {d.toLocaleDateString(undefined, { weekday: "short" })}
                        </div>
                        <div className="font-serif text-xl mt-1">{d.getDate()}</div>
                        <div className="text-[10px] opacity-60">{d.toLocaleDateString(undefined, { month: "short" })}</div>
                      </button>
                    );
                  })}
                </div>

                {day && (
                  <>
                    <h3 className="font-serif text-xl mt-10 mb-4">Available times</h3>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {TIME_SLOTS.map(t => (
                        <button
                          key={t}
                          onClick={() => setSlot(t)}
                          className={cn(
                            "py-2.5 rounded-sm border text-sm font-medium transition",
                            slot === t ? "bg-gold text-ink border-gold" : "border-border hover:border-ink/30 bg-parchment"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </>
                )}

                <div className="mt-6">
                  <Label className="text-xs uppercase tracking-wider text-muted-foreground">Session language</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {alum.languages.map(l => (
                      <button
                        key={l}
                        onClick={() => setLanguage(l)}
                        className={cn(
                          "px-3 py-1.5 text-xs rounded-sm border",
                          language === l ? "border-ink bg-ink text-parchment" : "border-border bg-parchment"
                        )}
                      >
                        {l}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(1)}>← Back</Button>
                  <Button disabled={!canContinue2} onClick={() => setStep(3)} className="bg-ink text-parchment hover:bg-ink/90 rounded-sm">
                    Continue →
                  </Button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="bg-card border border-border p-8 rounded-sm">
                <h2 className="font-serif text-2xl mb-6">Confirm & pay</h2>

                <div className="space-y-4">
                  <div>
                    <Label htmlFor="goal" className="text-xs uppercase tracking-wider text-muted-foreground">What do you want to get out of this session?</Label>
                    <Textarea
                      id="goal"
                      value={notes}
                      onChange={e => setNotes(e.target.value)}
                      placeholder="e.g. I'm 4 weeks from the Rhodes deadline and want a brutal read of my personal statement…"
                      className="mt-2 rounded-sm bg-parchment min-h-[120px]"
                    />
                  </div>

                  {selected.price > 0 && (
                    <div className="mt-6 p-5 border border-border rounded-sm bg-parchment">
                      <div className="eyebrow text-muted-foreground mb-3 flex items-center gap-2">
                        <CreditCard className="w-3.5 h-3.5" /> Payment
                      </div>
                      <div className="space-y-3">
                        <Input placeholder="Card number — 4242 4242 4242 4242" className="rounded-sm" />
                        <div className="grid grid-cols-2 gap-3">
                          <Input placeholder="MM / YY" className="rounded-sm" />
                          <Input placeholder="CVC" className="rounded-sm" />
                        </div>
                      </div>
                      <div className="mt-4 text-xs text-muted-foreground flex items-center gap-1.5">
                        <Lock className="w-3 h-3" /> Stripe-protected · Held in escrow until session ends · Demo prototype, no charge
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-8 flex justify-between">
                  <Button variant="ghost" onClick={() => setStep(2)}>← Back</Button>
                  <Button onClick={handleConfirm} className="bg-gold hover:bg-gold/90 text-ink rounded-sm h-11 px-8">
                    {selected.price === 0 ? "Confirm free intro" : `Pay $${selected.price} & confirm`}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <aside className="lg:sticky lg:top-24 h-fit">
            <div className="bg-ink text-parchment p-6 rounded-sm">
              <div className="eyebrow text-gold mb-4">Order summary</div>
              <div className="flex items-center gap-3 pb-4 border-b border-parchment/10">
                <img src={alum.avatar} className="w-12 h-12 rounded-full object-cover" alt="" />
                <div>
                  <div className="font-medium text-sm">{alum.name}</div>
                  <div className="text-xs text-parchment/60">{alum.scholarshipShort} · {alum.university}</div>
                </div>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-parchment/60">Session</dt><dd className="text-right max-w-[60%]">{selected.title}</dd></div>
                <div className="flex justify-between"><dt className="text-parchment/60">Duration</dt><dd>{selected.duration}</dd></div>
                {day && <div className="flex justify-between"><dt className="text-parchment/60">Date</dt><dd>{day.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}</dd></div>}
                {slot && <div className="flex justify-between"><dt className="text-parchment/60">Time</dt><dd>{slot}</dd></div>}
                <div className="flex justify-between"><dt className="text-parchment/60">Language</dt><dd>{language}</dd></div>
              </dl>
              <div className="mt-5 pt-5 border-t border-parchment/10 flex justify-between items-baseline">
                <div className="text-sm text-parchment/60">Total</div>
                <div className="font-serif text-3xl text-gold">{selected.price === 0 ? "Free" : `$${selected.price}`}</div>
              </div>
              <div className="mt-5 flex items-start gap-2 text-xs text-parchment/60">
                <ShieldCheck className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                Money-back guarantee if session doesn't happen.
              </div>
            </div>
          </aside>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default BookSession;
