import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-thanks',
  standalone: true,
  templateUrl: './m01-thanks.component.html',
})
export class M01ThanksComponent {
  readonly thanks = MODEL_01_INFO.thanks;
}
