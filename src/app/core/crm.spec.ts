import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { expect, it, vi, afterEach } from 'vitest';
import { routes } from '../app.routes';
import { Crm } from './crm';

afterEach(() => {
  localStorage.removeItem('contact-crm.v1');
  vi.restoreAllMocks();
});

it('gère les contacts et conserve les favoris après rechargement', async () => {
  TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  const harness = await RouterTestingHarness.create('/');
  const crm = TestBed.inject(Crm);
  await harness.navigateByUrl('/categories/new');
  crm.addCategory('Travail', '#112233');
  const categoryId = crm.categories()[0].id;
  await harness.navigateByUrl('/contacts/new');
  const contact = {
    id: '1',
    name: 'Sara',
    categoryId,
    email: '',
    phone: '',
    notes: '',
    favorite: false,
  };
  crm.saveContact(contact);
  await harness.navigateByUrl('/categories/' + categoryId);
  expect(harness.routeNativeElement?.textContent).toContain('Sara');
  await harness.navigateByUrl('/contacts/1/edit');
  crm.saveContact({ ...contact, name: 'Sarah' });
  await harness.navigateByUrl('/contacts/1');
  expect(harness.routeNativeElement?.textContent).toContain('Sarah');
  crm.toggle(crm.contact('1')!);
  await harness.navigateByUrl('/favorites');
  expect(harness.routeNativeElement?.textContent).toContain('Sarah');
  expect(new Crm().contact('1')?.favorite).toBe(true);
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  await harness.navigateByUrl('/categories');
  crm.removeCategory(crm.categories()[0]);
  expect(crm.contact('1')?.categoryId).toBe('');
  await harness.navigateByUrl('/contacts');
  crm.removeContact(crm.contact('1')!);
  expect(new Crm().contacts()).toHaveLength(0);
});
