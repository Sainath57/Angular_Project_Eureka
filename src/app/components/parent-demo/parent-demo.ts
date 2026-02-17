import {Component, ViewChild} from '@angular/core';
import {Child1Demo} from '../child1-demo/child1-demo';
import {Child2Demo} from '../child2-demo/child2-demo';
import {FormsModule} from '@angular/forms';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-parent-demo',
  imports: [
    Child1Demo,
    Child2Demo,
    FormsModule,
    JsonPipe
  ],
  templateUrl: './parent-demo.html',
  styleUrl: './parent-demo.css',
})
export class ParentDemo {

  @ViewChild('mybox1') myInputBox:any;

  user = { name: 'sanjay', role: 'trainer', address: 'bangalore' };
  a = 10;

  addressParent:string = '';

  receiveDataFromChild(addressFromChild :any) {
    this.addressParent = addressFromChild;
  }

  constructor() {
    this.a = 100
    console.log("Parent constructor")
    console.log(this.myInputBox);
  }
  ngOnChanges() {
    console.log('Parent ngOnChanges');
  }
  ngDoCheck() {
    console.log('Parent ngDoCheck');
  }
  // ngAfterContentChecked() {
  //   console.log('Parent ngAfterContentChecked')
  // }
  ngAfterViewInit() {
    console.log('Parent ngAfterViewInit');
    console.log(this.myInputBox);
    this.myInputBox.nativeElement.focus();
  }
  // ngAfterViewChecked() {
  //   console.log('Parent ngAfterViewChecked');
  // }
}
