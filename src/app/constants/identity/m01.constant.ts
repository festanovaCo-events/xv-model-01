import { WEDDING_INFO } from '../../shared/constants/identity/wedding.constant';

export const MODEL_01_IDENTITY = {
  hero: {
    name: WEDDING_INFO.couple.fullName,
    quote: WEDDING_INFO.quote.text,
  },
  family: WEDDING_INFO.family,
  calendar: {
    startsAt: WEDDING_INFO.dates.weddingDate,
  },
  events: {
    ceremony: WEDDING_INFO.events.ceremony,
    party: WEDDING_INFO.events.party,
  },
  itinerary: WEDDING_INFO.itinerary,
  countdown: {
    startsAt: WEDDING_INFO.dates.countdownDate,
  },
  dressCode: WEDDING_INFO.sections.dressCode,
  gifts: WEDDING_INFO.sections.gifts,
} as const;
