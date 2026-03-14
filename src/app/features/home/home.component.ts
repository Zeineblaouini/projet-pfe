import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type ActiveContestSlide = {
  title: string;
  subtitle: string;
  imageUrl: string;
  deadline: string;
};

type HighlightStat = {
  value: string;
  label: string;
};

type FeatureItem = {
  title: string;
  description: string;
};

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  activeSlide = 0;

  readonly highlights: HighlightStat[] = [
    { value: '06', label: 'Concours actifs' },
    { value: '50', label: 'Postes ouverts' },
    { value: '24/7', label: 'Disponibilité plateforme' },
    { value: '100%', label: 'Processus digitalisé' }
  ];

  readonly features: FeatureItem[] = [
    {
      title: 'Candidature en ligne sécurisée',
      description: 'Soumettez vos dossiers et suivez votre progression avec un parcours simple et transparent.'
    },
    {
      title: 'Publication centralisée des avis',
      description: 'Toutes les annonces de concours sont regroupées sur un point d entrée officiel unique.'
    },
    {
      title: 'Pilotage RH et administratif',
      description: 'Les responsables disposent de tableaux de bord pour gérer concours, comptes et indicateurs.'
    }
  ];

  readonly contestSlides: ActiveContestSlide[] = [
    {
      title: 'Concours Infirmiers 2026',
      subtitle: 'Recrutement national pour les établissements hospitaliers publics.',
      imageUrl: 'https://placehold.co/1200x420/d6ecfb/0b3f61?text=Concours+Infirmiers+2026',
      deadline: 'Clôture: 30 avril 2026'
    },
    {
      title: 'Techniciens Supérieurs de Santé',
      subtitle: 'Dossiers ouverts pour les spécialités biomédicales et laboratoires.',
      imageUrl: 'https://placehold.co/1200x420/e2f3fc/0b3f61?text=Techniciens+Sup%C3%A9rieurs+de+Sant%C3%A9',
      deadline: 'Clôture: 18 avril 2026'
    },
    {
      title: 'Cadres Administratifs Hospitaliers',
      subtitle: 'Concours actif pour renforcer la gouvernance des structures de soins.',
      imageUrl: 'https://placehold.co/1200x420/cde8fa/0b3f61?text=Cadres+Administratifs+Hospitaliers',
      deadline: 'Clôture: 10 mai 2026'
    }
  ];

  previousSlide(): void {
    this.activeSlide =
      this.activeSlide === 0 ? this.contestSlides.length - 1 : this.activeSlide - 1;
  }

  nextSlide(): void {
    this.activeSlide =
      this.activeSlide === this.contestSlides.length - 1 ? 0 : this.activeSlide + 1;
  }

  goToSlide(index: number): void {
    this.activeSlide = index;
  }
}
