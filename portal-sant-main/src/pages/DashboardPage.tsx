import { useAuth } from "@/hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  User, FileText, Bell, LogOut, Clock, CheckCircle, XCircle, Eye, BarChart3
} from "lucide-react";

const statusMap: Record<string, { label: string; icon: typeof Clock; className: string }> = {
  draft: { label: "Brouillon", icon: FileText, className: "bg-muted text-muted-foreground" },
  submitted: { label: "Soumise", icon: Clock, className: "bg-secondary/15 text-secondary" },
  under_review: { label: "En cours d'examen", icon: Eye, className: "bg-warning/15 text-warning" },
  accepted: { label: "Acceptée", icon: CheckCircle, className: "bg-success/15 text-success" },
  rejected: { label: "Rejetée", icon: XCircle, className: "bg-destructive/15 text-destructive" },
};

// Mock candidatures data
const mockCandidatures = [
  { id: "1", concoursTitle: "Médecin Spécialiste en Cardiologie", institution: "CHU Charles Nicolle", status: "submitted", date: "2026-02-01" },
  { id: "2", concoursTitle: "Infirmier Principal de Santé Publique", institution: "Hôpital Régional de Sousse", status: "under_review", date: "2026-01-15" },
  { id: "3", concoursTitle: "Technicien Supérieur en Radiologie", institution: "Centre Hospitalier de Sfax", status: "accepted", date: "2025-12-20" },
];

const DashboardPage = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) {
      navigate("/connexion");
    }
  }, [user, loading, navigate]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary border-t-transparent" />
      </div>
    );
  }

  if (!user) return null;

  const firstName = user.user_metadata?.first_name || "Candidat";
  const lastName = user.user_metadata?.last_name || "";

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Welcome */}
        <div className="mb-8 rounded-xl gradient-navy p-8 text-primary-foreground">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold font-display mb-1">
                Bienvenue, {firstName} {lastName}
              </h1>
              <p className="text-primary-foreground/70 text-sm">{user.email}</p>
            </div>
            <Button
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
              onClick={() => { signOut(); navigate("/"); }}
            >
              <LogOut className="mr-2 h-4 w-4" />
              Déconnexion
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "Candidatures", value: "3", icon: FileText, color: "text-secondary" },
            { label: "En attente", value: "1", icon: Clock, color: "text-warning" },
            { label: "Acceptées", value: "1", icon: CheckCircle, color: "text-success" },
            { label: "Notifications", value: "2", icon: Bell, color: "text-primary" },
          ].map((stat) => (
            <div key={stat.label} className="rounded-xl border border-border bg-card p-5 text-center">
              <stat.icon className={`mx-auto mb-2 h-6 w-6 ${stat.color}`} />
              <p className="text-2xl font-bold text-card-foreground font-display">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Candidatures */}
        <section className="rounded-xl border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-6">
            <h2 className="text-xl font-bold font-display text-card-foreground">Mes candidatures</h2>
            <Link to="/#concours">
              <Button size="sm" className="bg-secondary hover:bg-teal-light text-secondary-foreground">
                Nouveau concours
              </Button>
            </Link>
          </div>

          <div className="divide-y divide-border">
            {mockCandidatures.map((c) => {
              const s = statusMap[c.status];
              return (
                <div key={c.id} className="flex flex-wrap items-center justify-between gap-4 p-5 hover:bg-muted/30 transition-colors">
                  <div>
                    <p className="font-semibold text-card-foreground">{c.concoursTitle}</p>
                    <p className="text-sm text-muted-foreground">{c.institution}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground">{new Date(c.date).toLocaleDateString("fr-TN")}</span>
                    <Badge className={s.className}>
                      <s.icon className="mr-1 h-3 w-3" />
                      {s.label}
                    </Badge>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
