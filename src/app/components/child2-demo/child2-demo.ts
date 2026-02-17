import {Component, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-child2-demo',
  imports: [],
  templateUrl: './child2-demo.html',
  styleUrl: './child2-demo.css',
  inputs: ['aChild2'],
  outputs: ['addressEvent']
})
export class Child2Demo {
  aChild2:any;
  userName = "Sainath";
  address = "Chantilly, VA"

  addressEvent = new EventEmitter();
  sendDataToParent() {
    this.addressEvent.emit(this.address);
  }
}
