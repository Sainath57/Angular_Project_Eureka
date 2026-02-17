import {ChangeDetectorRef, Component, Input} from '@angular/core';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-child1-demo',
  imports: [
    JsonPipe
  ],
  templateUrl: './child1-demo.html',
  styleUrl: './child1-demo.css',
  inputs:['a', 'userName', 'user']
})
export class Child1Demo {
  a:any
  userName:any;
  user:any;

  constructor(private cdr: ChangeDetectorRef) {
    console.log('child-1 constructor')
  }
  ngOnChanges(myChanges: any) {
    console.log('child-1 ngOnChanges', myChanges)
  }
  ngOnInit() {
    console.log('child-1 ngOnInit');
  }
  ngDoCheck() { // when parent's object data changes, onchanges is not called
    // but docheck is called
    console.log('child-1 ngDoCheck');
    this.cdr.markForCheck();
  }
}
