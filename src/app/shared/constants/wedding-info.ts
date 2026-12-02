import { ACTIVE_THEME } from '../themes/active-theme';
import {
  buildGoogleCalendarUrl,
  formatBannerDate,
  formatEventDateLabel,
  formatLongDate,
  formatModelTime,
  instagramExploreUrl,
  toGoogleCalendarStamp,
} from '../utils/wedding-datetime';

const CELEBRANT = 'Paola Sofía';
const HASHTAG = '#PaolaSofia';
const CALENDAR_DETAILS = 'Te esperamos en este momento especial.';
const EVENT_DAY = '2026-09-26';
const COUNTDOWN_START = '2027-09-26T14:00:00-05:00';

const CEREMONY_START = at('14:00:00');
const CEREMONY_END = at('15:30:00');
const PARTY_START = at('15:30:00');
const PARTY_END = at('23:00:00');
const CONFIRMATION_DEADLINE = '2026-09-20T23:59:59-05:00';

const CEREMONY_PLACE_LINES = [
  'Templo y Convento de San',
  'Agustín Atotonilco el',
  'Grande',
] as const;
const CEREMONY_ADDRESS_LINES = [
  'Lic. Jorge Viesca Palma S/N, Centro, 43300',
  'Atotonilco el Grande',
] as const;
const PARTY_PLACE_LINES = ['Salón & Spa Los Arcos'] as const;
const PARTY_ADDRESS_LINES = [
  'Cuauhtémoc Garduño, Chichipico, Atotonilco el',
  'Grande, Hgo.',
] as const;
const CEREMONY_PLACE = CEREMONY_PLACE_LINES.join(' ');
const CEREMONY_ADDRESS = CEREMONY_ADDRESS_LINES.join(' ');
const PARTY_PLACE = PARTY_PLACE_LINES.join(' ');
const PARTY_ADDRESS = PARTY_ADDRESS_LINES.join(' ');
const GIFT_URL = 'https://mesaderegalos.liverpool.com.mx/milistaderegalos/239348';

export type ItineraryIcon = 'church' | 'door' | 'meal' | 'waltz' | 'dance';

export interface ItineraryStop {
  icon: ItineraryIcon;
  label: string;
  time: string;
}

/** Entrada: 'letter' abre una carta al hacer clic; 'heart' usa el loader del corazón. */
export type EntranceAnimation = 'heart' | 'letter';

function entranceAnimation(): EntranceAnimation {
  return 'letter';
}

function at(time: string): string {
  return `${EVENT_DAY}T${time}-05:00`;
}

function mapsUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function calendarUrl(title: string, startsAt: string, endsAt: string, location: string): string {
  return buildGoogleCalendarUrl({
    title: `XV años de ${CELEBRANT} (${title})`,
    startsAt,
    endsAt,
    location,
    details: CALENDAR_DETAILS,
  });
}

const ITINERARY: readonly ItineraryStop[] = [
  { icon: 'church', label: 'Celebración religiosa', time: formatModelTime(CEREMONY_START) },
  { icon: 'door', label: 'Recepción', time: formatModelTime(PARTY_START) },
  { icon: 'meal', label: 'Comida', time: formatModelTime(at('18:00:00')) },
  { icon: 'waltz', label: 'Vals', time: formatModelTime(at('19:00:00')) },
  { icon: 'dance', label: 'Baile', time: formatModelTime(at('20:00:00')) },
];

export const WEDDING_INFO = {
  entrance: entranceAnimation(),
  documentTitle: `Invitación de ${CELEBRANT}`,

  welcome: {
    kicker: 'Bienvenidos',
    heartTitleLead: 'Bienvenidos a la invitación de',
    preparing: 'Preparando tu invitación',
    tapToOpen: 'Toca para abrir',
    musicNote: 'La música de fondo es parte de la experiencia',
    enterWithMusic: 'INGRESAR CON MÚSICA',
    enterWithoutMusic: 'INGRESAR SIN MÚSICA',
    openLabel: 'Abrir la invitación',
    nameSeparator: '&',
  },

  credits: {
    line: 'Desarrollado por AdCarryStudios 🚀',
  },

  couple: {
    husbandName: '',
    wifeName: CELEBRANT,
    fullName: CELEBRANT,
    hashtag: HASHTAG,
  },

  confirmation: {
    deadline: CONFIRMATION_DEADLINE,
    deadlineLabel: formatLongDate(CONFIRMATION_DEADLINE),
  },

  dates: {
    bannerDate: formatBannerDate(COUNTDOWN_START),
    weddingDate: CEREMONY_START,
    countdownDate: COUNTDOWN_START,
    ceremonyDate: formatEventDateLabel(CEREMONY_START),
    partyDate: formatEventDateLabel(PARTY_START),
    ceremonyDateTimeISO: toGoogleCalendarStamp(CEREMONY_START),
    ceremonyEndDateTimeISO: toGoogleCalendarStamp(CEREMONY_END),
    partyDateTimeISO: toGoogleCalendarStamp(PARTY_START),
    partyEndDateTimeISO: toGoogleCalendarStamp(PARTY_END),
  },

  quote: {
    text: 'Con la bendición de Dios y el amor de mi familia, me siento feliz por llegar a esta etapa de mi vida en la que deseo que me acompañes a empezar un nuevo camino.',
  },

  events: {
    ceremony: {
      title: 'Misa',
      time: formatModelTime(CEREMONY_START),
      place: CEREMONY_PLACE,
      placeLines: CEREMONY_PLACE_LINES,
      address: CEREMONY_ADDRESS,
      addressLines: CEREMONY_ADDRESS_LINES,
      location: CEREMONY_ADDRESS,
      date: formatEventDateLabel(CEREMONY_START),
      startsAt: CEREMONY_START,
      endsAt: CEREMONY_END,
      mapsUrl: mapsUrl(`${CEREMONY_PLACE}, ${CEREMONY_ADDRESS}`),
      calendarUrl: calendarUrl('Misa', CEREMONY_START, CEREMONY_END, `${CEREMONY_PLACE}, ${CEREMONY_ADDRESS}`),
    },
    party: {
      title: 'Recepción',
      time: formatModelTime(PARTY_START),
      place: PARTY_PLACE,
      placeLines: PARTY_PLACE_LINES,
      address: PARTY_ADDRESS,
      addressLines: PARTY_ADDRESS_LINES,
      location: PARTY_ADDRESS,
      date: formatEventDateLabel(PARTY_START),
      startsAt: PARTY_START,
      endsAt: PARTY_END,
      mapsUrl: mapsUrl(`${PARTY_PLACE}, ${PARTY_ADDRESS}`),
      calendarUrl: calendarUrl('Recepción', PARTY_START, PARTY_END, `${PARTY_PLACE}, ${PARTY_ADDRESS}`),
    },
  },

  itinerary: ITINERARY,

  family: {
    intro: 'Acompáñame en este día tan especial junto a:',
    parentsTitle: 'Mis padres',
    parents: ['Sebastian Gonzales Arnez', 'Nayeli Torrez Claros'],
    godparentsTitle: 'Mis padrinos',
    godparents: ['Zinedine Flores Indra', 'Cindy Lopez Acuña'],
    join: '&',
    closingLead: 'A festejar mis',
    closingAccent: 'XV años',
  },

  music: {
    url: ACTIVE_THEME.assets.music,
    volume: 0.3,
    loop: true,
    seekStepSeconds: 10,
  },

  assets: {
    bannerImage: ACTIVE_THEME.assets.bannerImage,
    decoration: ACTIVE_THEME.assets.decoration,
  },

  animations: ACTIVE_THEME.animations,

  sections: {
    gifts: {
      title: 'Sugerencia de regalo',
      description:
        'El mejor regalo es tu presencia, pero si deseas tener un detalle conmigo, te dejo esta opción:',
      store: 'Liverpool',
      codeLabel: 'Código',
      code: '239348',
      holder: 'Nayeli Torrez Claros',
      buttonText: 'Ver mesa',
      url: GIFT_URL,
    },
    dressCode: {
      title: 'Código de vestimenta',
      code: 'Formal',
      note: 'Con mucho cariño les pedimos evitar el color rosa que está reservado para la quinceañera.',
    },
    instagram: {
      title: 'Fotos del día',
      description: 'Invita a compartir las fotos de la celebración.',
      buttonText: 'Ver en Instagram',
      hashtag: HASHTAG,
      url: instagramExploreUrl(HASHTAG),
    },
  },
};
