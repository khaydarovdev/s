import { Link, NavLink, useNavigate } from "react-router-dom";
import { Logo } from "./Logo";
import { Button } from "./ui/button";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/alumni", label: "Discover Alumni" },
  { to: "/scholarships", label: "Scholarships" },
  { to: "/mentor", label: "Become a Mentor" },
  { to: "/about", label: "About" },
];

export function SiteNav() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-parchment/85 backdrop-blur-md">
      <div className="container max-w-7xl flex items-center justify-between h-16">
        <Link to="/" className="flex items-center">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center gap-1">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  "px-3 py-2 text-sm font-medium transition-colors rounded-sm",
                  isActive ? "text-ink" : "text-muted-foreground hover:text-ink"
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          {user ? (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/dashboard")}>Dashboard</Button>
              <Button variant="outline" size="sm" onClick={async () => { await signOut(); navigate("/"); }}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => navigate("/auth")}>Sign in</Button>
              <Button size="sm" className="bg-ink text-parchment hover:bg-ink/90" onClick={() => navigate("/auth?mode=signup")}>
                Join ScholarQuest
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-ink text-parchment/80 mt-24">
      <div className="container max-w-7xl py-16 grid md:grid-cols-4 gap-12">
        <div className="md:col-span-2">
          <Logo invert />
          <p className="mt-6 max-w-sm text-sm text-parchment/60 leading-relaxed">
            The mentor network for the world's most competitive scholarships. Verified alumni, real conversations,
            applications that finally sound like you.
          </p>
        </div>
        <div>
          <div className="eyebrow text-parchment/50 mb-4">Platform</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/alumni" className="hover:text-gold">Browse alumni</Link></li>
            <li><Link to="/scholarships" className="hover:text-gold">Scholarships index</Link></li>
            <li><Link to="/mentor" className="hover:text-gold">Become a mentor</Link></li>
            <li><Link to="/pricing" className="hover:text-gold">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <div className="eyebrow text-parchment/50 mb-4">Company</div>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-gold">Our story</Link></li>
            <li><a href="#" className="hover:text-gold">Press kit</a></li>
            <li><a href="#" className="hover:text-gold">Trust & safety</a></li>
            <li><a href="#" className="hover:text-gold">Contact</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-parchment/10">
        <div className="container max-w-7xl py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-parchment/50">
          <div>© {new Date().getFullYear()} ScholarQuest. Built by scholars, for the next ones.</div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#" className="hover:text-gold">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
