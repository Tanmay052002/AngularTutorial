import { Component, input } from "@angular/core";
import { IComments } from "../../../Model/comment.model";

@Component({
  selector: 'app-comments',
  imports: [],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments {

  comments = input<IComments[]>([]);
  tab: number = 1;
}
