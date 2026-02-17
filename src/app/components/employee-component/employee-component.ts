import { Component } from '@angular/core';
import {EmployeeService} from '../../services/employee-service';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

@Component({
  selector: 'app-employee-component',
  imports: [
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {

  employees:any[] = [];

  constructor(protected employeeService: EmployeeService) {
  }

  ngOnInit() {
    console.log('EmployeeComponent ngOnInit');
    this.employees = this.employeeService.getAllEmployees();

    console.log(this.employeeService.getAllEmployees());

    console.log(this.employeeService.getMaleEmployees());
    console.log(this.employeeService.getFemaleEmployees());
  }

  selectedGender:string = "";
  filter(){
    if(this.selectedGender === "male"){
      this.employees = this.employeeService.getMaleEmployees();
    }
    else if(this.selectedGender === "female"){
      this.employees = this.employeeService.getFemaleEmployees();
    }
    else{
      this.employees = this.employeeService.getAllEmployees();
    }
  }

}
