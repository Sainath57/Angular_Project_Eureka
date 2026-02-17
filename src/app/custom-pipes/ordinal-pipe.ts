import {Pipe, PipeTransform} from '@angular/core';

@Pipe({
  name: 'ordinal',
  // pure: true,
  pure: false
})
export class OrdinalPipe implements PipeTransform {

  // transform(value: unknown, ...args: unknown[]): unknown {
  //   return null;
  // }

  // Create a custom pipe(ordinal) which takes a number as input and returns in ordinal format
  // input : 21,22,23,24
  // output : 21st, 22nd , 23rd, 24th

  transform(input: number): string {

    console.log("ordinal pipe...")
    let res = "";

    let rem = input % 10;
    switch (rem) {
      case 1:
        res = input + 'st';
        break;
      case 2:
        res = input + 'nd';
        break;
      case 3:
        res = input + 'rt';
        break;
      case 4:
      case 5:
      case 6:
      case 7:
      case 8:
      case 9:
      case 0:
        res = input + 'th';
        break;
      default:
        break;
    }
    return res;
  }

}
