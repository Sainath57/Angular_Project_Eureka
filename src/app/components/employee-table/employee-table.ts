import {Component, EventEmitter} from '@angular/core';

@Component({
  selector: 'app-employee-table',
  imports: [],
  templateUrl: './employee-table.html',
  styleUrl: './employee-table.css',
  inputs:['employees', 'index'],
  outputs: ['deleteEvent']
})
export class EmployeeTable {
  employees:any;
  index:any;

  deleteEvent = new EventEmitter<{eId:number}>();
  sendDeleteEventToParent(eId:number){
    console.log("eId:",eId);
    console.log("Delete Button Pressed")
    this.deleteEvent.emit({eId});
  }
}
