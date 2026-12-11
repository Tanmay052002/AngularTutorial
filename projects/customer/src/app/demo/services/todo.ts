
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ITodo } from '../../Model/todo.model';


@Injectable({
  providedIn: 'root',
})
export class TodoService {

  private readonly httpClient = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000';

  // GET: Fetch all todos
  fetchAll() {
    return this.httpClient.get<ITodo[]>(
      `${this.baseUrl}/todos`
    );
  }

  // GET: Fetch todo by ID
  fetch(id: number) {
    return this.httpClient.get<ITodo>(
      `${this.baseUrl}/todos/${id}`
    );
  }

  // POST: Create todo
  create(todoTitle: string) {
    const todo = {
      title: todoTitle,
      status: 'pending'
    };

    return this.httpClient.post<ITodo>(
      `${this.baseUrl}/todos`,
      todo
    );
  }

  // DELETE: Delete todo by ID
  delete(id: number) {
    return this.httpClient.delete<void>(
      `${this.baseUrl}/todos/${id}`
    );
  }
}
