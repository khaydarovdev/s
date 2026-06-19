import { Link } from "react-router-dom";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";

const About = () => {
  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />

      <section className="border-b border-border bg-card">
        <div className="container max-w-4xl py-20">
          <div className="eyebrow text-gold mb-4">About ScholarQuest</div>
          <h1 className="font-serif text-5xl md:text-6xl leading-tight">
            The platform we wished existed when we were applying.
          </h1>
        </div>
      </section>

      <article className="py-20 container max-w-3xl">
        <div className="prose-content space-y-8 font-serif text-xl leading-relaxed text-ink/85">
          <p>
            We were three students from three continents — Lagos, São Paulo, Hanoi — and we'd all spent
            money on scholarship "consultants" who'd never won a single award. We'd all paid for courses
            recorded in 2017. We'd all DM'd alumni on LinkedIn hoping for a reply that rarely came.
          </p>
          <p>
            The advice we eventually got, the advice that <em className="text-gold not-italic">actually moved the needle</em>, came
            from one place: a friend of a friend who'd won the scholarship before us, who took a coffee
            with us and was brutally honest for 45 minutes.
          </p>
          <p>
            That coffee was the product. We built the platform around it.
          </p>
        </div>

        <div className="mt-16 grid sm:grid-cols-3 gap-px bg-border">
          {[
            { v: "2024", l: "Founded" },
            { v: "3", l: "Founders" },
            { v: "112", l: "Countries served" },
          ].map(s => (
            <div key={s.l} className="bg-card p-8 text-center">
              <div className="font-serif text-4xl text-gold">{s.v}</div>
              <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground mt-2">{s.l}</div>
            </div>
          ))}
        </div>
      </article>

      <section className="bg-ink text-parchment py-20">
        <div className="container max-w-4xl text-center">
          <Logo invert variant="mark" className="mx-auto" />
          <h2 className="font-serif text-4xl md:text-5xl mt-8">Built by scholars, for the next ones.</h2>
          <p className="mt-5 text-parchment/70 max-w-xl mx-auto">
            If you've won a major scholarship and you remember how lonely the application felt, we'd love to have you on the platform.
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <Button asChild className="bg-gold hover:bg-gold/90 text-ink rounded-sm h-12 px-8">
              <Link to="/mentor">Become a mentor</Link>
            </Button>
            <Button asChild variant="outline" className="border-parchment/30 text-parchment hover:bg-parchment/10 rounded-sm h-12 px-8">
              <Link to="/alumni">Browse alumni</Link>
            </Button>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
};

export default About;
