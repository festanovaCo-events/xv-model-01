import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-itinerary',
  standalone: true,
  templateUrl: './m01-itinerary.component.html',
})
export class M01ItineraryComponent {
  readonly copy = MODEL_01_INFO.itinerary;
}
