import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CONFIRMATION_COPY } from '../../../constants/copy/confirmation.constant';

@Component({
  selector: 'app-confirm-alert',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-alert.component.html',
})
export class ConfirmAlertComponent {
  @Input() title: string = CONFIRMATION_COPY.confirmAlertTitle;
  @Input() message = '';
  @Input() secondaryMessage = '';
  @Input() confirmLabel: string = CONFIRMATION_COPY.confirmAlertConfirm;
  @Input() cancelLabel: string = CONFIRMATION_COPY.confirmAlertCancel;
  @Output() confirm = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();
}
