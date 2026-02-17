import {inject, Injectable} from '@angular/core';
import {BehaviorSubject, filter} from 'rxjs';
import {Employee} from '../models/employee';
import {get} from 'node:https';
import {HttpClient} from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class EmployeeSubjectService {

  private employeeSubject = new BehaviorSubject<Employee[]>([]);
  employee$ = this.employeeSubject.asObservable();

  constructor(private httpClient: HttpClient) {
    this.getEmployees()
  }

  getEmployees(){
    this.httpClient.get<Employee[]>('http://localhost:3000/employees')
      .subscribe({
        next: (response) => {
          this.employeeSubject.next(response);
        },
        error: (error) => {
          console.error('Failed to load employees', error);
        }
      });
  }

  addEmployee(employee:Employee){
    this.httpClient.post('http://localhost:3000/employees', employee).subscribe(
      {
        next: (response) => {
          const employees = this.employeeSubject.getValue();
          this.employeeSubject.next([...employees, employee]);
        },
        error: (error) => {
          console.error('Failed to add employee', error);
        }
      }
    )
  }

  clearEmployee(id : number){
    console.log("Hello2");
    this.httpClient.delete(`http://localhost:3000/employees/${id}`).subscribe();
  }
}

// .subscribe(() => {
// const currentEmployees = this.employeeSubject.value;
// const updatedEmployees = currentEmployees.filter(emp => emp.id !== id);
// this.employeeSubject.next(updatedEmployees);
// })
