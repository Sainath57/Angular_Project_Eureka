import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'salutation',
})
export class SalutationPipe implements PipeTransform {

  transform(name: string, gender: string): string {
    console.log(`salutation pipe ${name},${gender}`);

    if(gender === "male"){
      return "Mr. "+name;
    }
    else if(gender === "female"){
      return "Ms. "+name;
    }
    return name;
  }

  //declare an array of employee objects. display them in a table.
  // create a custom pipe 'Salutation' that will add 'mr. / miss.' before the employee name.

}
