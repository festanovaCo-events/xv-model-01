import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { Dress01Icon, Suit01Icon } from '@hugeicons/core-free-icons';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-dress-code',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-dress-code.component.html',
})
export class M01DressCodeComponent {
  readonly dress = MODEL_01_INFO.dressCode;
  readonly suitIcon = Suit01Icon;
  readonly dressIcon = Dress01Icon;
}
