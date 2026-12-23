import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';
import { COUNTDOWN_TICK_MS, CountdownParts, countdownParts } from '../../shared/utils/countdown';

@Component({
  selector: 'app-m01-countdown',
  standalone: true,
  templateUrl: './m01-countdown.component.html',
})
export class M01CountdownComponent implements OnInit {
  readonly copy = MODEL_01_INFO.countdown;
  parts: CountdownParts = countdownParts(MODEL_01_IDENTITY.countdown.startsAt, Date.now());

  private readonly destroyRef = inject(DestroyRef);

  ngOnInit(): void {
    const timerId = window.setInterval(() => this.render(), COUNTDOWN_TICK_MS);
    this.destroyRef.onDestroy(() => window.clearInterval(timerId));
  }

  private render(): void {
    this.parts = countdownParts(MODEL_01_IDENTITY.countdown.startsAt, Date.now());
  }
}
