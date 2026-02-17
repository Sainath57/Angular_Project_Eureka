import { Component } from '@angular/core';
import {FormGroup, FormsModule, NgForm} from '@angular/forms';
import {CommonModule} from '@angular/common';

@Component({
  selector: 'app-form-demo1',
  imports: [FormsModule, CommonModule],
  templateUrl: './form-demo1.html',
  styleUrl: './form-demo1.css',
})
export class FormDemo1 {

  formObj = {
    "firstName": "",
    "lastName": "",
    "email": "",
    "address": {
      "city": "",
      "state": "",
      "zipCode": ""
    }
  }

  submitMyForm(signUpForm: NgForm) {
    console.log(signUpForm);
    console.log(signUpForm.value);
  }
}
