import { Component } from '@angular/core';
import { HugeiconsIconComponent } from '@hugeicons/angular';
import { HeartIcon } from '@hugeicons/core-free-icons';
import { MODEL_01_INFO } from '../../constants/copy/m01.constant';
import { MODEL_01_IDENTITY } from '../../constants/identity/m01.constant';
import { MonthCalendar, buildMonthCalendar } from '../../shared/utils/wedding-datetime';

@Component({
  selector: 'app-m01-calendar',
  standalone: true,
  imports: [HugeiconsIconComponent],
  templateUrl: './m01-calendar.component.html',
})
export class M01CalendarComponent {
  readonly script = MODEL_01_INFO.calendar.script;
  readonly calendar: MonthCalendar = buildMonthCalendar(MODEL_01_IDENTITY.calendar.startsAt);
  readonly heartIcon = HeartIcon;
}
