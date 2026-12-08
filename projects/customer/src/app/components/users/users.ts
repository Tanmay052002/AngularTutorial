import { Component, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserInfo } from './user-info/user-info';
import { IUser } from '../../Model/user.model';
import { UserImage } from './user-image/user-image';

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
export class Users {
  user: IUser = {
    firstName: "Bill",
    lastName: "Gates",
    dob: new Date("Dec 21, 1965"),
    company: "Microsoft Inc",
    isWorking: true,
    income: 100,
    votes: 120,
    avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTU6YRZ-078_S1DCjAW_kOQ3k6I4Bz-LofOI6BGjmdysaUXX94MBrcIV3lF&s=10"
    // avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSz0S2Al1ZK-vem8kOtOkTH67NEpfczw5KACL3EuYlD6ZLSU8K9CPSr3w69&s=10"
  }

  onMoreInfo(user: IUser) {
    alert(`Mr. ${user.firstName} is working with ${user.company}.`);
  }
}
