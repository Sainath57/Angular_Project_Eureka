import {Component, computed, signal, Signal, WritableSignal} from '@angular/core';
import {FaIconComponent} from '@fortawesome/angular-fontawesome';
import {faTrash, faAlarmClock, faCircleCheck} from '@fortawesome/free-solid-svg-icons';
import {FormsModule} from '@angular/forms';

type ToDo = {
  toDo : string,
  completed: boolean,
}

@Component({
  selector: 'app-todos-signal',
  imports: [
    FaIconComponent,
    FormsModule
  ],
  templateUrl: './todos-signal.html',
  styleUrl: './todos-signal.css',
})
export class TodosSignal {

  colors = ['primary','secondary','success','danger','warning','info','light','dark'];


  toDoArr:WritableSignal<ToDo[]> = signal([
    {toDo: 'ToDo1', completed: false},
    {toDo: 'TODo2', completed: true},
    {toDo: 'ToDo3', completed: false}
  ]);

  completedToDos: Signal<ToDo[]> = computed(() =>
    this.toDoArr().filter(todo => todo.completed)
  );

  remainingToDos: Signal<ToDo[]> = computed(() =>
    this.toDoArr().filter(todo => !todo.completed)
  );

  addTodo(todoTask: string){
    if (!todoTask.trim()) return;
    this.toDoArr.update(arr => [
      ...arr,
      { toDo: todoTask, completed: false }
    ]);
  }

  status(completed: boolean) {
    if (!completed) {
      return faAlarmClock;
    }
    else {
      return faCircleCheck;
    }
  }

  isCompleted(todo: ToDo) {
    this.toDoArr.update(arr =>
      arr.map(val =>
        val === todo ? {...val, completed: !val.completed} : val
      )
    );
  }

  deleteToDo(todo:ToDo){
    this.toDoArr.update(arr =>
      arr.filter(val => val !== todo)
    );
  }

  protected readonly faTrash = faTrash;
}
