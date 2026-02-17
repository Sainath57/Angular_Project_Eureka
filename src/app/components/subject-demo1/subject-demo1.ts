import { Component } from '@angular/core';
import {AsyncSubject, BehaviorSubject, ReplaySubject, Subject} from 'rxjs';

@Component({
  selector: 'app-subject-demo1',
  imports: [],
  templateUrl: './subject-demo1.html',
  styleUrl: './subject-demo1.css',
})
export class SubjectDemo1 {

  ngOnInit() {
    // this.subject_demo();
    // this.behaviour_subject_demo();
    // this.replay_subject_demo();
    this.async_subject_demo();
  }

  subject_demo() {
    let carSubject = new Subject();
    carSubject.next("Tata");
    carSubject.subscribe((val) => console.log('Subscriber-1:', val));
    carSubject.next("Honda");
    carSubject.subscribe((val) => console.log('Subscriber-2:', val));
    carSubject.next("Maruti");
  }

  behaviour_subject_demo() {
    let carSubject = new BehaviorSubject('');
    carSubject.next("Tata");
    carSubject.subscribe((val) => console.log('Subscriber-1:', val));
    carSubject.next("Honda");
    carSubject.subscribe((val) => console.log('Subscriber-2:', val));
    carSubject.next("Maruti");
  }

  replay_subject_demo() {
    let carSubject = new ReplaySubject();
    carSubject.next("Tata");
    carSubject.subscribe((val) => console.log('Subscriber-1:', val));
    carSubject.next("Honda");
    carSubject.subscribe((val) => console.log('Subscriber-2:', val));
    carSubject.next("Maruti");
  }

  async_subject_demo() {
    let carSubject = new AsyncSubject();
    carSubject.next("Tata");
    carSubject.subscribe((val) => console.log('Subscriber-1:', val));
    carSubject.next("Honda");
    carSubject.subscribe((val) => console.log('Subscriber-2:', val));
    carSubject.next("Maruti");
    carSubject.complete();
    carSubject.next("value after complete");
    carSubject.subscribe((val) => console.log('Subscriber-3:', val));
  }
}
