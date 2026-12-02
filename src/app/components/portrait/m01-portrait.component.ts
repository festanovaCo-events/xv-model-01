import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-m01-portrait',
  standalone: true,
  templateUrl: './m01-portrait.component.html',
})
export class M01PortraitComponent {
  @Input({ required: true }) src = '';
  @Input() alt = '';
  @Input() frame: 'bleed' | 'inset' = 'bleed';
}
