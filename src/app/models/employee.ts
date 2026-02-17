export class Employee { // Employee Model
  id: number;
  firstName: string;
  lastName: string;
  gender: string;
  sal: number;
  email: string

  constructor(id: number, firstName: string, lastName: string, gender: string, sal: number, email: string) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.gender = gender;
    this.sal = sal;
    this.email = email;
  }
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
  getYearlySalary(): number {
    return 12 * this.sal;
  }
}
