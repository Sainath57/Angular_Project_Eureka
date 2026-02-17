import { Component } from '@angular/core';
import {EmployeeTable} from '../employee-table/employee-table';
import {EmployeeAdd} from '../employee-add/employee-add';
import Snackbar from 'awesome-snackbar';

@Component({
  selector: 'app-employee-crud',
  imports: [
    EmployeeTable,
    EmployeeAdd
  ],
  templateUrl: './employee-crud.html',
  styleUrl: './employee-crud.css',
})
export class EmployeeCrud {

  employees = [
    { "eId": 101, "name": "sanjay", "sal": 5000, "gender": "male" },
    { "eId": 104, "name": "geeta", "sal": 8000, "gender": "female" },
    { "eId": 103, "name": "sameer", "sal": 7000, "gender": "male" },
    { "eId": 102, "name": "sita", "sal": 9000, "gender": "female" },
    { "eId": 105, "name": "deepak", "sal": 8000, "gender": "male" }
  ]

  addEmployees(employee : {eId:number, name:string, sal:number, gender:string}){
    if(employee.eId && employee.name && !this.employees.find(emp => emp.eId === employee.eId) ){
      this.employees.push({eId:employee.eId, name:employee.name, sal:employee.sal, gender:employee.gender});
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

  deleteEmployees(e:{eId:number}) {
    let isConfirmed = confirm(`Are you sure to delete the Employee with id: ${e.eId} ?`);
    if(isConfirmed){
      this.employees = this.employees.filter(emp => emp.eId !== e.eId)
    }
  }
}
