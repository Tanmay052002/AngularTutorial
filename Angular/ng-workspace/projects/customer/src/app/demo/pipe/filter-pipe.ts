import { Pipe, PipeTransform } from '@angular/core';
import { reportUnhandledError } from 'rxjs/internal/util/reportUnhandledError';

interface ITodo {
  label: string;
  status: string;
}

@Pipe({
  name: 'filter',
  // pure: false
})
export class FilterPipe implements PipeTransform {
  transform(value: ITodo[], filteredStatus: string) {
    if (value.length === 0 || filteredStatus === '') {
      return value;
    }

    let resultArray = [];
    for (let todo of value) {
      if (todo.status === filteredStatus) {
        resultArray.push(todo);
      }
    }

    return resultArray;
  }
}