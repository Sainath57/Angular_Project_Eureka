import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {map, Observable} from 'rxjs';
import {Employee} from '../models/employee';

@Injectable({
  providedIn: 'root',
})
export class UserCrudService {

  httpClient = inject(HttpClient);

  getAllEmployees(): Observable<Employee[]> {
    return this.httpClient.get<Employee[]>('http://localhost:3000/employees').pipe(
      map((responseArr: Employee[]) => {
        return responseArr.map((empInfo: Employee) => {
          let { id, firstName, lastName, gender, sal, email } = empInfo;
          return new Employee(id, firstName, lastName, gender, sal, email);
        });
      })
    );
  }

  deleteEmployee(id: number) : Observable<void>{
    return this.httpClient.delete<void>(`http://localhost:3000/employees/${id}`);
  }

  // addEmployee(id:number,
  //             firstName:string,
  //             lastName:string,
  //             gender:string,
  //             sal:number,
  //             email:string){

    addEmployee(employee:Employee): Observable<Employee>{
    return this.httpClient.post<Employee>(`http://localhost:3000/employees/`,employee).pipe(
      map((empInfo : Employee) =>{
        let { id, firstName, lastName, gender, sal, email } = empInfo;
        return new Employee(id, firstName, lastName, gender, sal, email);
        }
      )
    );
  }

  updateEmployee(id: number, firstName: string, lastName: string, salary: number, gender: string, email: string) : Observable<Employee>{
    const updatePayload: any = {};

    if (firstName) updatePayload.firstName = firstName;
    if (lastName) updatePayload.lastName = lastName;
    if (gender) updatePayload.gender = gender;
    if (email) updatePayload.email = email;
    if (salary !== undefined && salary !== null) {
      updatePayload.salary = salary;
    }

    return this.httpClient
      .patch<Employee>(`http://localhost:3000/employees/${id}`, updatePayload)
      .pipe(
        map(empInfo => {
          const { id, firstName, lastName, gender, sal, email } = empInfo;
          return new Employee(id, firstName, lastName, gender, sal, email);
        })
      );
  }

}
