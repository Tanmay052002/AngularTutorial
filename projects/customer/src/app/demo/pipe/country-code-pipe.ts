import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'countryCode',
})
export class CountryCodePipe implements PipeTransform {
  transform(value: unknown, code: string = ''): unknown {
    switch (code) {
      case "USA":
        return "+1" + value
        break;
      case "SIG":
        return "+65" + value
        break;
      case "AUS":
        return "+32" + value
        break;
      case "IND":
        return "+91" + value
        break;
      default:
        return '+91' + value;
        break;
    }
  }
}
