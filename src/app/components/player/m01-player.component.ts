import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';
import { BackgroundMusicService } from '../../shared/services/background-music.service';

@Component({
  selector: 'app-m01-player',
  standalone: true,
  templateUrl: './m01-player.component.html',
})
export class M01PlayerComponent implements OnInit {
  readonly player = MODEL_01_INFO.player;
  readonly photos = MODEL_01_INFO.photos;
  playing = false;
  progress = 0;

  private readonly destroyRef = inject(DestroyRef);

  constructor(private readonly music: BackgroundMusicService) {}

  ngOnInit(): void {
    this.playing = this.music.isPlaying;
    const unbind = this.music.subscribeProgress((ratio) => {
      this.progress = ratio;
      this.playing = this.music.isPlaying;
    });
    this.destroyRef.onDestroy(unbind);
  }

  toggle(): void {
    this.playing = this.music.toggle();
  }
}
