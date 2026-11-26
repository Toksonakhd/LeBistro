import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map } from 'rxjs';
import { Dish } from '../models/dish.model';
import { Category } from '../models/category.model';

@Injectable({
  providedIn: 'root'
})
export class Menu {
  private http = inject(HttpClient);

  private apiUrl = 'https://srmsapi.stepacademy.ge/api/v1/enterprise';

  getDishes() {
    return this.http.get<Dish[]>(`${this.apiUrl}/dishes`);
  }

  getCategories() {
    return this.http.get<Category[]>(`${this.apiUrl}/categories`);
  }

  getDishById(id: number) {
    return this.getDishes().pipe(
      map(dishes => dishes.find(dish => dish.id === id))
    );
  }
}