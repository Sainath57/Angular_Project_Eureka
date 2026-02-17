import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodosSignal } from './todos-signal';

describe('TodosSignal', () => {
  let component: TodosSignal;
  let fixture: ComponentFixture<TodosSignal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodosSignal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TodosSignal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
