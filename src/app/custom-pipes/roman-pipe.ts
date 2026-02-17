import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'roman',
})
export class RomanPipe implements PipeTransform {

  transform(romanNumber: number): string {

    const val = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
    const romans = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];
    let romanNum = "";
    let i = 0;

    while (romanNumber > 0) {
      let times = Math.floor(romanNumber / val[i]);
      console.log(times);
      for (let j = 0; j < times; j++) {
        romanNum += romans[i];
        console.log(romanNum);
        romanNumber -= val[i];
      }
      i++;
    }
    return romanNum;
  }

  //create a custom pipe(Roman) which takes a number as input and returns its equivalent roman value
  // input :  4    8     9
  // output : IV  VIII   IX

}
