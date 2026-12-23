import { Component, inject } from '@angular/core';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { Crm } from '../../../core/crm';
import { Cards } from '../../contacts/cards';
@Component({
  imports: [RouterLink, Cards],
  template: `@if (crm.category(id); as cat) {
      <h2>{{ cat.name }}</h2>
      <app-cards [contacts]="contacts()" empty="Aucun contact dans cette catégorie." />
    } @else {
      <p>Catégorie introuvable.</p>
    }
    <a routerLink="/categories">Retour aux catégories</a>`,
})
export class CategoryDetail {
  crm = inject(Crm);

  id = inject(ActivatedRoute).snapshot.paramMap.get('id')!;
  contacts() {
    return this.crm.contacts().filter((c) => c.categoryId === this.id);
  }
}
