import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css'
})
export class EditProduct {
  id: number = 0;
  name: string = '';
  orderdate: string = '';
  ordertime: string = '';
  message: string = '';
  isoDate = '2025-08-08T18:30:00.000Z';


  //api           read the route parameter edit/1      navigation
  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) {
  }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam !== null) {
        this.id = +idParam;
        this.fetchProduct();
      }
    })
    // this.orderdate = this.formatDateForInput(this.isoDate);
  }
  
  formatDateForInput(dateString: string): string {
    return dateString.split('T')[0]; // "2025-08-08"
  }
  fetchProduct() {
    this.http.get('http://localhost:3000/getProduct/' + this.id)
      .subscribe((response: any) => {
        const product = response[0];
        this.name = product.name;
        this.orderdate = product.orderdate;
        this.ordertime = product.ordertime;
      },
        (error) => { console.error('Error in fetch', error); }
      );
  }

  updateProduct() {
    const product = {
      id: this.id,
      name: this.name,
      orderdate: this.orderdate,
      ordertime: this.ordertime
    };

    this.http.put('http://localhost:3000/updateProduct', product)
      .subscribe((response: any) => {
        this.message = response.message;
        this.router.navigate(['/view'])  //when ever u want to go to a router end point
      },
        (error) => { console.error('Error in fetch', error); }
      );


  }


}
