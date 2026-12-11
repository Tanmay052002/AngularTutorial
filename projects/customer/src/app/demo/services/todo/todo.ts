
import { Component, inject, OnInit, signal } from '@angular/core';
import { TodoService } from '../todo';
import { ITodo } from '../../../Model/todo.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-todo',
  imports: [CommonModule, FormsModule],
  templateUrl: './todo.html',
  styleUrl: './todo.css',
})
export class Todo implements OnInit {

  readonly todoService = inject(TodoService);

  // Todo collection
  todoCollection = signal<ITodo[]>([]);

  // Selected todo
  selectedTodo = signal<ITodo | null>(null);

  // Form properties
  todoTitle = '';
  searchId: number | null = null;

  ngOnInit(): void {
    this.loadTodos();
  }

  // Fetch all todos
  loadTodos() {
    this.todoService.fetchAll().subscribe({
      next: todos => {
        this.todoCollection.set(todos);
      },
      error: err => console.error(err)
    });
  }

  // Add todo
  onAddTodo() {
    if (!this.todoTitle.trim()) return;

    this.todoService.create(this.todoTitle).subscribe({
      next: newTodo => {
        this.todoCollection.update(todos => [
          newTodo,
          ...todos
        ]);

        this.todoTitle = '';
      },
      error: err => console.error(err)
    });
  }

  // Fetch todo by ID
  onFetchTodo() {
    if (this.searchId === null) return;

    this.todoService.fetch(this.searchId).subscribe({
      next: todo => {
        this.selectedTodo.set(todo);
      },
      error: err => {
        this.selectedTodo.set(null);
        console.error('Todo not found', err);
      }
    });
  }

  // Delete todo by ID
  onDeleteTodo(id: number) {
    this.todoService.delete(id).subscribe({
      next: () => {

        this.todoCollection.update(todos =>
          todos.filter(todo => todo.id !== id)
        );

        if (this.selectedTodo()?.id === id) {
          this.selectedTodo.set(null);
        }
      },
      error: err => console.error('Unable to delete todo', err)
    });
  }

}
