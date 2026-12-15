import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, throwError } from 'rxjs';
import { Product, ProductResponse } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'https://dummyjson.com/products';

  /**
   * Fetches all products.
   * Demonstrates:
   * 1. HttpClient returning an Observable<ProductResponse>
   * 2. map operator: Extracts only the Product[] array from the API response
   * 3. catchError operator: Catches HTTP errors cleanly and re-throws a friendly message
   */
  getProducts(): Observable<Product[]> {
    return this.http.get<ProductResponse>(this.apiUrl).pipe(
      map((response) => response.products),
      catchError((error) => {
        console.error('Error fetching products:', error);
        return throwError(() => new Error('Failed to load products. Please try again later.'));
      })
    );
  }

  /**
   * Searches products by keyword using the DummyJSON search endpoint.
   * e.g., https://dummyjson.com/products/search?q=phone
   */
  searchProducts(query: string): Observable<Product[]> {
    const url = query.trim()
      ? `${this.apiUrl}/search?q=${encodeURIComponent(query.trim())}`
      : this.apiUrl;

    return this.http.get<ProductResponse>(url).pipe(
      map((response) => response.products),
      catchError((error) => {
        console.error('Error searching products:', error);
        return throwError(() => new Error('Search failed. Please try again.'));
      })
    );
  }
}

