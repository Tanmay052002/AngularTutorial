import { Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './components/users/users';
import { Signal } from './demo/signal/signal';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  imports: [Users, Signal],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation: ViewEncapsulation.None
})
export class App {
}
