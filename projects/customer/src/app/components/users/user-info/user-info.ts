import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IUser } from '../../../Model/user.model';
import { Highlight } from '../../../demo/directive/highlight';
import { HasRole } from '../../../demo/directive/has-role';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-info',
  imports: [FormsModule, Highlight, HasRole, CommonModule],
  templateUrl: './user-info.html',
  styleUrl: './user-info.css',
})
export class UserInfo {
  user = input<IUser>({
    firstName: '',
    lastName: '',
    dob: new Date(),
    company: '',
    avatar: '',
    isWorking: false,
    income: 0,
    votes: 0,
    comments: []
  });
}