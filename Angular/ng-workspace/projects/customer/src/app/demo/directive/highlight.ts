import { Directive, ElementRef, HostBinding, HostListener, inject, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {

  @Input() favColor!: string;

  @HostBinding('style.color') color: string = 'Orange'


  @HostListener('mouseenter')
  onMouseEnter() {
    this.color = this.favColor
  }
  @HostListener('mouseleave')
  onMouseLeave() {
    this.color = 'Orange'
  }
  elementRef = inject(ElementRef);
  renderer2 = inject(Renderer2)
  constructor() {
    // this.renderer2.setStyle(this.elementRef.nativeElement, "color", 'orange');
    this.renderer2.setStyle(this.elementRef.nativeElement, "fontWeight", '1000');

    // console.log(this.elementRef.nativeElement);
    // this.elementRef.nativeElement.styles.backgroundColor = 'black';
  }

}
