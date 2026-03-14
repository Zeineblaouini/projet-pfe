import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer id="contact" className="gradient-navy text-primary-foreground">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary font-display text-lg font-bold text-secondary-foreground">
                MS
              </div>
              <div>
                <p className="font-semibold leading-tight">Portail des Concours</p>
                <p className="text-xs text-primary-foreground/60">Ministère de la Santé</p>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/60 leading-relaxed">
              Plateforme officielle de gestion des concours de recrutement du Ministère de la Santé — République Tunisienne.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 font-semibold">Liens utiles</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/60">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Concours ouverts</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Guide du candidat</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Protection des données</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-semibold">Contact</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/60">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Bab Saadoun, 1006 Tunis, Tunisie</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <span>+216 71 577 000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <span>concours@santé.gov.tn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-primary-foreground/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-primary-foreground/40">
          <p>© 2026 Ministère de la Santé — République Tunisienne. Tous droits réservés.</p>
          <p>Développé par Arabsoft — Propulsé par l'IA</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
