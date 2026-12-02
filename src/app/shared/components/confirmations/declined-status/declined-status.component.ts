import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../../../constants/m01-info';

@Component({
  selector: 'app-declined-status',
  standalone: true,
  templateUrl: './declined-status.component.html',
})
export class DeclinedStatusComponent {
  readonly content = MODEL_01_INFO.rsvp.responded.declined;
}
