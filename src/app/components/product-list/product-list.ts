import { Component } from '@angular/core';
import productData from './product-data';
import {FormsModule} from '@angular/forms';
import {FontAwesomeModule} from '@fortawesome/angular-fontawesome';
import {faStar as faStarSolid, faStarHalf} from '@fortawesome/free-solid-svg-icons';
import {faStar as faStarRegular} from '@fortawesome/free-regular-svg-icons';
import * as data from '../user-list/user-data.json';
import {CommonModule} from '@angular/common';
import {NgxPaginationModule} from 'ngx-pagination';
import Swal from 'sweetalert2';
import Snackbar from 'awesome-snackbar/src/snackbar';
import {CharOnly} from '../../custom-directives/char-only';
import {Highlight} from '../../custom-directives/highlight';
import {Zoomin} from '../../custom-directives/zoomin';
import {Alphanumeric} from '../../custom-directives/alphanumeric';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-product-list',
  imports: [
    FormsModule,
    FontAwesomeModule,
    CommonModule,
    NgxPaginationModule,
    // CharOnly,
    Highlight,
    Zoomin,
    Alphanumeric,
    RouterLink,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductList {
  // https://fakestoreapi.com/products
  productArr = productData;
  //faStar = faStar
  starArr = [1,2,3,4,5]

  //Assignent
// -implement search functionality (Search By Title)
// -implement sort functionality (Price Asc, Price desc)
// -Show a dropdown for categories, When a category is selected, filter products.

  userRating : number = 0;
  productArrUsrRating = productData.map((product) => ({
    ...product,
    rating:{...product.rating, userRating: this.userRating}
  }));

  categories = new Set(productData.map(product => product.category));
  constructor(){
    //console.log("Categories",this.categories);
    console.log(this.employees);
  }

  searchBy:string = "";
  sortBy: string = "";
  selectedCategory: string = "";

  searchSortFilter(){

    let resultArr = [...this.productArrUsrRating];
    resultArr = resultArr.filter(product => product.title.toLowerCase().includes(this.searchBy.toLowerCase()))

    if (this.sortBy === "asc") {
      resultArr.sort((a, b) => a.price - b.price);
    } else if (this.sortBy === "desc") {
      resultArr.sort((a, b) => b.price - a.price);
    }

    if(this.selectedCategory) {
      resultArr =  resultArr.filter(product => product.category === this.selectedCategory);
    }

    this.productArrUsrRating = resultArr;
  }

  getStarType(rating:number, index: number){
    const exactRating = rating;
    const fullRating = Math.floor(rating);
    if (index <= fullRating) {
      return faStarSolid;
    } else if (index == fullRating + 1) {
      return faStarHalf;
    } else {
      return faStarRegular;
    }
  }

  setUserRating(product: any, index: number){
    // if(index <= this.userRating){
    //   this.userRating = yourRating;
    //   return faStarSolid;
    // }
    // else{
    //   return faStarRegular;
    // }
    if (!product.rating.userRating) product.rating.count++;
    product.rating.userRating = index;
  }
  getUserRating(rating:any, index:number){
    if(index <= rating){
      return faStarSolid
    }
    else{
      return faStarRegular;
    }
  }

  p = 1; //current page

  openAlert() {
    Swal.fire('Page Saved', 'Your page saved succesfully!!!', 'success')
  }

  openSnackBar() {
    new Snackbar('Helloooo, Good Morning',
      {position: 'top-center', theme: 'light', timeout: 5000, actionText: 'X'}
    );
  }

//   Assignment
// =========
//   create 1 EmployeeCRUD component
//   display list of employees in a table(data comes from an array)✅
//   every row should have 'delete' button to delete Employee (ask user confirmation)✅
//   every row should have 'view' button , view the details of selected employee in a model (bootstrap Modal)✅
//   add a new employee to the table (insert a new record to the array)✅
//   use SnackBar to display message ('Employee Added Successfully' - message should be maintained in a constant file)✅
//   use font-awesome to display any icons (star , delete, edit)

  employees = [
    { "eId": 101, "name": "sanjay", "sal": 5000, "gender": "male" },
    { "eId": 104, "name": "geeta", "sal": 8000, "gender": "female" },
    { "eId": 103, "name": "sameer", "sal": 7000, "gender": "male" },
    { "eId": 102, "name": "sita", "sal": 9000, "gender": "female" },
    { "eId": 105, "name": "deepak", "sal": 8000, "gender": "male" }
  ]

  addEmployees(eId:number, name:string, sal:number, gender:string){
    if(eId && name && !this.employees.find(emp => emp.eId === eId) ){
      this.employees.push({eId:eId, name:name, sal:sal, gender:gender});
      new Snackbar('Employee added successfully',
          {position: 'top-center', theme: 'light', timeout: 5000, actionText: '✅'}
        );
    }
    else{
      new Snackbar('Error in adding Employee. Please check the data',
          {position: 'top-center', theme: 'light', timeout: 5000, actionText: '❌'}
        );
    }
  }

  deleteEmployees(eId:number){
    let isConfirmed = confirm(`Are you sure to delete the Employee with id: ${eId} ?`);
    if(isConfirmed){
      this.employees = this.employees.filter(emp => emp.eId !== eId)
    }
  }

  selectedEmployee: any = null
  viewEmployee(emp:any){
      this.selectedEmployee = emp;
  }
}
