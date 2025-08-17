import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {
  id: number = 0;
  name: string = '';
  orderdate: string = '';
  ordertime: string = '';
  message: string = '';

  constructor(private http: HttpClient) {

  }

  addProduct() {
    const product = {
      id: this.id,
      name: this.name,
      orderdate: this.orderdate,
      ordertime: this.ordertime
    };

    this.http.post('http://localhost:3000/addProduct', product)
      .subscribe(
        (response: any) => {console.log(response); this.message = response.message;console.log(this.message) },
        (error) => { console.error('error adding the product', error); }
      )
  }
}
