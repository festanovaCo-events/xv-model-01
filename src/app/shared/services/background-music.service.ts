import { Injectable } from '@angular/core';
import { WEDDING_INFO } from '../constants/identity/wedding.constant';

@Injectable({ providedIn: 'root' })
export class BackgroundMusicService {
  private audio: HTMLAudioElement | null = null;
  private playing = false;
  private looping = WEDDING_INFO.music.loop;

  get isPlaying(): boolean {
    return this.playing;
  }

  get isLooping(): boolean {
    return this.looping;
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

  seekBackward(): void {
    this.seekBy(-WEDDING_INFO.music.seekStepSeconds);
  }

  seekForward(): void {
    this.seekBy(WEDDING_INFO.music.seekStepSeconds);
  }

  toggleLoop(): boolean {
    this.looping = !this.looping;
    if (this.audio) {
      this.audio.loop = this.looping;
    }
    return this.looping;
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
    audio.addEventListener('seeked', emit);
    audio.addEventListener('play', emit);
    audio.addEventListener('pause', emit);
    emit();

    return () => {
      audio.removeEventListener('timeupdate', emit);
      audio.removeEventListener('loadedmetadata', emit);
      audio.removeEventListener('seeked', emit);
      audio.removeEventListener('play', emit);
      audio.removeEventListener('pause', emit);
    };
  }

  private seekBy(seconds: number): void {
    this.ensureAudio();
    const audio = this.audio;
    if (!audio) {
      return;
    }

    const target = audio.currentTime + seconds;
    const duration = audio.duration;
    audio.currentTime = Number.isFinite(duration)
      ? Math.min(Math.max(target, 0), duration)
      : Math.max(target, 0);
  }

  private ensureAudio(): void {
    if (this.audio || !WEDDING_INFO.music.url) {
      return;
    }

    this.audio = new Audio(WEDDING_INFO.music.url);
    this.audio.loop = this.looping;
    this.audio.volume = WEDDING_INFO.music.volume;
  }
}
