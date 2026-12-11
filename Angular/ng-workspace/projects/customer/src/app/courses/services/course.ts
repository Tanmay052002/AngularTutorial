import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ICourse } from '../../Model/course.model';
import { count } from 'rxjs';
import { TagContentType } from '@angular/compiler';

@Injectable({
  providedIn: 'root',
})
export class CourseService {
  private readonly baseUrl = 'http://localhost:3000';
  private readonly http = inject(HttpClient);

  fetchAll() {
    return this.http.get<ICourse[]>(`${this.baseUrl}/courses`);
  }

  fetch(courseId: string) {
    return this.http.get<ICourse>(`${this.baseUrl}/courses/${courseId}`);
  }

  create(course: ICourse) {
    return this.http.post<ICourse>(`${this.baseUrl}/courses`, course, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  delete(courseId: string) {
    return this.http.delete(`${this.baseUrl}/courses/${courseId}`);
  }
}