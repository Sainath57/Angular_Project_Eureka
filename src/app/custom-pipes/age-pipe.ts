import { Pipe, PipeTransform } from '@angular/core';
import {formatDate} from '@angular/common';

@Pipe({
  name: 'age',
})
export class AgePipe implements PipeTransform {

  transform(dob: Date): string {
    let todayDate = new Date();
    let birthDate = new Date(dob);

    console.log(`${todayDate}, ${birthDate}`);

    let age = todayDate.getFullYear() - birthDate.getFullYear();
    let monthDiff = todayDate.getMonth() - birthDate.getMonth();
    let dayDiff = todayDate.getDate() - birthDate.getDate();

    if(monthDiff < 0 || (monthDiff === 0 && dayDiff < 0)){
      age--;
    }


    return `${age} years old`;
  }

  //create a custom pipe called 'age' which takes a date as input and returns the age in years.
  // input : 04-06-2020
  // output : 5 years old

}
