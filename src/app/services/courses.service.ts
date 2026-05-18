import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { Course } from '../models/course.model';

@Injectable({ providedIn: 'root' })
export class CoursesService {
  private readonly courses: Course[] = [
    { id: 1, title: 'Вступ до JavaScript', category: 'Frontend', duration: 12 },
    { id: 2, title: 'TypeScript для початківців', category: 'Frontend', duration: 10 },
    { id: 3, title: 'Angular: основи', category: 'Frontend', duration: 18 },
    { id: 4, title: 'RxJS у реальних проєктах', category: 'Frontend', duration: 8 },
    { id: 5, title: 'Node.js API', category: 'Backend', duration: 14 },
    { id: 6, title: 'Бази даних SQL', category: 'Backend', duration: 16 },
    { id: 7, title: 'Docker Essentials', category: 'DevOps', duration: 6 },
  ];

  getCourses(): Observable<Course[]> {
    return of(this.courses).pipe(delay(100));
  }
}
