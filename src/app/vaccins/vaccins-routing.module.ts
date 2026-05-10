import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListVaccinsComponent } from './list-vaccins/list-vaccins.component';
import { AddVaccinComponent } from './add-vaccin/add-vaccin.component';

const routes: Routes = [
  { path: '', component: ListVaccinsComponent },
  { path: 'add', component: AddVaccinComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class VaccinsRoutingModule {}
