import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-events',
  standalone: true,
  templateUrl: './m01-events.component.html',
})
export class M01EventsComponent {
  readonly mapsButton = MODEL_01_INFO.events.mapsButton;
  readonly ceremony = MODEL_01_INFO.events.ceremony;
  readonly party = MODEL_01_INFO.events.party;
}
