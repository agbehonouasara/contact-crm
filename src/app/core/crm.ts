import { Injectable, signal } from '@angular/core';

export interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  categoryId: string;
  notes: string;
  favorite: boolean;
}
interface Category {
  id: string;
  name: string;
  color: string;
}
interface State {
  contacts: Contact[];
  categories: Category[];
}

@Injectable({ providedIn: 'root' })
export class Crm {
  private readonly key = 'contact-crm.v1';
  private readonly state = signal<State>(this.load());
  readonly contacts = () => this.state().contacts;
  readonly categories = () => this.state().categories;
  private load(): State {
    try {
      const raw = localStorage.getItem(this.key);
      if (raw) {
        const data = JSON.parse(raw);
        if (Array.isArray(data.contacts) && Array.isArray(data.categories)) return data;
        throw Error();
      }
    } catch {
      alert(
        'Lecture impossible. Vérifiez le stockage du navigateur avant de modifier vos données.',
      );
    }
    return { contacts: [], categories: [] };
  }
  private save(changes: Partial<State>) {
    const next = { ...this.state(), ...changes };
    try {
      localStorage.setItem(this.key, JSON.stringify(next));
    } catch {
      alert('Enregistrement impossible. Vérifiez le stockage du navigateur.');
      return false;
    }
    this.state.set(next);
    return true;
  }
  category(id: string) {
    return this.categories().find((c) => c.id === id);
  }
  contact(id: string) {
    return this.contacts().find((c) => c.id === id);
  }
  saveContact(contact: Contact) {
    const contacts = this.contacts().filter((c) => c.id !== contact.id);
    return this.save({ contacts: [{ ...contact, name: contact.name.trim() }, ...contacts] });
  }
  toggle(contact: Contact) {
    this.save({
      contacts: this.contacts().map((c) =>
        c.id === contact.id ? { ...c, favorite: !c.favorite } : c,
      ),
    });
  }
  removeContact(contact: Contact) {
    return (
      confirm('Supprimer ' + contact.name + ' ?') &&
      this.save({ contacts: this.contacts().filter((c) => c.id !== contact.id) })
    );
  }
  addCategory(name: string, color: string) {
    return this.save({
      categories: [...this.categories(), { id: crypto.randomUUID(), name: name.trim(), color }],
    });
  }
  removeCategory(category: Category) {
    if (
      confirm('Supprimer la catégorie « ' + category.name + ' » ? Ses contacts seront conservés.')
    ) {
      this.save({
        categories: this.categories().filter((c) => c.id !== category.id),
        contacts: this.contacts().map((c) =>
          c.categoryId === category.id ? { ...c, categoryId: '' } : c,
        ),
      });
    }
  }
}
