import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-gifts',
  standalone: true,
  templateUrl: './m01-gifts.component.html',
})
export class M01GiftsComponent {
  readonly gifts = MODEL_01_INFO.gifts;
}
