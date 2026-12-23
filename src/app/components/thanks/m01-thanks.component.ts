import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { HeartIcon } from '@hugeicons/core-free-icons';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';

@Component({
  selector: 'app-m01-thanks',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-thanks.component.html',
})
export class M01ThanksComponent {
  readonly thanks = MODEL_01_INFO.thanks;
  readonly heartIcon = HeartIcon;
}
