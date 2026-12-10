import { Component, ViewEncapsulation } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Users } from './components/users/users';
import { Signal } from './demo/signal/signal';
import { LifeCycle } from './demo/life-cycle/life-cycle';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Directive } from './demo/directive/directive';
import { PipeDemo } from './demo/pipe/pipe-demo/pipe-demo';
import { Login } from './components/auth/login/login';
import { NewComments } from './components/users/comments/new-comments/new-comments';
import { Register } from './components/auth/register/register';
import { CompA } from './demo/services/comp-a/comp-a';
import { CompB } from './demo/services/comp-b/comp-b';
import { Observable } from 'rxjs';
import { ObservableDemo } from './demo/observable-demo/observable-demo';
import { Todo } from './demo/services/todo/todo';

@Component({
  selector: 'app-root',
  // imports: [RouterOutlet],
  imports: [Users, FormsModule, CommonModule, Register, CompA, CompB, ObservableDemo, Todo],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation: ViewEncapsulation.None
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
