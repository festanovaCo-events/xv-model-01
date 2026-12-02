import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { ChurchIcon, DrinkIcon, MapPinIcon } from '@hugeicons/core-free-icons';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-events',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-events.component.html',
})
export class M01EventsComponent {
  readonly mapsButton = MODEL_01_INFO.events.mapsButton;
  readonly ceremony = MODEL_01_INFO.events.ceremony;
  readonly party = MODEL_01_INFO.events.party;
  readonly churchIcon = ChurchIcon;
  readonly drinkIcon = DrinkIcon;
  readonly pinIcon = MapPinIcon;
}
