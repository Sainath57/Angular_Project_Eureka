import {Component, inject, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {HttpClient} from '@angular/common/http';
import {Location} from '@angular/common';

@Component({
  selector: 'app-user-details',
  imports: [],
  templateUrl: './user-details.html',
  styleUrl: './user-details.css',
})
export class UserDetails {

  user:any = signal({});

  httpClient = inject(HttpClient);
  activatedRoute = inject(ActivatedRoute);
  location = inject(Location);

  ngOnInit(){
    this.activatedRoute.params.subscribe((params) => {
      this.httpClient.get(`https://jsonplaceholder.typicode.com/users/${params['id']}`).subscribe(response => {
        this.user.set(response)
      })
    });
  }

  goback() {
    this.location.back();
  }
}
