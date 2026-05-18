import { AsyncPipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { combineLatest, map, Observable, startWith } from 'rxjs';
import { Course } from '../../models/course.model';
import { CoursesService } from '../../services/courses.service';

@Component({
  selector: 'app-courses-filter-page',
  standalone: true,
  imports: [ReactiveFormsModule, AsyncPipe],
  templateUrl: './courses-filter-page.component.html',
  styleUrl: './courses-filter-page.component.css',
})
export class CoursesFilterPageComponent implements OnInit {
  private readonly coursesService = inject(CoursesService);

  readonly searchControl = new FormControl('', { nonNullable: true });
  readonly categoryControl = new FormControl('', { nonNullable: true });

  readonly categories = ['Frontend', 'Backend', 'DevOps'];

  filteredCourses$!: Observable<Course[]>;

  ngOnInit(): void {
    const searchQuery$ = this.searchControl.valueChanges.pipe(
      startWith(this.searchControl.value),
    );

    const selectedCategory$ = this.categoryControl.valueChanges.pipe(
      startWith(this.categoryControl.value),
    );

    this.filteredCourses$ = combineLatest([
      this.coursesService.getCourses(),
      searchQuery$,
      selectedCategory$,
    ]).pipe(
      map(([courses, searchQuery, category]) => {
        let result = courses;
        const normalized = searchQuery.trim().toLowerCase();

        if (normalized) {
          result = result.filter((course) =>
            course.title.toLowerCase().includes(normalized),
          );
        }

        if (category) {
          result = result.filter((course) => course.category === category);
        }

        return result;
      }),
    );
  }
}
