import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-family',
  standalone: true,
  templateUrl: './m01-family.component.html',
})
export class M01FamilyComponent {
  readonly family = MODEL_01_INFO.family;
}
