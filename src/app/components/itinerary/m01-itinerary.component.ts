import { Component } from '@angular/core';
import { HugeiconsIconComponent, IconSvgObject } from '@hugeicons/angular';
import {
  ChurchIcon,
  DoorOpenIcon,
  ManWomanIcon,
  PartyIcon,
  SpoonAndForkIcon,
} from '@hugeicons/core-free-icons';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';
import { ItineraryIcon } from '../../shared/constants/identity/wedding.constant';

@Component({
  selector: 'app-m01-itinerary',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-itinerary.component.html',
})
export class M01ItineraryComponent {
  readonly copy = MODEL_01_INFO.itinerary;
  readonly items = MODEL_01_IDENTITY.itinerary;
  readonly icons: Record<ItineraryIcon, IconSvgObject> = {
    church: ChurchIcon,
    door: DoorOpenIcon,
    meal: SpoonAndForkIcon,
    waltz: ManWomanIcon,
    dance: PartyIcon,
  };
}
