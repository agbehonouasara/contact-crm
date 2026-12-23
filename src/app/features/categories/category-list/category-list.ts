import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Crm } from '../../../core/crm';

@Component({
  imports: [RouterLink],
  template: `<div class="page-header">
      <h2>Catégories</h2>
      <a class="button" routerLink="/categories/new">+ Nouvelle catégorie</a>
    </div>
    <ul class="category-list">
      @for (cat of crm.categories(); track cat.id) {
        <li>
          <span class="color-dot" [style.background]="cat.color"></span
          ><a [routerLink]="['/categories', cat.id]">{{ cat.name }}</a>
          <button class="danger" (click)="crm.removeCategory(cat)">Supprimer</button>
        </li>
      }
    </ul>
    @if (!crm.categories().length) {
      <p class="empty">Créez une catégorie pour regrouper vos contacts.</p>
    }`,
})
export class CategoryList {
  crm = inject(Crm);
}
