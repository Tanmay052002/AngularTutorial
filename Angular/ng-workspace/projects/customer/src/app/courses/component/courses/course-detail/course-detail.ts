import { Component, inject, input, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CourseService } from '../../../services/course';
import { CommonModule } from '@angular/common';
import { ICourse } from '../../../../Model/course.model';

@Component({
  selector: 'app-course-detail',
  imports: [RouterLink, CommonModule],
  templateUrl: './course-detail.html',
  styleUrl: './course-detail.css',
})
export class CourseDetail implements OnInit {

  course = input.required<ICourse>();
  route = inject(ActivatedRoute);
  router = inject(Router);
  service = inject(CourseService);
  // course = signal<ICourse>({ id: '', title: '', duration: 0 });

  ngOnInit(): void {
    // this.route.params.subscribe((params) => {
    //   const { courseId } = params;
    //   this.service.fetch(courseId).subscribe((course) => {
    //     this.course.set(course);
    //   });
    // });
  }

  onDelete() {
    const deletedItemId = this.course().id;
    this.service.delete(this.course().id).subscribe(() => {
      this.router.navigate(['/courses'], { queryParams: { deletedItemId } });
    });
  }
}