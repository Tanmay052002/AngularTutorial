
import { Component, OnInit } from '@angular/core';

import {
  combineLatest,
  debounceTime,
  distinct,
  first,
  from,
  interval,
  last,
  map,
  merge,
  of,
  range,
  reduce,
  Subject,
  Subscription,
  take,
  zip
} from 'rxjs';

@Component({
  selector: 'app-observable-demo',
  imports: [],
  templateUrl: './observable-demo.html',
  styleUrl: './observable-demo.css',
})
export class ObservableDemo implements OnInit {

  interval$ = interval(1000);

  friends = ['Monica', 'Ross', 'Rachel', 'Joey'];

  from$ = from(this.friends);
  of$ = of('Hello World');

  search$ = new Subject<string>();

  unSub$ = new Subscription();

  ngOnInit(): void {
    this.setupDebounce();
  }

  // Debounce subscription
  setupDebounce() {
    this.unSub$.add(
      this.search$
        .pipe(debounceTime(500))
        .subscribe(value => {
          console.log('Search Value:', value);
        })
    );
  }

  // 1. RANGE
  onRange() {
    this.unSub$.add(
      range(1, 5).subscribe(value => {
        console.log('Range:', value);
      })
    );
  }

  // 2. DEBOUNCE TIME
  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;

    this.search$.next(value);
  }

  // 3. FIRST
  onFirst() {
    this.unSub$.add(
      this.from$
        .pipe(first())
        .subscribe(value => {
          console.log('First Friend:', value);
        })
    );
  }

  // 4. LAST
  onLast() {
    this.unSub$.add(
      this.from$
        .pipe(last())
        .subscribe(value => {
          console.log('Last Friend:', value);
        })
    );
  }

  // 5. DISTINCT
  onDistinct() {
    const numbers$ = from([1, 2, 2, 3, 1, 4, 4, 5]);

    this.unSub$.add(
      numbers$
        .pipe(distinct())
        .subscribe(value => {
          console.log('Distinct Value:', value);
        })
    );
  }

  // 6. COMBINE LATEST
  onCombineLatest() {
    const first$ = interval(1000).pipe(take(3));
    const second$ = interval(1500).pipe(take(2));

    this.unSub$.add(
      combineLatest([first$, second$])
        .subscribe(([firstValue, secondValue]) => {
          console.log(
            'Combine Latest:',
            firstValue,
            secondValue
          );
        })
    );
  }

  // 7. REDUCE
  onReduce() {
    const numbers$ = from([1, 2, 3, 4, 5]);

    this.unSub$.add(
      numbers$
        .pipe(
          reduce((acc, value) => acc + value, 0)
        )
        .subscribe(total => {
          console.log('Total Sum:', total);
        })
    );
  }

  // 8. ZIP
  onZip() {
    const names$ = from([
      'Monica',
      'Ross',
      'Rachel',
      'Joey'
    ]);

    const ages$ = from([25, 30, 28, 26]);

    this.unSub$.add(
      zip(names$, ages$)
        .subscribe(([name, age]) => {
          console.log('Name:', name, '| Age:', age);
        })
    );
  }

  // Existing merge example
  onSubscribe() {
    this.unSub$.add(
      merge(this.from$, this.of$)
        .subscribe(data => {
          console.log('Merged Data:', data);
        })
    );
  }

  // Unsubscribe
  onUnsubscribe() {
    this.unSub$.unsubscribe();

    this.unSub$ = new Subscription();

    // Restore debounce subscription
    this.setupDebounce();

    console.log('All subscriptions cancelled.');
  }

}
