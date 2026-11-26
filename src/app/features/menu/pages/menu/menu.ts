import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Menu as MenuService } from '../../services/menu';
import { Dish } from '../../models/dish.model';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-menu',
  imports: [FormsModule, RouterLink],
  templateUrl: './menu.html',
  styleUrl: './menu.scss'
})
export class Menu implements OnInit {
  private menuService = inject(MenuService);

  dishes = signal<Dish[]>([]);
  categories = signal<Category[]>([]);
  loading = signal(true);
  error = signal('');

  search = signal('');
  selectedCategory = signal('all');

  filteredDishes = computed(() =>
    this.dishes().filter(dish =>
      (this.selectedCategory() === 'all' ||
        dish.categorySlug === this.selectedCategory()) &&
      dish.name.toLowerCase().includes(this.search().toLowerCase())
    )
  );

  ngOnInit() {
    this.menuService.getDishes().subscribe({
      next: dishes => {
        this.dishes.set(dishes);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Failed to load dishes');
        this.loading.set(false);
      }
    });

    this.menuService.getCategories().subscribe({
      next: categories => this.categories.set(categories)
    });
  }

  selectCategory(category: string) {
    this.selectedCategory.set(category);
  }
}