import { Routes } from '@angular/router';
import { Menu } from './features/menu/pages/menu/menu';
import { ProductDetails } from './features/menu/pages/product-details/product-details';

export const routes: Routes = [
  {
    path: '',
    component: Menu
  },
  {
    path: 'product-details',
    component: ProductDetails
  },
  {
    path: '**',
    redirectTo: ''
  }
];