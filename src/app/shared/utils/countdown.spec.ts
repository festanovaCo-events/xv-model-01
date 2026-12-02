import { countdownParts } from './countdown';

describe('countdownParts', () => {
  it('counts down to the target instant', () => {
    const now = Date.parse('2026-09-26T13:00:00-05:00');

    expect(countdownParts('2026-09-26T14:00:10-05:00', now)).toEqual({
      days: '0',
      hours: '01',
      minutes: '00',
      seconds: '10',
      isComplete: false,
    });
  });

  it('stays at zero after the target instant', () => {
    const now = Date.parse('2026-09-27T00:00:00-05:00');
    const parts = countdownParts('2026-09-26T14:00:00-05:00', now);

    expect(parts.isComplete).toBeTrue();
    expect(parts.days).toBe('0');
    expect(parts.hours).toBe('00');
    expect(parts.seconds).toBe('00');
  });
});
