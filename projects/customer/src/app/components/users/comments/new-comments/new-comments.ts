import { CommonModule } from '@angular/common';
import { Component, Input, output } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { IComments } from '../../../../Model/comment.model';

@Component({
  selector: 'app-new-comments',
  imports: [FormsModule, CommonModule],
  templateUrl: './new-comments.html',
  styleUrl: './new-comments.css',
})
export class NewComments {
  commentSubmitted = output<IComments>();
  newComment: IComments = {
    stars: 0,
    body: '',
    author: ''
  };
  submitForm(newComment: NgForm) {

    console.log('FORM VALUES:', newComment.value);

    const comment: IComments = {
      author: newComment.value.email,
      body: newComment.value.commentBody,
      stars: Number(newComment.value.starRating)
    };

    console.log('MAPPED COMMENT:', comment);

    this.commentSubmitted.emit(comment);

    newComment.resetForm();
  }
}