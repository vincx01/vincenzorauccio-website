/**
 * Interventi pubblici collegati all'attività presso l'Ordine degli Ingegneri
 * della Provincia di Caserta.
 *
 * I dati provengono dal programma ufficiale del SED e dalle informazioni
 * fornite per questa pagina. Dove una data o un dettaglio non è documentato,
 * il campo resta vuoto: non vengono aggiunte informazioni non verificate.
 */

export interface SpeakingMeta {
  label: string
  value: string
}

export interface SpeakingLink {
  label: string
  href: string
}

export interface SpeakingEngagement {
  id: string
  /** Etichetta breve sopra il titolo. */
  kicker: string
  title: string
  /** Titolo originale italiano, mostrato come riferimento nella versione EN. */
  originalTitle?: string
  /** Convegno o manifestazione che ospita l'intervento. */
  eventTitle?: string
  organisation: string
  organisationDetail?: string
  dateISO?: string
  description: string
  meta: SpeakingMeta[]
  links?: SpeakingLink[]
}

export const speakingEngagements: SpeakingEngagement[] = [
  {
    id: 'blockchain-bim-opere-edili',
    kicker: 'Conferenza',
    title: 'Blockchain e BIM per la certificazione del ciclo di vita nelle opere edili',
    organisation: 'Ordine degli Ingegneri della Provincia di Caserta',
    description:
      'Intervento sull’innovazione tecnologica applicata al settore delle costruzioni: l’integrazione tra Blockchain e Building Information Modeling (BIM) per la certificazione e la tracciabilità delle informazioni relative al ciclo di vita delle opere edili.',
    meta: [],
  },
  {
    id: 'sed-twin-digitale-edilizia',
    kicker: 'Convegno SED',
    title: 'Blockchain e BIM per la certificazione del ciclo di vita nelle opere edili',
    eventTitle: 'Il Twin Digitale nel futuro dell’Edilizia: Vision ed Innovazione',
    organisation: 'SED — Il Salone dell’Edilizia',
    organisationDetail: 'Programma ufficiale degli Ordini professionali di Caserta',
    dateISO: '2026-05-22',
    description:
      'Intervento all’interno del convegno «Il Twin Digitale nel futuro dell’Edilizia: Vision ed Innovazione», in programma dalle 14:30 alle 17:30 e inserito nel programma ufficiale del SED, organizzato nell’ambito delle attività degli Ordini professionali di Caserta.',
    meta: [
      { label: 'Orario dell’intervento', value: '15:30' },
      {
        label: 'Luogo',
        value: 'Sala 1, A1 Expò Caserta, Viale delle Industrie 10, San Marco Evangelista (CE)',
      },
      { label: 'Affiliazione nel programma', value: 'PwC Italia' },
    ],
    links: [
      {
        label: 'Programma ufficiale SED',
        href: 'https://www.sededilizia.com/eventi/venerdi-22-maggio/',
      },
    ],
  },
]
