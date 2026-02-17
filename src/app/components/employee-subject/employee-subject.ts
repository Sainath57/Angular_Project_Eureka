import {Component, inject, signal} from '@angular/core';
import {EmployeeSubjectService} from '../../services/employee-subject-service';
import {FormsModule} from '@angular/forms';
import {Employee} from '../../models/employee';

@Component({
  selector: 'app-employee-subject',
  imports: [
    FormsModule
  ],
  templateUrl: './employee-subject.html',
  styleUrl: './employee-subject.css',
})
export class EmployeeSubject {

  employeeArr:any = signal([]);

  constructor(private employeeSubject: EmployeeSubjectService) { }

  ngOnInit() {
    this.employeeSubject.employee$.subscribe(res => this.employeeArr.set(res));
  }

  deleteEmployee(id:number) {
    console.log("Hello1");
    this.employeeSubject.clearEmployee(id);
  }

  addEmployees(id: number, firstName: string, lastName: string, salary: number, gender: string, email: string) {
    this.employeeSubject.addEmployee(new Employee(id,firstName,lastName, gender, salary, email));
  }
}
