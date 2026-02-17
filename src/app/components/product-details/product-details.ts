import {Component, inject, signal} from '@angular/core';
import {HttpClient, HttpParams} from '@angular/common/http';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Location} from '@angular/common';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {Zoomin} from '../../custom-directives/zoomin';

@Component({
  selector: 'app-product-details',
  imports: [
    FaIconComponent,
    RouterLink,
    Zoomin
  ],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  product:any = signal({});

  httpClient = inject(HttpClient);
  activatedRoute = inject(ActivatedRoute);
  location = inject(Location);

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe((queryParams) => {
      console.log("Query Params: ",queryParams);
      // const params = new HttpParams(queryParams);
      // console.log("Params: ",params);
      // this.httpClient.get(`https://fakestoreapi.com/products`, {params}).subscribe(response => {
      //   console.log("Response: ", response);
      //   this.product.set(response);
      //   console.log("Response: ", response);
      // })
      this.product = queryParams;
    });
  }

  goback() {
    this.location.back();
  }
}
