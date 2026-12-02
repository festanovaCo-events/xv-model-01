import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { GiftIcon, ShoppingBag01Icon } from '@hugeicons/core-free-icons';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-gifts',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-gifts.component.html',
})
export class M01GiftsComponent {
  readonly gifts = MODEL_01_INFO.gifts;
  readonly giftIcon = GiftIcon;
  readonly bagIcon = ShoppingBag01Icon;
}
