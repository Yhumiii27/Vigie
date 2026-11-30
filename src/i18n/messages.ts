// Messages des règles et des actions serveur affichés dans les formulaires (refus, erreurs de saisie, confirmations ;
// VG-N01). Le serveur et les règles gardent leur message français : c'est ce qu'ils renvoient, journalisent et que les essais
// vérifient (jamais changé par la traduction). À l'affichage, `messageT(t)(message)` rend sa chaîne source anglaise par t() :
// en anglais, l'anglais ; en français, l'entrée de MESSAGES_FR, construite en inversant MESSAGE_EN — donc exactement le
// message du serveur (messages.test.ts le vérifie pour chaque entrée). Un message composé (« 500 caractères au maximum. »)
// passe par MESSAGE_PATTERNS ; un libellé de table, par labelT ; tout autre texte s'affiche tel quel (français). Chaque
// chaîne source porte le contexte `#msg` (ajouté par messageKey), qui la sépare des chaînes de l'interface de même anglais.
// Jamais pour un texte saisi. Tout nouveau message de refus d'une server action (`error:`, `fail(champ, …)`) ajoute son
// entrée à MESSAGE_EN (./screens/messages.ts ; messages.test.ts relève les messages de src/server et src/lib).
import { labelT } from './labels';
import { fill, type T } from './translate';
import { MESSAGE_EN, MESSAGE_PATTERNS, messageKey } from './screens/messages';

export { MESSAGE_EN, MESSAGE_PATTERNS, MESSAGES_FR, messageKey } from './screens/messages';

/** Traducteur des messages du serveur et des règles : chaîne source anglaise rendue par t(), message inconnu tel quel. */
export const messageT = (t: T) => (text: string): string => {
  if (Object.hasOwn(MESSAGE_EN, text)) return t(messageKey(MESSAGE_EN[text]));
  for (const p of MESSAGE_PATTERNS) {
    const m = p.re.exec(text);
    if (m) return fill(t(messageKey(p.en)), Object.fromEntries(p.keys.map((k, i) => [k, m[i + 1]])));
  }
  return labelT(t)(text);
};
