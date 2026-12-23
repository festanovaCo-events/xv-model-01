import { Component } from '@angular/core';
import { MODEL_01_ASSETS } from '../../constants/assets/m01.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';

@Component({
  selector: 'app-m01-hero',
  standalone: true,
  templateUrl: './m01-hero.component.html',
})
export class M01HeroComponent {
  readonly hero = MODEL_01_INFO.hero;
  readonly identity = MODEL_01_IDENTITY.hero;
  readonly photos = MODEL_01_ASSETS.photos;
}
