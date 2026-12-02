import { Injectable } from '@angular/core';
import { WEDDING_INFO } from '../constants/wedding-info';

@Injectable({ providedIn: 'root' })
export class BackgroundMusicService {
  private audio: HTMLAudioElement | null = null;
  private playing = false;

  get isPlaying(): boolean {
    return this.playing;
  }

  play(): void {
    this.ensureAudio();
    const audio = this.audio;
    if (!audio) {
      return;
    }

    this.playing = true;
    void audio.play().catch(() => {
      this.playing = false;
    });
  }

  pause(): void {
    this.audio?.pause();
    this.playing = false;
  }

  toggle(): boolean {
    if (this.playing) {
      this.pause();
      return false;
    }

    this.play();
    return this.playing;
  }

  subscribeProgress(listener: (ratio: number) => void): () => void {
    this.ensureAudio();
    const audio = this.audio;
    if (!audio) {
      listener(0);
      return () => undefined;
    }

    const emit = () => {
      listener(audio.duration ? audio.currentTime / audio.duration : 0);
    };

    audio.addEventListener('timeupdate', emit);
    audio.addEventListener('loadedmetadata', emit);
    audio.addEventListener('play', emit);
    audio.addEventListener('pause', emit);
    emit();

    return () => {
      audio.removeEventListener('timeupdate', emit);
      audio.removeEventListener('loadedmetadata', emit);
      audio.removeEventListener('play', emit);
      audio.removeEventListener('pause', emit);
    };
  }

  private ensureAudio(): void {
    if (this.audio || !WEDDING_INFO.music.url) {
      return;
    }

    this.audio = new Audio(WEDDING_INFO.music.url);
    this.audio.loop = WEDDING_INFO.music.loop;
    this.audio.volume = WEDDING_INFO.music.volume;
  }
}
