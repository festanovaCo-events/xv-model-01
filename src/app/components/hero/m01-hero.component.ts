import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';

@Component({
  selector: 'app-m01-hero',
  standalone: true,
  templateUrl: './m01-hero.component.html',
})
export class M01HeroComponent {
  readonly hero = MODEL_01_INFO.hero;
  readonly photos = MODEL_01_INFO.photos;
}
