import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'reverse',
})
export class ReversePipe implements PipeTransform {
  transform(ch:string): string {
    let result ='';
    // Parcourir la chaine depuis la fin vers le début
    for (let i = ch.length-1; i >=0; i--) {
      result += ch[i];
    }
    return result;
  }
}
