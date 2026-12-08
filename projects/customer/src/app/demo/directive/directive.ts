import { CommonModule, NgStyle } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-directive',
  imports: [CommonModule],
  templateUrl: './directive.html',
  styleUrl: './directive.css',
})
export class Directive {
  dynamicStyle = {
    color: '#111',
    fontSize: '1.5rem',
    backgroundColor: '#fff'
  }

  dynamicClass = {
    feature: true,
    'my-border': false
  }

  toggleClass() {
    this.dynamicClass.feature = !this.dynamicClass.feature;
    this.dynamicClass['my-border'] = !this.dynamicClass['my-border'];

  }

  dynamicBorderClass = {
    'content-border': true
  }


  onMouseEnter() {
    this.dynamicStyle.color = 'blue';
  }

  onMouseLeave() {
    this.dynamicStyle.color = 'green';
  }

  darkTheme() {
    this.dynamicStyle.backgroundColor = '#333'
    this.dynamicStyle.color = '#fff'
  }

  lightTheme() {
    this.dynamicStyle.backgroundColor = '#fff'
    this.dynamicStyle.color = '#111'
  }

  todoCollection = [
    { label: 'Learn Angular', status: "pending" },
    { label: 'Learn React', status: "completed" },
    { label: 'Learn Vue', status: "pending" },
    { label: 'Learn Svelte', status: "completed" },
  ]

  role = 'ADMIN'
}
