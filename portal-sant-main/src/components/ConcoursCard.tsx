import { Link } from "react-router-dom";
import { Calendar, MapPin, Users, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ConcoursCardProps {
  title: string;
  institution: string;
  location: string;
  positions: number;
  deadline: string;
  status: "open" | "closing" | "closed";
  category: string;
}

const statusConfig = {
  open: { label: "Ouvert", className: "bg-success/15 text-success border-success/30" },
  closing: { label: "Bientôt clôturé", className: "bg-warning/15 text-warning border-warning/30" },
  closed: { label: "Clôturé", className: "bg-destructive/15 text-destructive border-destructive/30" },
};

const ConcoursCard = ({
  title,
  institution,
  location,
  positions,
  deadline,
  status,
  category,
}: ConcoursCardProps) => {
  const statusInfo = statusConfig[status];

  return (
    <div className="group rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:shadow-xl hover:border-secondary/40 hover:-translate-y-1">
      <div className="mb-3 flex items-start justify-between gap-2">
        <Badge variant="secondary" className="text-xs font-medium">
          {category}
        </Badge>
        <Badge variant="outline" className={statusInfo.className}>
          {statusInfo.label}
        </Badge>
      </div>

      <h3 className="mb-1.5 text-lg font-semibold text-card-foreground leading-snug group-hover:text-secondary transition-colors font-display">
        {title}
      </h3>
      <p className="mb-4 text-sm text-muted-foreground">{institution}</p>

      <div className="mb-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" />
          {location}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5" />
          {positions} postes
        </span>
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {deadline}
        </span>
      </div>

      {status === "closed" ? (
        <Button variant="ghost" size="sm" className="w-full justify-between text-muted-foreground" disabled>
          Concours clôturé
          <ArrowRight className="h-4 w-4" />
        </Button>
      ) : (
        <Link to="/concours/1">
          <Button variant="ghost" size="sm" className="w-full justify-between text-secondary hover:text-secondary hover:bg-secondary/10">
            Voir les détails
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export default ConcoursCard;
