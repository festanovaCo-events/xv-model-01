import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { EMPTY } from 'rxjs';
import { catchError, filter, switchMap } from 'rxjs/operators';
import { MODEL_01_ASSETS } from '../../constants/assets/m01.constant';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { APP_ROUTES, PREVIEW_QUERY_PARAM, PREVIEW_QUERY_VALUE, TOKEN_QUERY_PARAM } from '../../shared/constants/navigation/app-routes.constant';
import { M01HeroComponent } from '../../components/hero/m01-hero.component';
import { M01PlayerComponent } from '../../components/player/m01-player.component';
import { M01FamilyComponent } from '../../components/family/m01-family.component';
import { M01CalendarComponent } from '../../components/calendar/m01-calendar.component';
import { M01EventsComponent } from '../../components/events/m01-events.component';
import { M01ItineraryComponent } from '../../components/itinerary/m01-itinerary.component';
import { M01PortraitComponent } from '../../components/portrait/m01-portrait.component';
import { M01CountdownComponent } from '../../components/countdown/m01-countdown.component';
import { M01DressCodeComponent } from '../../components/dress-code/m01-dress-code.component';
import { M01GiftsComponent } from '../../components/gifts/m01-gifts.component';
import { M01RsvpComponent } from '../../components/rsvp/m01-rsvp.component';
import { M01ThanksComponent } from '../../components/thanks/m01-thanks.component';
import { ModalComponent } from '../../shared/components/common/modal/modal.component';
import { ConfirmationGuideStore } from '../../shared/services/confirmation-guide.store';
import { ModalFlowService } from '../../shared/services/modal-flow.service';
import { InvitationStateService } from '../../shared/services/invitation-state.service';
import { hasResponded } from '../../shared/domain/invitation-status';
import { InvitationInfoResponse } from '../../shared/interfaces/invitation.interface';
import { shouldShowExpiredInvitationPage } from '../../shared/utils/confirmation-deadline';

@Component({
  selector: 'app-m01-page',
  standalone: true,
  imports: [
    CommonModule,
    M01HeroComponent,
    M01PlayerComponent,
    M01FamilyComponent,
    M01CalendarComponent,
    M01EventsComponent,
    M01ItineraryComponent,
    M01PortraitComponent,
    M01CountdownComponent,
    M01DressCodeComponent,
    M01GiftsComponent,
    M01RsvpComponent,
    M01ThanksComponent,
    ModalComponent,
  ],
  templateUrl: './m01-page.component.html',
})
export class M01PageComponent implements OnInit {
  readonly assets = MODEL_01_ASSETS;
  readonly guide = MODEL_01_INFO.guide;
  showConfirmationGuide = false;

  private readonly destroyRef = inject(DestroyRef);
  private welcomeAccepted = false;
  private invitationLoadPending = false;
  private isPreviewMode = false;

  constructor(
    private modalFlowService: ModalFlowService,
    private invitationStateService: InvitationStateService,
    private confirmationGuideStore: ConfirmationGuideStore,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    this.route.queryParams
      .pipe(
        switchMap((params) => {
          this.isPreviewMode = params[PREVIEW_QUERY_PARAM] === PREVIEW_QUERY_VALUE;
          const tokenParam = params[TOKEN_QUERY_PARAM];
          const invitationToken = typeof tokenParam === 'string' ? tokenParam : undefined;

          if (!invitationToken) {
            this.invitationLoadPending = false;
            if (this.welcomeAccepted) {
              this.tryShowConfirmationGuide();
            }
            return EMPTY;
          }

          this.invitationLoadPending = true;
          return this.invitationStateService.load(invitationToken).pipe(
            catchError(() => {
              this.invitationLoadPending = false;
              if (this.welcomeAccepted) {
                this.tryShowConfirmationGuide();
              }
              return EMPTY;
            }),
          );
        }),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();

    this.modalFlowService.welcomeModalAccepted$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.welcomeAccepted = true;
        this.tryShowConfirmationGuide();
      });

    this.invitationStateService.invitationData$
      .pipe(
        filter((data): data is InvitationInfoResponse => data !== null),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => this.handleInvitation(data));
  }

  openConfirmation(): void {
    this.closeGuide();
    this.modalFlowService.requestOpenConfirmationModal();
  }

  closeGuide(): void {
    this.dismissConfirmationGuide();
  }

  private handleInvitation(data: InvitationInfoResponse): void {
    this.invitationLoadPending = false;

    const status = data.data.invitation.status;
    if (!this.isPreviewMode && shouldShowExpiredInvitationPage(status)) {
      void this.router.navigate([APP_ROUTES.expired], {
        queryParamsHandling: 'preserve',
        replaceUrl: true,
      });
      return;
    }

    if (hasResponded(status)) {
      this.dismissConfirmationGuide();
      return;
    }

    if (this.welcomeAccepted) {
      this.tryShowConfirmationGuide();
    }
  }

  private shouldShowConfirmationGuide(): boolean {
    if (this.confirmationGuideStore.hasBeenDismissed()) {
      return false;
    }

    const status = this.invitationStateService.getInvitationData()?.data.invitation.status;
    if (hasResponded(status)) {
      return false;
    }

    return !this.invitationLoadPending;
  }

  private tryShowConfirmationGuide(): void {
    if (this.shouldShowConfirmationGuide()) {
      this.showConfirmationGuide = true;
    }
  }

  private dismissConfirmationGuide(): void {
    this.showConfirmationGuide = false;
    this.confirmationGuideStore.markDismissed();
  }
}
