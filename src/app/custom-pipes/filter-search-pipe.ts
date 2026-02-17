import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filterSearch',
})
export class FilterSearchPipe implements PipeTransform {

  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }
  // declare an array of employee objects. display them in a table.
  // add a search-box above the table. create a custom-pipe to filter/search employees data.

  transform(employees : any[], searchKey: any): any[] {
    console.log("filterSearch pipe")
    if (!searchKey || !employees) {
      return employees;
    }

    let searchKeyLowerCase = searchKey.toLowerCase();

    return employees.filter(o => {
      return Object.values(o).includes(searchKeyLowerCase)
    })
  }


}
