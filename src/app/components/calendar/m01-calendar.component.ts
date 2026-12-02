import { Component } from '@angular/core';
import { MODEL_01_INFO } from '../../constants/m01-info';
import { MonthCalendar, buildMonthCalendar } from '../../shared/utils/wedding-datetime';

@Component({
  selector: 'app-m01-calendar',
  standalone: true,
  templateUrl: './m01-calendar.component.html',
})
export class M01CalendarComponent {
  readonly script = MODEL_01_INFO.calendar.script;
  readonly calendar: MonthCalendar = buildMonthCalendar(MODEL_01_INFO.calendar.startsAt);
}
