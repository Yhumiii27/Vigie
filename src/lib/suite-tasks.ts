// Règles pures du tronc commun des menus, de « Mes tâches » et de « Mes approbations » (Norma 2.4, norma/charte/COQUE.md
// § 2 bis, contrat norma/contrats/taches-v1.md) : reprises ici pour que l'application n'importe la copie de Norma qu'à peu
// d'endroits (comme src/lib/theme.ts ; composants : src/components/coque.ts). Sans dépendance serveur.
export {
  addDays, baseCounts, dedupe, isOpen, rowProblems, TASK_VIEWS,
  type CalendarMode, type TaskRow, type TaskView,
} from '@norma/charte/ds/task-rules';
export { baseNav, baseNavProblems, TOOL_BASE } from '@norma/charte/ds/base-nav';
