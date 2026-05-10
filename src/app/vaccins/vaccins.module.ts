import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../material.module';
import { VaccinsRoutingModule } from './vaccins-routing.module';
import { ListVaccinsComponent } from './list-vaccins/list-vaccins.component';
import { AddVaccinComponent } from './add-vaccin/add-vaccin.component';
import { ConfirmDialogComponent } from './confirm-dialog/confirm-dialog.component';

@NgModule({
  declarations: [
    ListVaccinsComponent,
    AddVaccinComponent,
    ConfirmDialogComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MaterialModule,
    VaccinsRoutingModule,
  ],
})
export class VaccinsModule {}
