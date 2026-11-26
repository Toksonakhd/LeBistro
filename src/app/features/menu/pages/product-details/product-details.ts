import { Component, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { switchMap } from 'rxjs';
import { Menu } from '../../services/menu';
import { Dish } from '../../models/dish.model';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.scss'
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private menuService = inject(Menu);

  dish = signal<Dish | undefined>(undefined);
  loading = signal(true);
  error = signal('');

  ngOnInit() {
    this.route.queryParamMap.pipe(
      switchMap(params => {
        this.loading.set(true);
        this.error.set('');
        const id = Number(params.get('id'));
        return this.menuService.getDishById(id);
      })
    ).subscribe({
      next: dish => {
        this.dish.set(dish);
        this.loading.set(false);

        if (!dish) {
          this.error.set('Product not found');
        }
      },
      error: () => {
        this.error.set('Failed to load product');
        this.loading.set(false);
      }
    });
  }
}