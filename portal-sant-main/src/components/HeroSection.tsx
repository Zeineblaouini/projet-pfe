import { ArrowRight, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img src={heroBg} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 gradient-hero opacity-90" />
      </div>

      <div className="relative container mx-auto px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-secondary/20 px-4 py-1.5 text-sm text-primary-foreground/90 backdrop-blur-sm border border-secondary/30 animate-fade-in">
            <Zap className="h-4 w-4 text-secondary" />
            Plateforme automatisée par Intelligence Artificielle
          </div>

          <h1 className="mb-6 text-4xl font-bold leading-tight text-primary-foreground md:text-5xl lg:text-6xl animate-fade-in-up font-display">
            Portail National des Concours de Recrutement
          </h1>

          <p className="mb-8 max-w-2xl text-lg text-primary-foreground/75 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.15s" }}>
            Ministère de la Santé — République Tunisienne. Candidatez en ligne aux concours de recrutement des personnels médicaux, paramédicaux et administratifs en toute transparence.
          </p>

          <div className="flex flex-wrap gap-3 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Button size="lg" className="bg-secondary hover:bg-teal-light text-secondary-foreground font-semibold shadow-lg">
              Consulter les concours
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 backdrop-blur-sm">
              <Shield className="mr-2 h-4 w-4" />
              Espace candidat
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 25C840 30 960 30 1080 25C1200 20 1320 10 1380 5L1440 0V60H0Z" fill="hsl(210, 20%, 98%)" />
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
