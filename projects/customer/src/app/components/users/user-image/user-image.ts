import { Component, input, output } from '@angular/core';
import { IUser } from '../../../Model/user.model';

@Component({
  selector: 'app-user-image',
  imports: [],
  templateUrl: './user-image.html',
  styleUrl: './user-image.css',
})
export class UserImage {
  user = input<IUser>({
    firstName: '',
    lastName: '',
    dob: new Date(),
    company: '',
    avatar: '',
    isWorking: false,
    income: 0,
    votes: 0,
    comments: [],
  });

  childEvent = output<IUser>();

  onClick() {
    this.childEvent.emit(this.user());
  }
}