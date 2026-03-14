import { Users, FileText, Building2, Award } from "lucide-react";

const stats = [
  { icon: FileText, value: "24", label: "Concours actifs", color: "text-secondary" },
  { icon: Users, value: "12,450+", label: "Candidats inscrits", color: "text-primary" },
  { icon: Building2, value: "186", label: "Établissements", color: "text-secondary" },
  { icon: Award, value: "1,200", label: "Postes ouverts", color: "text-gold" },
];

const StatsSection = () => {
  return (
    <section className="relative -mt-8 z-10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="rounded-xl bg-card p-6 text-center shadow-lg border border-border animate-count-up"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <stat.icon className={`mx-auto mb-3 h-8 w-8 ${stat.color}`} />
              <p className="text-2xl md:text-3xl font-bold text-card-foreground font-display">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
