import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { CalendarRemove01Icon, TriangleAlertIcon } from '@hugeicons/core-free-icons';
import { INVITATION_MESSAGES } from '../../constants/invitation-messages';

@Component({
  selector: 'app-expired-banner',
  standalone: true,
  imports: [CommonModule, HugeiconsIconComponent],
  templateUrl: './expired-banner.component.html',
  styleUrl: './expired-banner.component.css',
})
export class ExpiredBannerComponent {
  @Input({ required: true }) deadline!: string;
  readonly copy = INVITATION_MESSAGES.expiredBanner;
  readonly calendarIcon = CalendarRemove01Icon;
  readonly alertIcon = TriangleAlertIcon;
}
