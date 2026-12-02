import { WEDDING_INFO } from '../shared/constants/wedding-info';

export const MODEL_01_INFO = {
  hero: {
    kicker: 'Mis XV',
    name: WEDDING_INFO.couple.fullName,
    quote: WEDDING_INFO.quote.text,
  },
  photos: {
    standing: 'assets/images/quince-standing.jpg',
    standingAlt: 'Paola Sofía de pie con vestido rosa',
    portrait: 'assets/images/quince-portrait.jpg',
    portraitAlt: 'Retrato de Paola Sofía',
    seated: 'assets/images/quince-seated.jpg',
    seatedAlt: 'Paola Sofía sentada con ramo',
    bouquet: 'assets/images/quince-portrait.jpg',
    bouquetAlt: 'Paola Sofía con ramo de flores',
    back: 'assets/images/quince-back.jpg',
    backAlt: 'Paola Sofía de espaldas con la cola del vestido',
  },
  player: {
    title: 'Dale play',
    playLabel: 'Reproducir música',
    pauseLabel: 'Pausar música',
    backLabel: 'Retroceder',
    forwardLabel: 'Adelantar',
    repeatLabel: 'Repetir canción',
  },
  family: WEDDING_INFO.family,
  calendar: {
    script: 'El Gran Día',
    startsAt: WEDDING_INFO.dates.weddingDate,
  },
  events: {
    mapsButton: 'Ver ubicación',
    ceremony: WEDDING_INFO.events.ceremony,
    party: WEDDING_INFO.events.party,
  },
  itinerary: {
    title: 'Itinerario',
    connector: 'DE',
    accent: 'actividades',
    items: WEDDING_INFO.itinerary,
  },
  countdown: {
    label: 'Faltan',
    units: {
      days: 'Días',
      hours: 'Horas',
      minutes: 'Minutos',
      seconds: 'Segundos',
    },
    startsAt: WEDDING_INFO.dates.countdownDate,
  },
  dressCode: WEDDING_INFO.sections.dressCode,
  gifts: WEDDING_INFO.sections.gifts,
  rsvp: {
    title: 'Confirmación',
    text: 'Agradecemos que confirmes tu asistencia antes del',
    buttonText: 'Confirmar aquí',
    responded: {
      confirmed: {
        kicker: 'Gracias',
        title: 'Ya confirmaste tu asistencia',
        text: 'Estamos emocionados de celebrar contigo este día especial.',
        guestsLabel: 'Invitados confirmados',
      },
      declined: {
        kicker: 'Respuesta recibida',
        title: 'Has confirmado que no asistirás',
        text: 'Lamentamos que no puedas acompañarnos. ¡Esperamos verte en otra ocasión especial!',
      },
      error: {
        kicker: 'Aviso',
        title: 'Algo salió mal',
        text: 'No pudimos cargar tu información de invitación en este momento.',
        hint: 'Intenta recargar la página o contacta al organizador del evento.',
      },
    },
  },
  thanks: {
    kickerLines: ['Esperamos contar con su', 'presencia'],
    title: '¡Muchas Gracias!',
  },
  guide: {
    title: 'No olvides confirmar tu asistencia',
    body: 'Tu confirmación nos ayuda a organizar todo. Solo te tomará un momento.',
    confirm: 'Confirmar asistencia',
    later: 'Más tarde',
  },
};
