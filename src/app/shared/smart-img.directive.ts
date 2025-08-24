import { Directive, Input } from '@angular/core';

@Directive({
  selector: 'img[smartImg]',
  standalone: true,
  host: {
    '[attr.loading]': 'loading',
    '[attr.decoding]': 'async'
  }
})
export class SmartImgDirective {
  @Input() loading: 'eager' | 'lazy' = 'lazy';
}
