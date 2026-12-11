import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { CourseService } from '../courses/services/course';
import { ICourse } from '../Model/course.model';

export const courseResolver: ResolveFn<ICourse> = (route, state) => {
  const service = inject(CourseService);

  const courseId = route.paramMap.get("courseId");


  return service.fetch(courseId!);
};
