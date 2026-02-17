import { Component } from '@angular/core';
import { FormsModule} from '@angular/forms';

@Component({
  selector: 'app-databinding',
  imports: [
    FormsModule
  ],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css',
})
export class Databinding {
  userName: string = "Sainath";
  img_url: string = 'https://miro.medium.com/1*jAwFJjRn0DYRA3fnxrR9PQ.jpeg';
  flag: boolean = false;
  max_length = 50;
  user = { name: 'Sainath', address: 'Chantilly'};
  num1: number = 10;
  num2: number = 20;

  toggleFlag() {
    this.flag = !this.flag;
  }
  addResult:number = 0;
  addition(num3: any, num4: any) {
    this.addResult = num3 + num4;
  }

  //Assignment-1
  show:boolean = true;
  showHide(){
    this.show = !this.show;
  }

  //Assignment-2
  maxChars:number = 100;
  text1:string = "";

  //Assignment-3
  text2:string = "";

  //Assignment-4
  selectedState: string = "";

  //Assignment-5
  inputType: string = "text";
  toggleInputType(){
    this.inputType = this.inputType === "text" ? "password" : "text";
  }

  //Assignment-6
  num:number = 0;
  increment(){
    this.num++;
  }
  decrement(){
    this.num--;
  }
  reset() {
    this.num = 0
  }

  //Assignment-7
  temperatureType:string = "C";
  temperature: number = 0;
  convertCelToFarh(){
      this.temperature = this.temperatureType === "C"? (this.temperature * 9/5) + 32 : (this.temperature - 32) * 5/9;
      this.temperatureType = this.temperatureType === "C"? "F" : "C";
      this.temperature = Math.round(this.temperature * 10) / 10
  }

  //Assignment-8
  operator:string = ""
  arithmeticResult:number = 0;
  arithmeticOperations(numA: number, numB: number) {
    switch (this.operator) {
      case "+":
        this.arithmeticResult = numA + numB;
        break;
      case "-":
        this.arithmeticResult = numA - numB;
        break;
      case "*":
        this.arithmeticResult = numA * numB;
        break;
      case "/":
        this.arithmeticResult = numA / numB;
        break;
      default: this.arithmeticResult = 0;
    }
  }

  //Assignment-9
  fontSize:number = 12;
  increaseFont(){
    this.fontSize = this.fontSize + 2;
  }
  decreaseFont(){
    this.fontSize = this.fontSize - 2;
  }

  //Assignment-10
  bgColour:string = "";
  newColor:string = "";
  changeColor(){
    this.bgColour = this.newColor;
  }

}
