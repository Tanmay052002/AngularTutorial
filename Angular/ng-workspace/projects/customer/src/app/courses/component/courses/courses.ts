import { Component, inject, OnInit, signal } from '@angular/core';
import { CourseService } from '../../services/course';

import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterOutlet } from '@angular/router';
import { ICourse } from '../../../Model/course.model';

@Component({
  selector: 'app-courses',
  imports: [CommonModule, RouterOutlet],
  templateUrl: './courses.html',
  styleUrl: './courses.css',
})
export class Courses implements OnInit {
  courses = signal<ICourse[]>([]);
  service = inject(CourseService);
  router = inject(Router);
  route = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.queryParams.subscribe((params) => {
      const { deletedItemId } = params;
      if (deletedItemId) {
        this.courses.update((prevCourses) =>
          prevCourses.filter((course) => course.id !== deletedItemId),
        );
      }
    });
    this.service.fetchAll().subscribe((courses) => this.courses.set(courses));
  }

  onSelectCourse(courseId: string) {
    this.router.navigate(['/courses/' + courseId]);
  }
}