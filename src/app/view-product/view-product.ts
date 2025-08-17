import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { error } from 'console';


@Component({
  selector: 'app-view-product',
  standalone: false,
  templateUrl: './view-product.html',
  styleUrl: './view-product.css'
})
export class ViewProduct {


  products: any[] = [];
  message: string = ''
  constructor(private http: HttpClient) { }


  ngOnInit(): void {
    this.fetchProducts();
  }


  fetchProducts() {
    this.http.get('http://localhost:3000/getProducts')
      .subscribe(
        (response: any) => this.products = response,
        (error) => { console.error('error fetching the product', error); }
      );
  }


  deleteProduct(id: number) {
    if (confirm('Are you want to delete the id ?? ')) {
      this.http.delete('http://localhost:3000/deleteProduct/' + id)
        .subscribe(
          (response: any) => {
            this.message = response.message;
            this.fetchProducts();
          },
          (error) => { console.error('error deleting the product', error); }
        );
    }
  }

}
