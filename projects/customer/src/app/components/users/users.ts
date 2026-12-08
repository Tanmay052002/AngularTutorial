import { Component, OnDestroy, OnInit, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInfo } from './user-info/user-info';
import { IUser } from '../../Model/user.model';
import { UserImage } from './user-image/user-image';
import { USERDATA } from '../../Model/mocks';

@Component({
  selector: 'app-users',
  imports: [FormsModule, UserInfo, UserImage],
  // template: `
  //   < h2 > This is inline Template</ h2 >
  // ',
  templateUrl: './users.html',
  //   styles: `
  //   h2{aa
  //   color: blue;
  // }
  //   `
  styleUrl: './users.css',
  // encapsulation: ViewEncapsulation.ShadowDom
})
export class Users implements OnInit, OnDestroy {
  user!: IUser[];

  ngOnInit(): void {
    this.user = USERDATA;
  }
  ngOnDestroy(): void {
    this.user = [{
      firstName: '',
      lastName: '',
      dob: new Date(),
      company: '',
      avatar: '',
      isWorking: false,
      income: 0,
      votes: 0,
    }];
  }
  onMoreInfo(user: IUser) {
    alert(`Mr. ${user.firstName} is working with ${user.company}.`);
  }
}
