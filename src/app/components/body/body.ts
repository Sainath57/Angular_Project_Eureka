import { Component } from '@angular/core';
import {Databinding} from '../databinding/databinding';
import {Directives} from '../directives/directives';
import {MyModel} from '../my-model/my-model';
import {UserList} from '../user-list/user-list';
import {ProductList} from '../product-list/product-list';
import {PipeDemo} from '../pipe-demo/pipe-demo';
import {ParentDemo} from '../parent-demo/parent-demo';
import {EmployeeCrud} from '../employee-crud/employee-crud';
import { Demo1 } from '../demo1/demo1';
import { Demo2 } from '../demo2/demo2';
import {EmployeeComponent} from '../employee-component/employee-component';
import {HttpDemo1} from '../http-demo1/http-demo1';
import {CommentList} from '../comment-list/comment-list';
import {EmployeeList} from '../employee-list/employee-list';
import {UserCrudHttp} from '../user-crud-http/user-crud-http';
import {ObservableDemo1} from '../observable-demo1/observable-demo1';
import {ObservableDemo2} from '../observable-demo2/observable-demo2';
import {SubjectDemo1} from '../subject-demo1/subject-demo1';
import {AlbumList} from '../album-list/album-list';
import {SignalDemo1} from '../signal-demo1/signal-demo1';
import {EmployeeSubject} from '../employee-subject/employee-subject';
import {FormDemo1} from '../form-demo1/form-demo1';
import {ModelDrivenForm} from '../model-driven-form/model-driven-form';
import {TodosSignal} from '../todos-signal/todos-signal';
import {DynamicForm} from '../dynamic-form/dynamic-form';
import {RouterOutlet} from '@angular/router';

@Component({
  selector: 'app-body',
  imports: [
    Databinding,
    Directives,
    MyModel,
    UserList,
    ProductList,
    PipeDemo,
    ParentDemo,
    EmployeeCrud,
    Demo1,
    Demo2,
    EmployeeComponent,
    HttpDemo1,
    CommentList,
    EmployeeList,
    UserCrudHttp,
    ObservableDemo1,
    ObservableDemo2,
    SubjectDemo1,
    AlbumList,
    SignalDemo1,
    EmployeeSubject,
    FormDemo1,
    ModelDrivenForm,
    TodosSignal,
    DynamicForm,
    RouterOutlet
  ],
  templateUrl: './body.html',
  styleUrl: './body.css',
})
export class Body {
  flag = true;
}
