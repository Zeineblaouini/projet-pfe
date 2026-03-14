import ConcoursCard from "./ConcoursCard";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const concoursList = [
  {
    title: "Médecin Spécialiste en Cardiologie",
    institution: "CHU Charles Nicolle — Tunis",
    location: "Tunis",
    positions: 5,
    deadline: "15 Mars 2026",
    status: "open" as const,
    category: "Médical",
  },
  {
    title: "Infirmier Principal de Santé Publique",
    institution: "Hôpital Régional de Sousse",
    location: "Sousse",
    positions: 12,
    deadline: "28 Fév 2026",
    status: "closing" as const,
    category: "Paramédical",
  },
  {
    title: "Technicien Supérieur en Radiologie",
    institution: "Centre Hospitalier de Sfax",
    location: "Sfax",
    positions: 8,
    deadline: "10 Mars 2026",
    status: "open" as const,
    category: "Paramédical",
  },
  {
    title: "Administrateur Économe",
    institution: "Direction Régionale de la Santé — Nabeul",
    location: "Nabeul",
    positions: 3,
    deadline: "05 Fév 2026",
    status: "closed" as const,
    category: "Administratif",
  },
  {
    title: "Pharmacien de Santé Publique",
    institution: "Pharmacie Centrale de Tunisie",
    location: "Tunis",
    positions: 6,
    deadline: "20 Mars 2026",
    status: "open" as const,
    category: "Médical",
  },
  {
    title: "Sage-femme Principale",
    institution: "CHU Fattouma Bourguiba — Monastir",
    location: "Monastir",
    positions: 10,
    deadline: "12 Mars 2026",
    status: "open" as const,
    category: "Paramédical",
  },
];

const ConcoursSection = () => {
  return (
    <section id="concours" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h2 className="mb-3 text-3xl font-bold text-foreground md:text-4xl font-display">
            Concours <span className="text-gradient">Récents</span>
          </h2>
          <p className="mx-auto max-w-xl text-muted-foreground">
            Découvrez les derniers concours ouverts au Ministère de la Santé et postulez directement en ligne.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {concoursList.map((concours, i) => (
            <div key={i} className="animate-fade-in-up" style={{ animationDelay: `${i * 0.08}s` }}>
              <ConcoursCard {...concours} />
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button size="lg" variant="outline" className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground">
            Voir tous les concours
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ConcoursSection;
