import { Component, inject } from '@angular/core';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { Crm } from '../../../core/crm';
import { FormsModule } from '@angular/forms';
@Component({
  imports: [RouterLink, FormsModule],
  template: `<h2>{{ id ? 'Modifier le contact' : 'Nouveau contact' }}</h2>
    @if (id && !crm.contact(id)) {
      <p>Contact introuvable.</p>
      <a routerLink="/contacts">Retour aux contacts</a>
    } @else {
      <form #form="ngForm" (ngSubmit)="form.valid && save()">
        <div class="field">
          <label
            >Nom complet *<input name="name" type="text" required [(ngModel)]="draft.name"
          /></label>
        </div>
        <div class="field">
          <label>E-mail<input name="email" type="email" email [(ngModel)]="draft.email" /></label>
        </div>
        <div class="field">
          <label>Téléphone<input name="phone" type="tel" [(ngModel)]="draft.phone" /></label>
        </div>
        <div class="field">
          <label
            >Catégorie<select name="category" [(ngModel)]="draft.categoryId">
              <option value="">Sans catégorie</option>
              @for (cat of crm.categories(); track cat.id) {
                <option [value]="cat.id">{{ cat.name }}</option>
              }
            </select></label
          >
        </div>
        <div class="field">
          <label>Notes<textarea rows="3" name="notes" [(ngModel)]="draft.notes"></textarea></label>
        </div>
        <label
          ><input name="favorite" type="checkbox" [(ngModel)]="draft.favorite" /> Ajouter aux
          favoris</label
        >
        @if (form.submitted && (form.invalid || !draft.name.trim())) {
          <p class="error" role="alert">
            Indiquez un nom et vérifiez le format de l’adresse e-mail si elle est renseignée.
          </p>
        }
        <div class="actions"><button>Enregistrer</button><a routerLink="/contacts">Annuler</a></div>
      </form>
    }`,
})
export class ContactForm {
  crm = inject(Crm);
  router = inject(Router);
  id = inject(ActivatedRoute).snapshot.paramMap.get('id');
  draft = {
    ...((this.id && this.crm.contact(this.id)) || {
      id: crypto.randomUUID(),
      name: '',
      phone: '',
      email: '',
      notes: '',
      categoryId: '',
      favorite: false,
    }),
  };
  save() {
    if (this.draft.name.trim() && this.crm.saveContact(this.draft))
      this.router.navigate(['/contacts', this.draft.id]);
  }
}
