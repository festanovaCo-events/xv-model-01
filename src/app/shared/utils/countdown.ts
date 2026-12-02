export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isComplete: boolean;
}

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;
const SECONDS_PER_HOUR = SECONDS_PER_MINUTE * MINUTES_PER_HOUR;
const SECONDS_PER_DAY = SECONDS_PER_HOUR * HOURS_PER_DAY;

export const COUNTDOWN_TICK_MS = MS_PER_SECOND;

const EMPTY_COUNTDOWN: CountdownParts = {
  days: '0',
  hours: '00',
  minutes: '00',
  seconds: '00',
  isComplete: true,
};

export function countdownParts(targetIso: string, nowMs: number): CountdownParts {
  const target = new Date(targetIso).getTime();
  if (Number.isNaN(target)) {
    return EMPTY_COUNTDOWN;
  }

  const remaining = Math.max(0, target - nowMs);
  const totalSeconds = Math.floor(remaining / MS_PER_SECOND);
  const days = Math.floor(totalSeconds / SECONDS_PER_DAY);
  const hours = Math.floor((totalSeconds % SECONDS_PER_DAY) / SECONDS_PER_HOUR);
  const minutes = Math.floor((totalSeconds % SECONDS_PER_HOUR) / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;

  return {
    days: String(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    isComplete: remaining === 0,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}
