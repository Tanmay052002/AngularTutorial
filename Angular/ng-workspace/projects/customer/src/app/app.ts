import { Component, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MainNavigation } from './layout/main-navigation/main-navigation';
import { RouterOutlet } from '@angular/router';


@Component({
  selector: 'app-root',
  imports: [FormsModule, CommonModule, MainNavigation, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  // encapsulation: ViewEncapsulation.None
})
export class App {
  title = 'The Customer App';
  toggle = true;
}
