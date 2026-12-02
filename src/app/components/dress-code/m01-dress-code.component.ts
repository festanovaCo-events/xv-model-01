import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-dress-code',
  standalone: true,
  templateUrl: './m01-dress-code.component.html',
})
export class M01DressCodeComponent {
  readonly dress = MODEL_01_INFO.dressCode;
}
