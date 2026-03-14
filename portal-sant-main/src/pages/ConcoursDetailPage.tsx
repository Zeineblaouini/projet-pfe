import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Calendar, MapPin, Users, FileText, CheckCircle, Clock, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

// Mock data for now - will come from DB later
const concoursData = {
  id: "1",
  title: "Médecin Spécialiste en Cardiologie",
  institution: "CHU Charles Nicolle — Tunis",
  location: "Tunis",
  positions: 5,
  deadline: "15 Mars 2026",
  status: "open",
  category: "Médical",
  description: "Le Ministère de la Santé lance un concours de recrutement pour le poste de Médecin Spécialiste en Cardiologie. Ce concours est ouvert aux candidats titulaires du diplôme de médecine avec spécialisation en cardiologie, conformément aux dispositions de la Loi n° 83-112.",
  eligibility: [
    "Être de nationalité tunisienne",
    "Âge : entre 18 et 40 ans (dérogations possibles)",
    "Titulaire du diplôme de spécialité en Cardiologie",
    "Inscription à l'Ordre des Médecins",
    "Aptitude physique et mentale",
  ],
  requiredDocuments: [
    "Copie de la CIN",
    "Diplôme de médecine certifié conforme",
    "Diplôme de spécialité en Cardiologie",
    "Attestation d'inscription à l'Ordre des Médecins",
    "Certificat médical d'aptitude",
    "Extrait du casier judiciaire (Bulletin n°3)",
    "4 photos d'identité récentes",
    "CV détaillé",
  ],
  scoringCriteria: [
    { label: "Moyenne du diplôme de spécialité", weight: 40 },
    { label: "Expérience professionnelle", weight: 25 },
    { label: "Publications et recherches", weight: 20 },
    { label: "Formation continue", weight: 15 },
  ],
};

const ConcoursDetailPage = () => {
  const { id } = useParams();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Link to="/#concours" className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" />
          Retour aux concours
        </Link>

        {/* Header */}
        <div className="mb-8 rounded-xl gradient-navy p-8 text-primary-foreground">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="mb-3 flex gap-2">
                <Badge className="bg-secondary/20 text-secondary border-secondary/30">{concoursData.category}</Badge>
                <Badge className="bg-success/20 text-success border-success/30">Ouvert</Badge>
              </div>
              <h1 className="text-2xl md:text-3xl font-bold font-display mb-2">{concoursData.title}</h1>
              <p className="text-primary-foreground/70 flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                {concoursData.institution}
              </p>
            </div>
            <Button size="lg" className="bg-secondary hover:bg-teal-light text-secondary-foreground font-semibold shadow-lg">
              Postuler maintenant
            </Button>
          </div>

          <div className="mt-6 flex flex-wrap gap-6 text-sm text-primary-foreground/70">
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" />{concoursData.location}</span>
            <span className="flex items-center gap-2"><Users className="h-4 w-4" />{concoursData.positions} postes</span>
            <span className="flex items-center gap-2"><Calendar className="h-4 w-4" />Date limite : {concoursData.deadline}</span>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-xl font-bold font-display text-card-foreground mb-4">Description</h2>
              <p className="text-muted-foreground leading-relaxed">{concoursData.description}</p>
            </section>

            {/* Eligibility */}
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-xl font-bold font-display text-card-foreground mb-4">Conditions d'éligibilité</h2>
              <ul className="space-y-3">
                {concoursData.eligibility.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-success" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Scoring */}
            <section className="rounded-xl border border-border bg-card p-6">
              <h2 className="text-xl font-bold font-display text-card-foreground mb-4">Barème de notation</h2>
              <div className="space-y-4">
                {concoursData.scoringCriteria.map((criteria, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm mb-1.5">
                      <span className="text-card-foreground font-medium">{criteria.label}</span>
                      <span className="text-secondary font-semibold">{criteria.weight}%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-muted overflow-hidden">
                      <div className="h-full rounded-full gradient-teal transition-all duration-700" style={{ width: `${criteria.weight}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Required docs */}
            <section className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold font-display text-card-foreground mb-4 flex items-center gap-2">
                <FileText className="h-5 w-5 text-secondary" />
                Pièces requises
              </h3>
              <ul className="space-y-2.5">
                {concoursData.requiredDocuments.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" />
                    {doc}
                  </li>
                ))}
              </ul>
            </section>

            {/* Timeline */}
            <section className="rounded-xl border border-border bg-card p-6">
              <h3 className="text-lg font-bold font-display text-card-foreground mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-secondary" />
                Étapes du concours
              </h3>
              <div className="space-y-4">
                {[
                  { step: "Inscription en ligne", date: "Jusqu'au 15 Mars 2026", active: true },
                  { step: "Vérification des dossiers (IA)", date: "16 — 20 Mars 2026", active: false },
                  { step: "Épreuves écrites", date: "5 Avril 2026", active: false },
                  { step: "Résultats finaux", date: "20 Avril 2026", active: false },
                ].map((item, i) => (
                  <div key={i} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`h-3 w-3 rounded-full ${item.active ? "bg-secondary" : "bg-border"}`} />
                      {i < 3 && <div className="w-0.5 flex-1 bg-border mt-1" />}
                    </div>
                    <div className="pb-4">
                      <p className={`text-sm font-medium ${item.active ? "text-card-foreground" : "text-muted-foreground"}`}>{item.step}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ConcoursDetailPage;
