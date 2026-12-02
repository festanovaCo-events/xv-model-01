import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { INVITATION_MESSAGES } from '../../../constants/invitation-messages';

@Component({
  selector: 'app-confirm-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-alert.component.html',
})
export class ConfirmAlertComponent {
  @Input() title: string = INVITATION_MESSAGES.confirmAlert.title;
  @Input() message = '';
  @Input() secondaryMessage = '';
  @Input() confirmLabel: string = INVITATION_MESSAGES.confirmAlert.confirm;
  @Input() cancelLabel: string = INVITATION_MESSAGES.confirmAlert.cancel;
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
