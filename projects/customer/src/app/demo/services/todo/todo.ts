import { Component, inject, OnInit } from '@angular/core';
import { TodoService } from '../todo';
import { ITodo } from '../../../Model/todo.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-todo',
  imports: [CommonModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {

  readonly todoService = inject(TodoService);
  todoCollection!: ITodo[];
  ngOnInit(): void {
    this.todoService.fetchAll()
      .subscribe((todos) => (this.todoCollection = todos));
  }
}
