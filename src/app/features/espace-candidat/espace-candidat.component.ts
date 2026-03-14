import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ConcoursService } from '../../core/services/concours.service';

@Component({
  selector: 'app-espace-candidat',
  imports: [RouterLink],
  templateUrl: './espace-candidat.component.html',
  styleUrl: './espace-candidat.component.css'
})
export class EspaceCandidatComponent implements OnInit {
  concoursDisponibles = 0;

  constructor(
    public readonly authService: AuthService,
    private readonly concoursService: ConcoursService
  ) {}

  ngOnInit(): void {
    this.concoursService.list().subscribe({
      next: (concours) => {
        this.concoursDisponibles = concours.filter((item) => item.actif).length;
      },
      error: () => {
        this.concoursDisponibles = 0;
      }
    });
  }
}
