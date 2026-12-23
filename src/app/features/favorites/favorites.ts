import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Crm } from '../../core/crm';
import { Cards } from '../contacts/cards';
@Component({
  imports: [Cards, RouterLink],
  template: ` <div class="page-header">
      <h2>Favoris</h2>
      <a routerLink="/contacts">Tous les contacts</a>
    </div>
    <app-cards
      [contacts]="favorites()"
      empty="Cliquez sur l’étoile d’un contact pour le retrouver ici."
    />`,
})
export class Favorites {
  crm = inject(Crm);
  favorites() {
    return this.crm.contacts().filter((c) => c.favorite);
  }
}
