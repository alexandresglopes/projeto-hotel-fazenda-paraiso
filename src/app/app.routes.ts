import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Quartos } from './quartos/quartos';
import { Fazendinha } from './fazendinha/fazendinha';
import { QuemSomos } from './quem-somos/quem-somos';
import { Contatos } from './contatos/contatos';

export const routes: Routes = [
  {
    path: '', 
    redirectTo: '/home',
    pathMatch: 'full'
  },
  {
    path: 'home',
    component: Home
  },
  {
    path: 'quartos',
    component: Quartos
  },
  {
    path: 'fazendinha',
    component: Fazendinha
  },
  {
    path: 'quem-somos',
    component: QuemSomos
  },
  {
    path: 'contatos',
    component: Contatos
  },
  {
    path: '**',
    redirectTo: '/home'
  }
];
