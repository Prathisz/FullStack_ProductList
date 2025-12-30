import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent {

  api = "http://localhost:3000/api/products";

  products: any[] = [];

  product = {
    _id: '',
    productCode: '',
    productName: '',
    category: '',
    price: 0
  };

  constructor(private http: HttpClient) {
    this.getProducts();
  }

  getProducts() {
    this.http.get<any[]>(this.api).subscribe(data => this.products = data);
  }

saveProduct() {
  const data = {
    productCode: this.product.productCode,
    productName: this.product.productName,
    category: this.product.category,
    price: this.product.price
  };

  this.http.post(this.api, data).subscribe(() => {
    this.getProducts();
    this.clear();
  });
}


  editProduct(p: any) {
    this.product = { ...p };
  }

  updateProduct() {
    this.http.put(this.api + '/' + this.product._id, this.product)
      .subscribe(() => {
        this.getProducts();
        this.clear();
      });
  }

  deleteProduct(id: string) {
    this.http.delete(this.api + '/' + id).subscribe(() => this.getProducts());
  }

  clear() {
  this.product = {
    _id: '',
    productCode: '',
    productName: '',
    category: '',
    price: 0
  };
}

}
