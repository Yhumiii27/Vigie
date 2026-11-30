'use client';

import { useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react';
import Link from 'next/link';
import { useActionRunner } from '@/components/feedback';
import { TipButton } from '@/components/Tip';
import { ToneTag } from '@/components/ui';
import { TONE, type Tone } from '@/lib/domain';
import type { FormOptions, Option } from '@/lib/data/options';
import type { LinkedEvent, PlanChoice, ProcedureLink, SiteRuleView } from '@/lib/data/prevention';
import { withCurrent } from '@/lib/form-options';
import { useI18n } from '@/i18n/client';
import { fill, type T } from '@/i18n/translate';
import { labelT } from '@/i18n/labels';
import { ServerMessage } from '@/components/ServerMessage';

// Éléments partagés par les fenêtres de l'écran « Plans de prévention et permis ».

/** Listes de choix des formulaires du domaine (préparées par la page serveur). */
export type PreventionOptions = Pick<FormOptions, 'people' | 'sites' | 'projects' | 'projectsMessage'> & {
  contractors: Option[];
  /** Plans du site sélectionné, pour le rattachement d'un permis (filtrés par site, entreprise et dates). */
  plans: PlanChoice[];
  /** Règle de prévention des sites proposés (classement Seveso, plan « dès la première minute »). */
  siteRules: SiteRuleView[];
  /** Site proposé pour un nouvel enregistrement (site sélectionné, ou premier site). */
  defaultSiteId: string;
  /** Sites proposés pour un plan ou un permis : le seul site sélectionné, ou tous les sites. */
  recordSites: Option[];
  /** Un site est sélectionné dans la barre latérale (choix du site figé dans les formulaires). */
  siteLocked: boolean;
  /** Date du jour Vigie « AAAA-MM-JJ ». */
  today: string;
  /** Procédure de référence (PR-QHSE-005), rappelée au pied des fiches. */
  procedure?: ProcedureLink | null;
  /** PRV-23 : intervenants proposés (personnes présentes lues dans Cursus). */
  workers?: Option[];
  /** PRV-23 : veto sur un intervenant (animateur QHSE). */
  canVeto?: boolean;
};

export const muted = { fontSize: 11, color: 'var(--color-neutral-500)' } as const;

/** Règle de prévention d'un site parmi les options du formulaire. */
export const ruleOf = (options: Pick<PreventionOptions, 'siteRules'>, siteId: string) => options.siteRules.find((r) => r.id === siteId);

/** Entreprises proposées dans un formulaire : actives, plus l'entreprise déjà choisie si elle a été archivée depuis. */
export function contractorChoices(options: Pick<PreventionOptions, 'contractors'>, t: T, current?: { id: string | null; name: string | null }): readonly Option[] {
  return withCurrent(options.contractors, current?.id, fill(t('{name} (archived)'), { name: current?.name ?? current?.id ?? '' }), 'start');
}

/** Lien vers la procédure de référence de l'écran (gestion documentaire). */
export function ProcedureNote({ procedure }: { procedure?: ProcedureLink | null }) {
  const { t } = useI18n();
  if (!procedure) return null;
  return (
    <Link href={procedure.href} className="vg-link" style={{ fontSize: 11.5, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <i className="ph ph-book-open" style={{ fontSize: 13 }} aria-hidden />{fill(t('Procedure {id}'), { id: procedure.id })} · {procedure.title}
    </Link>
  );
}

/** Aide du champ Site quand un site est sélectionné (l'enregistrement reste visible à l'écran) ; chaîne source, rendue par t(). */
export const SITE_LOCK_HINT = 'Site selected in the sidebar; choose “All sites” to enter on another site.';

/** Ligne de tableau qui ouvre une fenêtre (clic ou Entrée), sauf clic sur un lien ou un bouton. */
export function rowOpener(open: () => void) {
  return {
    className: 'is-clickable',
    tabIndex: 0,
    onClick: (e: MouseEvent<HTMLTableRowElement>) => { if (!(e.target as HTMLElement).closest('a, button')) open(); },
    onKeyDown: (e: KeyboardEvent<HTMLTableRowElement>) => { if (e.key === 'Enter' && e.target === e.currentTarget) { e.preventDefault(); open(); } },
  };
}

/** Retire un paramètre de l'URL courante sans recharger la page (fenêtre ouverte par lien direct). */
/** Fiche d'une entreprise extérieure (onglet Entreprises extérieures, PRV-14). */
export const contractorHref = (id: string) => `/prevention?onglet=entreprises&entreprise=${encodeURIComponent(id)}`;

export function dropUrlParam(replace: (href: string, opts: { scroll: boolean }) => void, key: string) {
  const url = new URL(window.location.href);
  if (!url.searchParams.has(key)) return;
  url.searchParams.delete(key);
  replace(`${url.pathname}${url.search}`, { scroll: false });
}

/** Bandeau de faits clés (libellé en petites capitales, valeur). */
export function Facts({ items }: { items: (readonly [string, ReactNode] | false | null | undefined)[] }) {
  return (
    <div className="vg-inset" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(190px, 1fr))', gap: '10px 18px', padding: '10px 12px' }}>
      {items.filter((i): i is readonly [string, ReactNode] => !!i).map(([k, v]) => (
        <div key={k} style={{ display: 'grid', gap: 2, minWidth: 0, alignContent: 'start' }}>
          <span style={{ fontSize: 11, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--vg-text-muted)' }}>{k}</span>
          <span style={{ fontSize: 12.5, textWrap: 'pretty' }}>{v}</span>
        </div>
      ))}
    </div>
  );
}

/** Titre de section dans une fenêtre. */
export function SectionTitle({ children, aside }: { children: ReactNode; aside?: ReactNode }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
      <h6 className="vg-h6" style={{ letterSpacing: '.08em', textTransform: 'uppercase', fontSize: 11 }}>{children}</h6>
      {aside}
    </div>
  );
}

/** Message encadré (alerte, information) dans une fenêtre. */
export function Notice({ tone, icon = 'ph-warning', children }: { tone: Tone; icon?: string; children: ReactNode }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '8px 10px', borderRadius: 'var(--radius-md)', fontSize: 12, border: `1px solid color-mix(in srgb, ${TONE[tone].dot} 55%, transparent)`, color: TONE[tone].fg, textWrap: 'pretty' }}>
      <i className={`ph ${icon}`} style={{ fontSize: 15, color: TONE[tone].dot, flex: 'none', marginTop: 1 }} aria-hidden />
      <div style={{ minWidth: 0 }}>{children}</div>
    </div>
  );
}

/**
 * Exécute une server action sans formulaire et conserve son message d'erreur ; `onOk` après un succès. Échec réseau ou
 * serveur rendu comme une erreur (useActionRunner, UX-14) ; l'erreur s'affiche dans l'écran (ErrorLine, région `alert`).
 */
export function useRun() {
  const { pending, error, run: exec, clear } = useActionRunner();
  const run = (fn: () => Promise<{ error?: string }>, onOk?: () => void) => exec(fn, { onOk, announceError: false });
  return { pending, error, run, clear };
}

/** Bouton d'action irréversible : un premier clic demande confirmation. */
export function ConfirmButton({ label, confirmLabel, question, icon, onConfirm, disabled, tooltip, pending, className = 'btn btn-secondary vg-btn-sm' }: {
  label: string; confirmLabel: string; question: string; icon?: string; onConfirm: () => void; disabled?: boolean; tooltip?: string; pending?: boolean; className?: string;
}) {
  const { t } = useI18n();
  const [asking, setAsking] = useState(false);
  if (asking) {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, color: 'var(--color-neutral-300)' }}>{question}</span>
        <button type="button" className="btn btn-ghost vg-btn-sm" onClick={() => setAsking(false)}>{t('No')}</button>
        <button type="button" className="btn btn-primary vg-btn-sm" disabled={pending} onClick={() => { setAsking(false); onConfirm(); }}>{confirmLabel}</button>
      </span>
    );
  }
  return (
    <TipButton className={className} disabled={disabled || pending} aria-busy={pending || undefined} tip={tooltip} onClick={() => setAsking(true)}>
      {icon && <i className={`ph ${icon}`} style={{ fontSize: 13 }} aria-hidden />}{pending ? t('Saving…') : label}
    </TipButton>
  );
}

export function ErrorLine({ error }: { error: string | null }) {
  return error ? <div role="alert" className="vg-form-error"><ServerMessage text={error} /></div> : null;
}

/** Pastille de signature (EU / EE) dans les tableaux. */
export function SignChip({ label, on, title }: { label: string; on: boolean; title: string }) {
  return (
    <span title={title} aria-label={title} style={{
      display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 11, padding: '1px 6px', borderRadius: 5,
      background: on ? TONE.ok.bg : 'transparent', color: on ? TONE.ok.fg : 'var(--color-neutral-500)', border: on ? '1px solid transparent' : '1px dashed var(--color-neutral-700)',
    }}>
      <i className={`ph ${on ? 'ph-check' : 'ph-minus'}`} style={{ fontSize: 10 }} aria-hidden />{label}
    </span>
  );
}

/**
 * Événements rattachés à un plan ou à un permis (accident, presque-accident pendant l'intervention), avec
 * « Signaler un événement » prérempli sur /evenements (`reportHref`, encadrement seulement).
 */
export function LinkedEvents({ events, reportHref, emptyLabel }: { events: LinkedEvent[]; reportHref: string | null; emptyLabel: string }) {
  const { t } = useI18n();
  return (
    <div style={{ display: 'grid', gap: 6 }}>
      <SectionTitle aside={reportHref && (
        <Link href={reportHref} className="vg-link" style={{ fontSize: 12, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
          <i className="ph ph-warning-diamond" style={{ fontSize: 13 }} aria-hidden />{t('Report an event')}
        </Link>
      )}>{t('Linked events')}</SectionTitle>
      {events.length === 0 && <span style={muted}>{emptyLabel}</span>}
      {events.map((e) => (
        <div key={e.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, flexWrap: 'wrap' }}>
          <Link href={`/evenements?sel=${encodeURIComponent(e.id)}`} className="vg-link" style={{ fontSize: 12.5 }}>{e.id}</Link>
          <span style={{ flex: 1, minWidth: 180 }}>{labelT(t)(e.typeLabel)} · {e.title}</span>
          <span style={muted}>{e.date}</span>
          <ToneTag tone={e.tone}>{labelT(t)(e.stepLabel)}</ToneTag>
        </div>
      ))}
    </div>
  );
}
