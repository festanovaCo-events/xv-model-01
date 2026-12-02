import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../../../constants/m01-info';

@Component({
  selector: 'app-error-status',
  standalone: true,
  templateUrl: './error-status.component.html',
})
export class ErrorStatusComponent {
  readonly content = MODEL_01_INFO.rsvp.responded.error;
}
