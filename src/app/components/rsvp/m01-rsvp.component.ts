import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { CalendarLove01Icon } from '@hugeicons/core-free-icons';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { combineLatest, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { ConfirmationModalHostComponent } from '../../shared/components/confirmations/confirmation-modal-host.component';
import { ConfirmationStatusComponent } from '../../shared/components/confirmations/confirmation-status/confirmation-status.component';
import { DeclinedStatusComponent } from '../../shared/components/confirmations/declined-status/declined-status.component';
import { ErrorStatusComponent } from '../../shared/components/confirmations/error-status/error-status.component';
import { RsvpView } from '../../shared/interfaces/rsvp-view.interface';
import { hasResponded, invitationStatusView } from '../../shared/domain/invitation-status';
import { InvitationStateService } from '../../shared/services/invitation-state.service';
import { ModalFlowService } from '../../shared/services/modal-flow.service';

@Component({
  selector: 'app-m01-rsvp',
  standalone: true,
  imports: [
    CommonModule,
    HugeiconsIconComponent,
    ConfirmationModalHostComponent,
    ConfirmationStatusComponent,
    DeclinedStatusComponent,
    ErrorStatusComponent,
  ],
  templateUrl: './m01-rsvp.component.html',
})
export class M01RsvpComponent implements OnInit {
  readonly weddingInfo = WEDDING_INFO;
  readonly info = MODEL_01_INFO.rsvp;
  readonly calendarIcon = CalendarLove01Icon;
  readonly view$: Observable<RsvpView>;

  isConfirmationModalVisible = false;

  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private invitationStateService: InvitationStateService,
    private modalFlowService: ModalFlowService,
  ) {
    this.view$ = combineLatest([
      this.invitationStateService.invitationData$,
      this.invitationStateService.error$,
    ]).pipe(
      map(([invitationData, error]): RsvpView => {
        const status = invitationStatusView(invitationData?.data.invitation.status);
        return {
          invitationData,
          error,
          isConfirmed: status.isAccepted,
          isDeclined: status.isDeclined,
        };
      }),
    );
  }

  ngOnInit(): void {
    this.invitationStateService.error$
      .pipe(
        filter((error): error is string => !!error),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => {
        this.isConfirmationModalVisible = false;
      });

    this.modalFlowService.openConfirmationModal$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => this.openConfirmation());
  }

  openConfirmation(): void {
    const status = this.invitationStateService.getInvitationData()?.data.invitation.status;
    if (hasResponded(status) || this.invitationStateService.getError()) {
      return;
    }
    this.isConfirmationModalVisible = true;
  }

  closeConfirmationModal(): void {
    this.isConfirmationModalVisible = false;
  }
}
