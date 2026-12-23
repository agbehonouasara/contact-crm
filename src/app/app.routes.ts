import { Routes } from '@angular/router';
import { CategoryDetail } from './features/categories/category-detail/category-detail';
import { CategoryForm } from './features/categories/category-form/category-form';
import { CategoryList } from './features/categories/category-list/category-list';
import { ContactDetail } from './features/contacts/contact-detail/contact-detail';
import { ContactForm } from './features/contacts/contact-form/contact-form';
import { ContactList } from './features/contacts/contact-list/contact-list';
import { Dashboard } from './features/dashboard/dashboard';
import { Favorites } from './features/favorites/favorites';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'contacts', component: ContactList },
  { path: 'contacts/new', component: ContactForm },
  { path: 'contacts/:id', component: ContactDetail },
  { path: 'contacts/:id/edit', component: ContactForm },
  { path: 'categories', component: CategoryList },
  { path: 'categories/new', component: CategoryForm },
  { path: 'categories/:id', component: CategoryDetail },
  { path: 'favorites', component: Favorites },
  { path: '**', redirectTo: '' },
];
