import { WEDDING_INFO } from '../constants/identity/wedding.constant';
import {
  buildMonthCalendar,
  formatLongDate,
  formatModelTime,
  toGoogleCalendarStamp,
} from './wedding-datetime';

describe('wedding datetime', () => {
  const ceremonyStart = '2026-09-12T17:00:00-05:00';
  const partyStart = '2026-09-12T19:30:00-05:00';

  it('converts Cartagena local time to a Google Calendar stamp', () => {
    expect(toGoogleCalendarStamp(ceremonyStart)).toBe('20260912T220000Z');
    expect(toGoogleCalendarStamp(partyStart)).toBe('20260913T003000Z');
  });

  it('builds the confirmation deadline label from the deadline instant', () => {
    expect(formatLongDate('2026-11-20T23:59:59-05:00')).toBe('20 de noviembre de 2026');
    expect(WEDDING_INFO.confirmation.deadlineLabel).toBe('20 de septiembre de 2026');
  });

  it('formats ceremony and party times', () => {
    expect(formatModelTime(ceremonyStart)).toBe('5:00 PM');
    expect(formatModelTime(partyStart)).toBe('7:30 PM');
  });

  it('builds calendar and instagram links from the celebrant and the event times', () => {
    expect(WEDDING_INFO.events.ceremony.time).toBe('2:00 PM');
    expect(WEDDING_INFO.events.ceremony.calendarUrl).toContain('20260926T190000Z');
    expect(WEDDING_INFO.events.ceremony.calendarUrl).toContain('Paola+Sof');
    expect(WEDDING_INFO.events.party.calendarUrl).toContain('20260926T203000Z/20260927T040000Z');
    expect(WEDDING_INFO.couple.hashtag).toBe('#PaolaSofia');
    expect(WEDDING_INFO.sections.instagram.hashtag).toBe(WEDDING_INFO.couple.hashtag);
    expect(WEDDING_INFO.sections.instagram.url).toBe(
      'https://www.instagram.com/explore/tags/PaolaSofia/',
    );
  });

  it('builds a Monday-first September calendar highlighting the celebration day', () => {
    const calendar = buildMonthCalendar('2026-09-26T14:00:00-05:00');

    expect(calendar.month).toBe('SEPTIEMBRE');
    expect(calendar.dayOfWeek).toBe('SÁBADO');
    expect(calendar.day).toBe('26');
    expect(calendar.year).toBe('2026');
    expect(calendar.weekdayLabels).toEqual(['LUN', 'MAR', 'MIE', 'JUE', 'VIE', 'SAB', 'DOM']);
    expect(calendar.weeks[0].map((cell) => cell.day)).toEqual([null, 1, 2, 3, 4, 5, 6]);
    expect(calendar.weeks[3][5]).toEqual({ day: 26, isEvent: true });
    expect(calendar.weeks[4].map((cell) => cell.day)).toEqual([28, 29, 30, null, null, null, null]);
  });
});
