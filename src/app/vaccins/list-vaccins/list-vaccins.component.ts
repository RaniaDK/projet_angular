import { Component, inject, signal, computed } from '@angular/core';
import { VaccinService } from '../../services/vaccin.service';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ConfirmDialogComponent } from '../confirm-dialog/confirm-dialog.component';
import { Vaccin } from '../../models/vaccin.model';

@Component({
  selector: 'app-list-vaccins',
  standalone: false,
  templateUrl: './list-vaccins.component.html',
  styleUrl: './list-vaccins.component.css',
})
export class ListVaccinsComponent {
  vaccinService = inject(VaccinService);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  displayedColumns = ['nomAnimal', 'typeVaccin', 'dateAdministration', 'dateRappel', 'veterinaire', 'statut', 'actions'];
  searchTerm = signal('');

  filteredVaccins = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    return term
      ? this.vaccinService.vaccins().filter(v =>
          v.nomAnimal.toLowerCase().includes(term) ||
          v.typeVaccin.toLowerCase().includes(term) ||
          v.veterinaire.toLowerCase().includes(term)
        )
      : this.vaccinService.vaccins();
  });

  getRappelStatus(vaccin: Vaccin): 'ok' | 'imminent' | 'depasse' {
    const rappel = this.vaccinService.toDate(vaccin.dateRappel);
    const now = new Date();
    const in30 = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);
    if (rappel < now) return 'depasse';
    if (rappel <= in30) return 'imminent';
    return 'ok';
  }

  formatDate(value: any): string {
    const d = this.vaccinService.toDate(value);
    if (!d || isNaN(d.getTime())) return '—';
    return d.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  async toggleStatut(vaccin: Vaccin): Promise<void> {
    if (!vaccin.id) return;
    await this.vaccinService.toggleStatut(vaccin.id, vaccin.statut);
    const label = vaccin.statut === 'actif' ? 'Marqué comme terminé' : 'Marqué comme actif';
    this.snackBar.open(label, 'OK', { duration: 3000, panelClass: 'snack-success' });
  }

  openDeleteDialog(vaccin: Vaccin): void {
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Supprimer ce vaccin ?',
        message: `Êtes-vous sûr de vouloir supprimer le vaccin de ${vaccin.nomAnimal} ? Cette action est irréversible.`,
      },
      panelClass: 'confirm-dialog-panel',
    });

    ref.afterClosed().subscribe(async (confirmed: boolean) => {
      if (confirmed && vaccin.id) {
        await this.vaccinService.deleteVaccin(vaccin.id);
        this.snackBar.open('Vaccin supprimé', 'OK', { duration: 3000, panelClass: 'snack-warn' });
      }
    });
  }
}
