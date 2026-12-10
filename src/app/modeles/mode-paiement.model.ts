export const MODES_PAIEMENT = ['Espèces', 'Orange Money', 'MTN Mobile Money'] as const;

export type ModePaiement = (typeof MODES_PAIEMENT)[number];