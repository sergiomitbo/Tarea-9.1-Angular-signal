import { CounterPagesComponent } from './pages/counter/counter-pages.component/counter-pages.component';
import { Routes } from '@angular/router';
import { HeroPageComponent } from './pages/hero/hero-page.component/hero-page.component';

export const routes: Routes = [
  {
    path: 'hero',
    component: HeroPageComponent
  },

   {
    path: 'counter',
    component: CounterPagesComponent
  },

    {
    path: '**',
    redirectTo: 'counter',
  }

];

