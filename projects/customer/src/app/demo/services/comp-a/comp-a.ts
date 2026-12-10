import { Component, inject } from '@angular/core';
import { Counter } from '../counter';

@Component({
  selector: 'app-comp-a',
  imports: [],
  templateUrl: './comp-a.html',
  styleUrl: './comp-a.css',
})
export class CompA {
  readonly counterService = inject(Counter);
}
