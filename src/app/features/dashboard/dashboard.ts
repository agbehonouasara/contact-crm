import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Crm } from '../../core/crm';
import { Cards } from '../contacts/cards';
@Component({
  imports: [RouterLink, Cards],
  template: `
    <div class="page-header">
      <h2>Tableau de bord</h2>
      <a class="button" routerLink="/contacts/new">+ Nouveau contact</a>
    </div>
    <div class="stats">
      <a class="stat" routerLink="/contacts"
        ><span class="stat-number">{{ crm.contacts().length }}</span
        >Contacts</a
      >
      <a class="stat" routerLink="/categories"
        ><span class="stat-number">{{ crm.categories().length }}</span
        >Catégories</a
      >
      <a class="stat" routerLink="/favorites"
        ><span class="stat-number">{{ favorites() }}</span
        >Favoris</a
      >
    </div>
    <h3>Derniers contacts enregistrés</h3>
    <app-cards
      [contacts]="crm.contacts().slice(0, 3)"
      empty="Ajoutez votre premier contact pour commencer."
    />
  `,
})
export class Dashboard {
  crm = inject(Crm);
  favorites() {
    return this.crm.contacts().filter((c) => c.favorite).length;
  }
}
