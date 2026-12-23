import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Crm } from '../../../core/crm';
import { Cards } from '../cards';
@Component({
  imports: [RouterLink, FormsModule, Cards],
  template: ` <div class="page-header">
      <h2>Contacts</h2>
      <a class="button" routerLink="/contacts/new">+ Nouveau contact</a>
    </div>
    <div class="filters">
      <label
        >Rechercher<input type="search" placeholder="Nom, e-mail ou téléphone" [(ngModel)]="query"
      /></label>
      <label
        >Catégorie<select [(ngModel)]="category">
          <option value="">Toutes</option>
          @for (cat of crm.categories(); track cat.id) {
            <option [value]="cat.id">{{ cat.name }}</option>
          }
        </select></label
      >
    </div>
    <app-cards [contacts]="filtered()" />`,
})
export class ContactList {
  crm = inject(Crm);
  query = '';
  category = '';
  filtered() {
    return this.crm
      .contacts()
      .filter(
        (c) =>
          (!this.category || c.categoryId === this.category) &&
          [c.name, c.email, c.phone].some((value) =>
            value.toLowerCase().includes(this.query.trim().toLowerCase()),
          ),
      );
  }
}
