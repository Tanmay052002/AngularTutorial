import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-signal',
  imports: [],
  templateUrl: './signal.html',
  styleUrl: './signal.css',
})
export class Signal {
  counter = signal(1);
  doubleCounter = computed(() => this.counter() * 2);

  constructor() {
    effect(() => {
      console.log("Counter Value :", this.counter())
    })
  }

  onIncrease() {
    this.counter.update((prevValue) => prevValue + 1);
  }
}
