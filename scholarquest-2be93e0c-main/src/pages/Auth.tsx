import { useState, useEffect } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/Logo";
import { toast } from "sonner";
import { ArrowLeft, BadgeCheck, GraduationCap, Sparkles, Quote } from "lucide-react";

const Auth = () => {
  const [params] = useSearchParams();
  const [mode, setMode] = useState<"signin" | "signup">(params.get("mode") === "signup" ? "signup" : "signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { if (user) navigate("/dashboard"); }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "signup") {
        await signUp(email, password, fullName);
        toast.success("Welcome to ScholarQuest. Check your email to verify.");
      } else {
        await signIn(email, password);
        toast.success("Welcome back.");
      }
    } catch (err: any) {
      toast.error(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-parchment text-ink">
      {/* Form side */}
      <div className="flex flex-col p-8 md:p-12">
        <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-ink mb-12">
          <ArrowLeft className="w-3.5 h-3.5" /> Back home
        </Link>
        <Link to="/"><Logo /></Link>

        <div className="flex-1 flex flex-col justify-center max-w-sm w-full mx-auto">
          <div className="eyebrow text-gold mb-3">{mode === "signup" ? "Join the network" : "Welcome back"}</div>
          <h1 className="font-serif text-4xl">
            {mode === "signup" ? "Meet the scholars who walked the path first." : "Sign in to ScholarQuest."}
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            {mode === "signup"
              ? "Free to browse. Free intros. Pay only when you book a 1:1 session."
              : "Pick up where you left off."}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            {mode === "signup" && (
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input id="name" required className="mt-1.5 rounded-sm" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your name" />
              </div>
            )}
            <div>
              <Label htmlFor="email">Email</Label>
              <Input id="email" required type="email" className="mt-1.5 rounded-sm" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input id="password" required type="password" className="mt-1.5 rounded-sm" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" minLength={6} />
            </div>
            <Button type="submit" disabled={loading} className="w-full bg-ink text-parchment hover:bg-ink/90 h-11 rounded-sm">
              {loading ? "..." : mode === "signup" ? "Create account" : "Sign in"}
            </Button>
          </form>

          <div className="mt-6 text-sm text-center text-muted-foreground">
            {mode === "signup" ? "Already have an account?" : "New to ScholarQuest?"}{" "}
            <button
              onClick={() => setMode(mode === "signup" ? "signin" : "signup")}
              className="text-ink font-medium underline-offset-4 hover:underline"
            >
              {mode === "signup" ? "Sign in" : "Create one"}
            </button>
          </div>
        </div>

        <div className="text-xs text-muted-foreground mt-12">
          By continuing you agree to our Terms & Privacy policy.
        </div>
      </div>

      {/* Editorial side */}
      <div className="hidden lg:flex bg-ink text-parchment relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-gold/15 rounded-full blur-3xl" />
        <div className="relative flex flex-col justify-between p-12 w-full">
          <Logo invert variant="mark" />

          <div className="max-w-md">
            <Quote className="w-8 h-8 text-gold mb-6" />
            <blockquote className="font-serif text-3xl leading-snug text-balance">
              "It's the difference between guessing what a Rhodes committee wants and asking
              someone who sat in that room."
            </blockquote>
            <div className="mt-8 flex items-center gap-3">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=120" className="w-12 h-12 rounded-full object-cover" alt="" />
              <div>
                <div className="font-medium flex items-center gap-1.5">Amara Okafor <BadgeCheck className="w-3.5 h-3.5 text-gold" /></div>
                <div className="text-xs text-parchment/60">Rhodes Scholar '22 · Oxford</div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 text-sm">
            {[
              { v: "2,400+", l: "verified alumni" },
              { v: "47", l: "scholarships" },
              { v: "4.95★", l: "avg rating" },
            ].map(s => (
              <div key={s.l}>
                <div className="font-serif text-2xl text-gold">{s.v}</div>
                <div className="text-xs text-parchment/60 mt-1">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
