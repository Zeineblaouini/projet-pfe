import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, Globe, LogIn, UserPlus, LayoutDashboard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";

const Header = () => {
  const { user, signOut } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Accueil", href: "#" },
    { label: "Concours", href: "#concours" },
    { label: "Comment ça marche", href: "#fonctionnalites" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 gradient-navy shadow-lg">
      {/* Top bar */}
      <div className="border-b border-primary/20">
        <div className="container mx-auto flex items-center justify-between px-4 py-1.5 text-xs text-primary-foreground/70">
          <span>République Tunisienne — Ministère de la Santé</span>
          <button className="flex items-center gap-1 hover:text-primary-foreground transition-colors">
            <Globe className="h-3 w-3" />
            <span>العربية</span>
          </button>
        </div>
      </div>

      {/* Main nav */}
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-display text-lg font-bold text-secondary-foreground">
            MS
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-semibold text-primary-foreground leading-tight">
              Portail des Concours
            </p>
            <p className="text-xs text-primary-foreground/60">Ministère de la Santé</p>
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors font-medium"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2">
          {user ? (
            <>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                  <LayoutDashboard className="mr-1.5 h-4 w-4" />
                  Mon espace
                </Button>
              </Link>
              <Button size="sm" className="bg-secondary hover:bg-teal-light text-secondary-foreground" onClick={() => signOut()}>
                <LogOut className="mr-1.5 h-4 w-4" />
                Déconnexion
              </Button>
            </>
          ) : (
            <>
              <Link to="/connexion">
                <Button variant="ghost" size="sm" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                  <LogIn className="mr-1.5 h-4 w-4" />
                  Connexion
                </Button>
              </Link>
              <Link to="/inscription">
                <Button size="sm" className="bg-secondary hover:bg-teal-light text-secondary-foreground">
                  <UserPlus className="mr-1.5 h-4 w-4" />
                  S'inscrire
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-primary-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-primary/20 bg-primary/95 backdrop-blur animate-fade-in">
          <nav className="container mx-auto flex flex-col gap-1 px-4 py-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="rounded-md px-3 py-2.5 text-sm text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-primary/20 pt-3">
              {user ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full justify-start text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                      <LayoutDashboard className="mr-1.5 h-4 w-4" />
                      Mon espace
                    </Button>
                  </Link>
                  <Button size="sm" className="justify-start bg-secondary hover:bg-teal-light text-secondary-foreground" onClick={() => { signOut(); setMobileOpen(false); }}>
                    <LogOut className="mr-1.5 h-4 w-4" />
                    Déconnexion
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/connexion" onClick={() => setMobileOpen(false)}>
                    <Button variant="ghost" size="sm" className="w-full justify-start text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
                      <LogIn className="mr-1.5 h-4 w-4" />
                      Connexion
                    </Button>
                  </Link>
                  <Link to="/inscription" onClick={() => setMobileOpen(false)}>
                    <Button size="sm" className="w-full justify-start bg-secondary hover:bg-teal-light text-secondary-foreground">
                      <UserPlus className="mr-1.5 h-4 w-4" />
                      S'inscrire
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
