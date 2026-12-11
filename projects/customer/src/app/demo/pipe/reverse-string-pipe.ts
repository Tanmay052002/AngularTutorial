import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverseString',
})
export class ReverseStringPipe implements PipeTransform {
  transform(value: string): unknown {
    // let ele = ''
    // for (let i = value.length - 1; i >= 0; i--) {
    //   ele += value[i];
    // }
    // return ele;
    return value.split('').reverse().join('');
  }
}
