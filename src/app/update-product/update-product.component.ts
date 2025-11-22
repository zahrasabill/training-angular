import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../product.service';
import { Product } from '../models/product';

@Component({
  selector: 'app-update-product',
  templateUrl: './update-product.component.html',
  styleUrls: ['./update-product.component.css']
})
export class UpdateProductComponent implements OnInit {
  product: Product = {} as Product;
  loading = false;
  error = '';

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = idParam ? +idParam : null;
    if (id !== null) {
      this.loadProduct(id);
    }
  }

  loadProduct(id: number) {
    this.loading = true;
    this.productService.getAll().subscribe({
      next: (response) => {
        const foundProduct = response.products.find(p => p.id === id);
        if (foundProduct) {
          this.product = foundProduct;
        } else {
          this.error = 'Product not found';
        }
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error loading product';
        this.loading = false;
        console.error(err);
      }
    });
  }

  updateProduct() {
    this.loading = true;
    this.productService.update(this.product.id, this.product).subscribe({
      next: (updatedProduct) => {
        alert('Product updated successfully! The request method PUT can be seen in the network tab.');
        this.loading = false;
        // No navigation after update, stays on this page
      },
      error: (err) => {
        this.error = 'Error updating product';
        this.loading = false;
        console.error(err);
      }
    });
  }
}
