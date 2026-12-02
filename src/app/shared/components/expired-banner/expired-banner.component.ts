import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { INVITATION_MESSAGES } from '../../constants/invitation-messages';

@Component({
  selector: 'app-expired-banner',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './expired-banner.component.html',
  styleUrl: './expired-banner.component.css',
})
export class ExpiredBannerComponent {
  @Input({ required: true }) deadline!: string;
  readonly copy = INVITATION_MESSAGES.expiredBanner;
}
