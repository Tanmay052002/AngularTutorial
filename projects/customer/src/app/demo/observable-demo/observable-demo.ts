import { Component, OnInit } from '@angular/core';
import { AsyncSubject, BehaviorSubject, concatMap, filter, from, fromEvent, interval, map, merge, mergeMap, of, ReplaySubject, skip, Subscription, switchMap, take, takeUntil } from 'rxjs';

@Component({
  selector: 'app-observable-demo',
  imports: [],
  templateUrl: './observable-demo.html',
  styleUrl: './observable-demo.css',
})
export class ObservableDemo implements OnInit {
  interval$ = interval(1000);
  // interval$ = timer(5000, 1000);

  friends = ["Monica", "Ross", "Rachel", "Joey"]
  from$ = from(this.friends);
  fromEvent$ = fromEvent(document, "click")
  of$ = of("Hello World")


  unSub$!: Subscription;

  ngOnInit(): void {
    // this.fromEvent$.pipe(switchMap((ev) => this.interval$.pipe(take(3)))).subscribe(console.log);

    // this.interval$
    //   .pipe(
    //     // takeUntil(this.fromEvent$),
    //     // switchMap(() => this.of$),
    //     // mergeMap(() => this.of$),
    //     concatMap(() => this.of$),
    //   )
    //   .subscribe((data) => console.log('Taking till From event:', data));
  }

  onSubscribe() {
    // Subject
    // let subject = new BehaviorSubject(99);
    // let subject = new ReplaySubject(2);
    // let subject = new AsyncSubject();

    // subject.subscribe((data) => console.log('Subs 1 : ', data));

    // subject.next(101);
    // subject.next(102);
    // subject.next(103);

    // subject.subscribe((data) => console.log('Subs 2 : ', data));

    // subject.next(104);
    // subject.next(105);

    // subject.complete();

    merge(this.from$, this.of$).subscribe((data) => console.log('Merged Data : ', data));

    // this.of$.subscribe(console.log);
    // this.from$.subscribe((data) => console.log('Friend : ', data));

    // this.unSub$ = this.interval$
    //   .pipe(
    //     tap((v) => console.log('[TAP]', v)),
    //     skip(2),
    //     filter((value) => value % 2 == 0),
    //     map((value) => value * 2),
    //     take(3),
    //   )
    //   .subscribe({
    //     next: (data) => {
    //       console.log('Double Value : ', data);
    //     },
    //     error: (err) => console.log(err),
    //     complete: () => console.log('[COMPLETED]'),
    //   });
  }

  onUnsubscribe() {
    this.unSub$.unsubscribe();
  }
}
