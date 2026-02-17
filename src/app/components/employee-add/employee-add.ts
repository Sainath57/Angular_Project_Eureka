import {Component, EventEmitter} from '@angular/core';
import {ReactiveFormsModule} from "@angular/forms";

@Component({
  selector: 'app-employee-add',
    imports: [],
  templateUrl: './employee-add.html',
  styleUrl: './employee-add.css',
  outputs:['addEvent']
})
export class EmployeeAdd {

  addEvent = new EventEmitter<{eId:number, name:string, sal:number, gender:string}>();
  sendAddEventToParent(eId: number, name: string, sal: number, gender: string) {
    console.log("Added Employee");
    this.addEvent.emit({eId:eId, name:name, sal:sal, gender:gender});
  }
}
