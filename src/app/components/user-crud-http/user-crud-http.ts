import {Component, inject, signal, WritableSignal} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {ReactiveFormsModule} from '@angular/forms';
import {map, Observable} from 'rxjs';
import {Employee} from '../../models/employee';
import {AsyncPipe} from '@angular/common';
import {UserCrudService} from '../../services/user-crud-service';
import {subscribe} from 'node:diagnostics_channel';

@Component({
  selector: 'app-user-crud-http',
  imports: [
    ReactiveFormsModule,
  ],
  templateUrl: './user-crud-http.html',
  styleUrl: './user-crud-http.css',
})
export class UserCrudHttp {

  isLoading = true;

  userCrudService = inject(UserCrudService);

  employeeArr: WritableSignal<Employee[]> = signal([]);

  ngOnInit() {
    this.userCrudService.getAllEmployees().subscribe(
      (response: Employee[]) => {
        this.isLoading = false;
        this.employeeArr.set(response);
        // this.isLoading = true;
    })
  }

  // deleteEmployee(id: number) : Observable<void>{
  //   let isConfirmed = confirm(`Are you sure to delete the Employee with id: ${employee.id} ?`);
  //   if(isConfirmed){
  //     // this.employees = this.employees.filter(emp => emp.id !== eId)
  //     return this.httpClient.delete<void>(`http://localhost:3000/employees/${id}`);
  //   }
  // }

  deleteEmployee(id: number) {
    console.log(id);
    this.userCrudService.deleteEmployee(id).subscribe(
      {
        next: () => console.log('Employee deleted successfully'),
        error: err => console.error(err)
      }
    );
  }


  addEmployees(id: number, firstName: string, lastName: string, salary: number, gender: string, email: string) {
    this.isLoading = true;
    this.userCrudService.addEmployee(new Employee(id,firstName,lastName, gender, salary, email)).subscribe((emp => console.log("Employee added successfully", emp)));
    this.isLoading = false;
  }

  updateEmployees(id: number, firstName: string, lastName: string, salary: number, gender: string, email: string) {
    this.isLoading = true;
    this.userCrudService.updateEmployee(id, firstName, lastName, salary, gender, email).subscribe((emp => console.log("Employee added successfully", emp)));
    this.isLoading = false;
  }

}
