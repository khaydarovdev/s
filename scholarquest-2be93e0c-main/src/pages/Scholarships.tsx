import { Link } from "react-router-dom";
import { SiteNav, SiteFooter } from "@/components/SiteNav";
import { ALUMNI } from "@/lib/alumni";
import { ArrowRight } from "lucide-react";

const SCHOLARSHIP_INFO = [
  { name: "Rhodes Scholarship", country: "UK", deadline: "October", award: "Full tuition + £18,180/yr", desc: "Postgraduate study at Oxford for exceptional young leaders." },
  { name: "Fulbright Foreign Student Program", country: "USA", deadline: "Varies by country", award: "Full tuition + living", desc: "Graduate study or research in the United States." },
  { name: "Chevening Scholarship", country: "UK", deadline: "November", award: "Full UK masters + stipend", desc: "UK Government's global scholarship for future leaders." },
  { name: "Gates Cambridge", country: "UK", deadline: "December / January", award: "Full Cambridge funding", desc: "Outstanding international students at the University of Cambridge." },
  { name: "Erasmus Mundus Joint Masters", country: "EU", deadline: "January", award: "Tuition + €1,400/mo", desc: "Multi-country masters across European universities." },
  { name: "Schwarzman Scholars", country: "China", deadline: "September", award: "Full Tsinghua MA", desc: "Future global leaders at Tsinghua University, Beijing." },
  { name: "Knight-Hennessy Scholars", country: "USA", deadline: "October", award: "Up to 3 years at Stanford", desc: "Graduate study across any Stanford program." },
  { name: "DAAD", country: "Germany", deadline: "October–November", award: "€934/mo + tuition", desc: "Germany's national academic exchange service scholarships." },
  { name: "MEXT Scholarship", country: "Japan", deadline: "May / July", award: "Full tuition + ¥143k/mo", desc: "Japanese government scholarships for international students." },
  { name: "Marshall Scholarship", country: "UK", deadline: "September", award: "Full UK postgrad funding", desc: "Top American students for postgraduate study in the UK." },
  { name: "MasterCard Foundation Scholars", country: "Multiple", deadline: "Varies", award: "Full funding + leadership", desc: "African undergraduates with potential to lead change." },
  { name: "Mandela Rhodes Scholarship", country: "South Africa", deadline: "April", award: "Full postgraduate funding", desc: "African leaders pursuing postgraduate study in South Africa." },
];

const Scholarships = () => {
  const mentorCount = (name: string) => ALUMNI.filter(a => a.scholarship.includes(name) || a.scholarshipShort === name.split(" ")[0]).length;

  return (
    <div className="min-h-screen bg-parchment text-ink">
      <SiteNav />
      <section className="border-b border-border bg-card">
        <div className="container max-w-7xl py-14">
          <div className="eyebrow text-gold mb-3">Scholarships index</div>
          <h1 className="font-serif text-5xl max-w-3xl">Every scholarship we cover. Every alumnus you can reach.</h1>
          <p className="text-muted-foreground mt-4 max-w-2xl">
            Click any scholarship to meet the alumni who've won it. We're adding two new scholarships every month based on community demand.
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-7xl grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {SCHOLARSHIP_INFO.map(s => {
            const count = mentorCount(s.name);
            return (
              <Link to="/alumni" key={s.name} className="bg-card p-7 hover:bg-parchment transition-colors group">
                <div className="flex justify-between items-start mb-4">
                  <div className="eyebrow text-muted-foreground">{s.country}</div>
                  <div className="text-xs text-gold font-medium">{count} mentor{count === 1 ? "" : "s"}</div>
                </div>
                <h3 className="font-serif text-2xl leading-snug">{s.name}</h3>
                <p className="text-sm text-muted-foreground mt-3 leading-relaxed">{s.desc}</p>
                <div className="mt-5 pt-4 border-t border-border space-y-1.5 text-xs">
                  <div className="flex justify-between"><span className="text-muted-foreground">Award</span><span className="font-medium">{s.award}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Deadline</span><span className="font-medium">{s.deadline}</span></div>
                </div>
                <div className="mt-5 text-sm text-gold inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                  Meet alumni <ArrowRight className="w-3 h-3" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
      <SiteFooter />
    </div>
  );
};

export default Scholarships;
