import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ITodo } from '../../Model/todo.model';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  readonly httpClient = inject(HttpClient);
  private readonly baseUrl = "http://localhost:3000"
  fetchAll() {
    return this.httpClient.get<ITodo[]>(`${this.baseUrl}/todos`)
    // .subscribe(todos => console.log(todos));
  }
  fetch(id: number) {

  }
  create(todo: ITodo) {

  }
  delete(id: number) {

  }

}
