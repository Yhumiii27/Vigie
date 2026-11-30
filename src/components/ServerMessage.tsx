'use client';

import { useMemo } from 'react';
import { useI18n } from '@/i18n/client';
import { messageT } from '@/i18n/messages';

/** Traducteur des messages du serveur et des règles (src/i18n/messages.ts) dans la langue affichée. */
export function useMessageT() {
  const { t } = useI18n();
  return useMemo(() => messageT(t), [t]);
}

/**
 * Message renvoyé par une server action ou une règle (refus, erreur de saisie, avertissement, confirmation ; VG-N01) : en
 * français, le texte du serveur mot pour mot ; en anglais, sa chaîne source de MESSAGE_EN (message inconnu : tel quel).
 */
export function ServerMessage({ text }: { text: string }) {
  return <>{useMessageT()(text)}</>;
}
