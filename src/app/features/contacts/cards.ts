import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Contact, Crm } from '../../core/crm';
@Component({
  selector: 'app-cards',
  imports: [RouterLink],
  template: ` <div class="grid">
    @for (c of contacts(); track c.id) {
      <article class="card">
        <div class="card-header">
          <h3>
            <a [routerLink]="['/contacts', c.id]">{{ c.name }}</a>
          </h3>
          <button
            class="icon-button"
            [attr.aria-label]="'Favori : ' + c.name"
            [attr.aria-pressed]="c.favorite"
            (click)="crm.toggle(c)"
          >
            {{ c.favorite ? '★' : '☆' }}
          </button>
        </div>
        @if (crm.category(c.categoryId); as cat) {
          <a class="badge" [routerLink]="['/categories', cat.id]"
            ><span class="color-dot" [style.background]="cat.color"></span> {{ cat.name }}</a
          >
        }
        @if (c.email) {
          <p>{{ c.email }}</p>
        }
        @if (c.phone) {
          <p>{{ c.phone }}</p>
        }
        <div class="actions">
          <a [routerLink]="['/contacts', c.id, 'edit']">Modifier</a
          ><button class="danger" (click)="crm.removeContact(c)">Supprimer</button>
        </div>
      </article>
    } @empty {
      <p class="empty">{{ empty() }}</p>
    }
  </div>`,
})
export class Cards {
  crm = inject(Crm);
  contacts = input.required<Contact[]>();
  empty = input('Aucun contact à afficher.');
}
