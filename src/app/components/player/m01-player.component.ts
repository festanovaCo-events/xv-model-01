import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { PauseIcon, PlayIcon, RepeatIcon, SkipBackIcon, SkipForwardIcon } from '@hugeicons/core-free-icons';
import { MODEL_01_ASSETS } from '../../constants/assets/m01.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { BackgroundMusicService } from '../../shared/services/background-music.service';

@Component({
  selector: 'app-m01-player',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-player.component.html',
})
export class M01PlayerComponent implements OnInit {
  readonly player = MODEL_01_INFO.player;
  readonly photos = MODEL_01_ASSETS.photos;
  readonly previousIcon = SkipBackIcon;
  readonly nextIcon = SkipForwardIcon;
  readonly repeatIcon = RepeatIcon;
  readonly playIcon = PlayIcon;
  readonly pauseIcon = PauseIcon;
  playing = false;
  repeating = false;
  progress = 0;

  private readonly destroyRef = inject(DestroyRef);

  constructor(private readonly music: BackgroundMusicService) {}

  ngOnInit(): void {
    this.playing = this.music.isPlaying;
    this.repeating = this.music.isLooping;
    const unbind = this.music.subscribeProgress((ratio) => {
      this.progress = ratio;
      this.playing = this.music.isPlaying;
    });
    this.destroyRef.onDestroy(unbind);
  }

  toggle(): void {
    this.playing = this.music.toggle();
  }

  back(): void {
    this.music.seekBackward();
  }

  forward(): void {
    this.music.seekForward();
  }

  repeat(): void {
    this.repeating = this.music.toggleLoop();
  }
}
