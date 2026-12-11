import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CountryCodePipe } from '../country-code-pipe';
import { ReverseStringPipe } from '../reverse-string-pipe';
import { FilterPipe } from '../filter-pipe';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-pipe-demo',
  imports: [FormsModule, CommonModule, CountryCodePipe, ReverseStringPipe, FilterPipe, FormsModule],
  templateUrl: './pipe-demo.html',
  styleUrl: './pipe-demo.css',
})
export class PipeDemo {
  product = {
    title: 'iPhone 18',
    price: 3499,
    qty: 1234.56789,
    launchDate: new Date('Sept 11, 2026'),
    marketShare: 0.56,
    availableCountries: ['India', 'US', 'France']
  }

  promise = new Promise((resolve, reject) => {
    setTimeout(() => resolve('Data from remote server arrived'), 3000);
  });

  contactNumber: number = 9876543219;

  todoCollection = [
    { label: 'Learn Angular', status: "pending" },
    { label: 'Learn React', status: "completed" },
    { label: 'Learn Vue', status: "pending" },
    { label: 'Learn Svelte', status: "completed" },
  ]

  filterStatus = "";

  addTodo() {
    // this.todoCollection.push({ label: 'New Item', status: 'pending' });
    this.todoCollection = [{ label: 'New Item', status: 'pending' }, ...this.todoCollection];

  }

}
