import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-update-product',
  templateUrl: './update-product.component.html',
  styleUrls: ['./update-product.component.css']
})
export class UpdateProductComponent implements OnInit {
  productForm: FormGroup;
  productId: number | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private fb: FormBuilder
  ) {
    this.productForm = this.fb.group({
      brand: [''],
      description: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(0)]],
    });
  }

  ngOnInit(): void {
    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.productId) {
      this.loadProduct();
    }
  }

  loadProduct(): void {
    this.http.get<any>(`https://dummyjson.com/products/${this.productId}`)
      .subscribe({
        next: (product) => {
          this.productForm.patchValue({
            brand: product.brand,
            description: product.description,
            price: product.price,
          });
        },
        error: (err) => {
          console.error('Error loading product:', err);
          alert('Gagal memuat data produk.');
        }
      });
  }

  onSubmit(): void {
    if (this.productForm.valid && this.productId) {
      const updatedProduct = this.productForm.value;

      this.http.put(`https://dummyjson.com/products/${this.productId}`, updatedProduct)
        .subscribe({
          next: (response) => {
            console.log('Product updated:', response);
            alert('Produk berhasil diperbarui');
            this.router.navigate(['/products']); 
          },
          error: (err) => {
            console.error('Error updating product:', err);
            alert('Gagal memperbarui produk.');
          }
        });
    }
  }

  onCancel(): void {
    this.router.navigate(['/products']);
  }
}