import { Brain, FileCheck, BarChart3, Bell, ShieldCheck, Clock } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "IA & Automatisation",
    description: "Extraction intelligente des données, vérification automatique des dossiers et calcul des scores par intelligence artificielle.",
  },
  {
    icon: FileCheck,
    title: "Candidature 100% en ligne",
    description: "Déposez vos dossiers et pièces justificatives en quelques clics, sans déplacement physique.",
  },
  {
    icon: Clock,
    title: "Traitement accéléré",
    description: "Réduction des délais de traitement de plusieurs mois à quelques semaines grâce à l'automatisation.",
  },
  {
    icon: Bell,
    title: "Notifications en temps réel",
    description: "Recevez des alertes SMS et email à chaque étape importante de votre candidature.",
  },
  {
    icon: ShieldCheck,
    title: "Sécurité & Transparence",
    description: "Authentification Mobile ID, traçabilité complète et conformité aux normes INPDP.",
  },
  {
    icon: BarChart3,
    title: "Tableaux de bord",
    description: "Suivi analytique pour les administrateurs avec statistiques en temps réel et rapports détaillés.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="fonctionnalites" className="py-20 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl font-display">
            Comment ça <span className="text-gradient">marche</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Un portail moderne et intelligent conçu pour simplifier le recrutement dans le secteur de la santé publique.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group rounded-xl bg-card p-6 border border-border transition-all duration-300 hover:shadow-lg hover:border-secondary/30 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.08}s` }}
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg gradient-teal text-secondary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-card-foreground font-display">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
