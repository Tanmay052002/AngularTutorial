import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { CountryCodePipe } from '../country-code-pipe';
import { ReverseStringPipe } from '../reverse-string-pipe';

@Component({
  selector: 'app-pipe-demo',
  imports: [CommonModule, CountryCodePipe, ReverseStringPipe],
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

  conatactNumber: number = 9876543219;

}
