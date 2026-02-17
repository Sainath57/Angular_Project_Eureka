import { Component } from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {interval} from 'rxjs';
import {OrdinalPipe} from '../../custom-pipes/ordinal-pipe';
import {FilterSearchPipe} from '../../custom-pipes/filter-search-pipe';
import {SalutationPipe} from '../../custom-pipes/salutation-pipe';
import {AgePipe} from '../../custom-pipes/age-pipe';
import {RomanPipe} from '../../custom-pipes/roman-pipe';
import {MySortPipe} from '../../custom-pipes/my-sort-pipe';

@Component({
  selector: 'app-pipe-demo',
  imports: [
    CommonModule,
    FormsModule,
    OrdinalPipe,
    FilterSearchPipe,
    SalutationPipe,
    AgePipe,
    RomanPipe,
    MySortPipe
  ],
  templateUrl: './pipe-demo.html',
  styleUrl: './pipe-demo.css',
})
export class PipeDemo {

  userName:string = "Sainath"

  mySal:number = 5000

  dateObj = new Date();

  user = {id:101, name:'Sainath', role: 'developer', salary:140000}

  cars = ['Honda', 'BMW', 'Tesla', 'Range Rover', 'Rolls Royce']

  num = interval(1000);

  cardinal : number = 21;

  romanNumber : number = 5;

  dateObj2 = new Date('2000-1-25');

  employees = [
    { "eId": 101, "name": "sanjay", "sal": 5000, "gender": "male" },
    { "eId": 104, "name": "geeta", "sal": 8000, "gender": "female" },
    { "eId": 103, "name": "sameer", "sal": 7000, "gender": "male" },
    { "eId": 102, "name": "sita", "sal": 9000, "gender": "female" },
    { "eId": 105, "name": "deepak", "sal": 8000, "gender": "male" }
  ]

  numArr = [20,50,10,40,30,10]
}
