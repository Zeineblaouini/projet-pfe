import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ConcoursService } from '../../core/services/concours.service';
import { AdminManagementService } from '../../core/services/admin-management.service';

@Component({
  selector: 'app-espace-rh',
  imports: [RouterLink],
  templateUrl: './espace-rh.component.html',
  styleUrl: './espace-rh.component.css'
})
export class EspaceRhComponent implements OnInit {
  totalPostesDisponibles = 0;
  totalAdminsActifs = 0;

  constructor(
    public readonly authService: AuthService,
    private readonly concoursService: ConcoursService,
    private readonly adminManagementService: AdminManagementService
  ) {}

  ngOnInit(): void {
    this.concoursService.list().subscribe({
      next: (concours) => {
        this.totalPostesDisponibles = concours
          .filter((item) => item.actif)
          .reduce((sum, item) => sum + item.nombrePostes, 0);
      },
      error: () => {
        this.totalPostesDisponibles = 0;
      }
    });

    this.adminManagementService.list().subscribe({
      next: (admins) => {
        this.totalAdminsActifs = admins.filter((admin) => admin.enabled).length;
      },
      error: () => {
        this.totalAdminsActifs = 0;
      }
    });
  }
}
