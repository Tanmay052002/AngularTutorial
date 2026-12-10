import { Component, input } from "@angular/core";
import { IComments } from "../../../Model/comment.model";
import { NewComments } from "./new-comments/new-comments";

@Component({
  selector: 'app-comments',
  imports: [NewComments],
  templateUrl: './comments.html',
  styleUrl: './comments.css',
})
export class Comments {

  comments = input<IComments[]>([]);
  tab: number = 1;

  addComment(comment: IComments) {

    console.log('RECEIVED COMMENT:', comment);

    this.comments().push(comment);

    console.log('UPDATED COMMENTS:', this.comments());

    this.tab = 0;
  }
}
