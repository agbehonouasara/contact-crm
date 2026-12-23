import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { Crm } from '../../../core/crm';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [RouterLink, FormsModule],
  template: `<h2>Nouvelle catégorie</h2>
    <form (ngSubmit)="save()">
      <div class="field">
        <label>Nom *<input name="name" required [(ngModel)]="name" /></label>
      </div>
      <div class="field">
        <label>Couleur<input name="color" type="color" [(ngModel)]="color" /></label>
      </div>
      @if (error) {
        <p class="error" role="alert">{{ error }}</p>
      }
      <div class="actions"><button>Enregistrer</button><a routerLink="/categories">Annuler</a></div>
    </form>`,
})
export class CategoryForm {
  crm = inject(Crm);
  router = inject(Router);
  name = '';
  color = '#7b1a2f';
  error = '';
  save() {
    const name = this.name.trim();
    if (!name) {
      this.error = 'Indiquez un nom.';
      return;
    }
    if (this.crm.categories().some((c) => c.name.toLowerCase() === name.toLowerCase())) {
      this.error = 'Cette catégorie existe déjà.';
      return;
    }
    if (this.crm.addCategory(name, this.color)) this.router.navigate(['/categories']);
  }
}
