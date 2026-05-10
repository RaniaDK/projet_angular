import { Component, inject, signal } from '@angular/core';
import { FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { VaccinService } from '../../services/vaccin.service';
import { Timestamp } from 'firebase/firestore';


function rappelAfterAdmin(group: AbstractControl): ValidationErrors | null {
  const admin = group.get('dateAdministration')?.value;
  const rappel = group.get('dateRappel')?.value;
  if (admin && rappel && new Date(rappel) <= new Date(admin)) {
    return { rappelBeforeAdmin: true };
  }
  return null;
}

@Component({
  selector: 'app-add-vaccin',
  standalone: false,
  templateUrl: './add-vaccin.component.html',
  styleUrl: './add-vaccin.component.css',
})
export class AddVaccinComponent {
  private fb = inject(FormBuilder);
  private vaccinService = inject(VaccinService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  loading = signal(false);
  today = new Date();

  typeVaccins = [
    'Rage', 'Typhus', 'Leucose', 'Parvovirose', 'Maladie de Carré',
    'Hépatite de Rubarth', 'Leptospirose', 'Coryza', 'Calicivirose',
    'Piroplasmose', 'Autre'
  ];

  form = this.fb.group({
    nomAnimal: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(50)]],
    typeVaccin: ['', Validators.required],
    dateAdministration: [null as Date | null, Validators.required],
    dateRappel: [null as Date | null, Validators.required],
    veterinaire: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(80)]],
  }, { validators: rappelAfterAdmin });

  async onSubmit(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading.set(true);
    try {
      const v = this.form.value;
      await this.vaccinService.addVaccin({
        nomAnimal: v.nomAnimal!,
        typeVaccin: v.typeVaccin!,
        dateAdministration: Timestamp.fromDate(new Date(v.dateAdministration!)),
        dateRappel: Timestamp.fromDate(new Date(v.dateRappel!)),
        veterinaire: v.veterinaire!,
        statut: 'actif',
      });
      this.snackBar.open('✅ Vaccin ajouté avec succès !', 'OK', { duration: 4000, panelClass: 'snack-success' });
      this.router.navigate(['/vaccins']);
    } catch {
      this.snackBar.open('❌ Erreur lors de l\'ajout.', 'OK', { duration: 4000, panelClass: 'snack-warn' });
    } finally {
      this.loading.set(false);
    }
  }

  onCancel(): void {
    this.router.navigate(['/vaccins']);
  }
}
