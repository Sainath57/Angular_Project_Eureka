import {Directive, ElementRef, HostBinding, HostListener} from '@angular/core';

@Directive({
  selector: '[appZoomin]',
})
export class Zoomin {

  constructor(private ele: ElementRef) { }

  @HostBinding('mouseenter')
  onMouseEnter(){
    this.ele.nativeElement.style.transform = 'scale(100%,120%)'
  }

  @HostListener('mouseleave')
  onMouseLeave(){
    this.ele.nativeElement.style.transform = 'scale(100%)'
  }

}
