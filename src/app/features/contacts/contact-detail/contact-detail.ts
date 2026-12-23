import { Component, inject } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { Crm } from '../../../core/crm';

@Component({
  imports: [RouterLink],
  template: `@if (crm.contact(id); as c) {
      <div class="page-header">
        <h2>{{ c.name }}</h2>
        <button (click)="crm.toggle(c)">
          {{ c.favorite ? '★ Retirer des favoris' : '☆ Ajouter aux favoris' }}
        </button>
      </div>
      <dl class="detail">
        <dt>E-mail</dt>
        <dd>
          @if (c.email) {
            <a [href]="'mailto:' + c.email">{{ c.email }}</a>
          } @else {
            —
          }
        </dd>
        <dt>Téléphone</dt>
        <dd>
          @if (c.phone) {
            <a [href]="'tel:' + c.phone">{{ c.phone }}</a>
          } @else {
            —
          }
        </dd>
        <dt>Catégorie</dt>
        <dd>{{ crm.category(c.categoryId)?.name || 'Sans catégorie' }}</dd>
        <dt>Notes</dt>
        <dd style="white-space:pre-wrap">{{ c.notes || '—' }}</dd>
      </dl>
      <div class="actions">
        <a class="button" [routerLink]="['/contacts', id, 'edit']">Modifier</a>
        <button class="danger" (click)="crm.removeContact(c) && router.navigate(['/contacts'])">
          Supprimer
        </button>
      </div>
    } @else {
      <p>Contact introuvable.</p>
    }
    <a routerLink="/contacts">Retour aux contacts</a>`,
})
export class ContactDetail {
  crm = inject(Crm);
  router = inject(Router);
  id = inject(ActivatedRoute).snapshot.paramMap.get('id')!;
}
