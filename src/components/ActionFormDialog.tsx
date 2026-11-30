'use client';

// Formulaire d'une action QSE (docs/specs/actions-qse.md § 4, § 12, § 13 ; plan du paquet 1, flux B) : création par le
// service QHSE (plan, écrans sources) et modification depuis la fiche. Champs dans l'ordre du formulaire Power Apps.
// Le serveur (saveAction, src/server/plan.ts) applique les règles ; ce formulaire ne fait que proposer : source et
// élément imposés par l'écran, éléments du plan filtrés par la source (D20), site proposé d'après l'élément (§ 13),
// avertissement d'une vérification planifiée avant la date cible calculé avec la date du jour du serveur.

import { useState, type CSSProperties, type ReactNode } from 'react';
import {
  AT_HEALTH_WARNING, DOMAIN_OPTIONS, PRIORITY_OPTIONS, RISK_LEVEL_OPTIONS, creationSourceChoices, defaultSiteId,
  initialSource, linkStillAdmitted, lockedSource, numberField, planningWarnings, sourceHasElement, sourceHint, sourceOptions, targetChoices,
  targetSiteId,
} from '@/components/actions/detail/form-helpers';
import { DialogButton } from '@/components/Dialog';
import { mentionsInjury } from '@/lib/rules/events';
import { ActionForm, Checkbox, Field, FormRow, Input, Select, TextArea } from '@/components/form';
import { NON_QSE_LINK_MESSAGE } from '@/lib/action-rules';
import type { ActionDefaults, ActionFormOptions } from '@/lib/action-view';
import { fmtDate } from '@/lib/dates';
import { ACTION_SOURCES, ACTION_TEXT_MAX, AVANCEMENT, ORIGIN_REF_MAX, isAvancement } from '@/lib/domain';
import { ARCHIVED_SITE_SUFFIX, LEFT_SUFFIX, withCurrent } from '@/lib/form-options';
import type { FormState } from '@/lib/forms';
import { saveAction } from '@/server/plan';
import { useI18n } from '@/i18n/client';
import { fill } from '@/i18n/translate';
import { labelT } from '@/i18n/labels';
import { ServerMessage } from '@/components/ServerMessage';
import { useMessageT } from '@/components/ServerMessage';

export type { ActionDefaults } from '@/lib/action-view';

/**
 * Champ en lecture seule (date d'ouverture, avancement, source verrouillée, élément imposé) : <output>, que le libellé du
 * champ nomme (UX-04 ; aria-readonly n'est pas admis sur un simple bloc).
 */
function ReadOnly({ id, value }: { id: string; value: ReactNode }) {
  return <output id={id} className="input vg-readonly" aria-live="off">{value}</output>;
}

/** Avertissement « aucune donnée de santé » : élément AT (§ 4), plus le texte qui semble décrire une lésion. */
function HealthWarning({ texts }: { texts: string[] }) {
  const { t } = useI18n();
  const injury = texts.some((text) => mentionsInjury(text));
  return (
    <div role="note" className="vg-warn-note">
      <i className="ph ph-first-aid" aria-hidden />
      <span>
        {AT_HEALTH_WARNING}
        {injury && <strong style={{ display: 'block', fontWeight: 500 }}>{t('This text seems to describe a lesion or care: remove them, they stay in the accident sheet (restricted fields).')}</strong>}
      </span>
    </div>
  );
}

/**
 * Champs du formulaire d'action (création, QHSE seulement ; modification), ordre du formulaire Power Apps (§ 4).
 * `legacyOriginLabel` : origine Vigie d'avant la reprise, rappelée sous une source « à compléter » (modification).
 * `onDone` reçoit la réponse du serveur (avertissements non bloquants) ; un appelant `() => void` reste admis.
 */
export function ActionFields({ options, defaults = {}, onDone, onCancel, legacyOriginLabel }: {
  options: ActionFormOptions; defaults?: ActionDefaults; onDone: (state: FormState) => void; onCancel?: () => void; legacyOriginLabel?: string | null;
}) {
  const { t } = useI18n();
  const m = useMessageT();
  const editing = !!defaults.id;
  const status = defaults.status && isAvancement(defaults.status) ? defaults.status : 'a_faire';
  const openedOn = defaults.openedOn ?? options.today;

  // Source : imposée par l'écran (création), choisie, ou fixée (modification d'une action dont la source est posée).
  // Élément imposé sans indication de l'écran : sources que son type admet, jamais une source libre (D20 révisée).
  const sourceChoices = editing ? defaults.sourceChoices : creationSourceChoices(defaults);
  const choiceDefaults = { ...defaults, sourceChoices };
  const nonQse = !editing && !!defaults.link && sourceChoices?.length === 0;
  const locked = editing ? null : lockedSource(choiceDefaults);
  const sourceFixed = editing && defaults.source != null;
  const [source, setSource] = useState<string>(locked ?? (editing ? defaults.source ?? '' : initialSource(choiceDefaults)));

  // Élément : imposé par l'écran (champ caché), ou choisi dans le sélecteur du plan (filtré par la source, D20).
  const imposedLink = !editing && defaults.link ? defaults.link : null;
  const picker = !editing && !imposedLink && !!options.targets && sourceHasElement(source);
  const [link, setLink] = useState('');
  const choices = picker ? targetChoices(options.targets, source) : [];
  const pickedTarget = link ? options.targets?.find((t) => t.value === link) : undefined;
  const hasElement = !!imposedLink || !!pickedTarget;

  // Listes : la personne et le site encore portés par l'action restent des choix, signalés (withCurrent).
  const people = editing ? withCurrent(options.people, defaults.pilotId, `${defaults.pilotName ?? defaults.pilotId}${LEFT_SUFFIX}`) : options.people;
  // « Tous les sites » n'est jamais un choix : une action porte un seul site (§ 13).
  const writable = options.sites.filter(([v]) => v !== 'all');
  const sites = editing && defaults.siteId ? withCurrent(writable, defaults.siteId, `${defaults.siteId}${ARCHIVED_SITE_SUFFIX}`) : writable;
  const [siteId, setSiteId] = useState(editing ? defaults.siteId ?? '' : defaultSiteId(sites, { siteId: defaults.siteId }));

  const [dueOn, setDueOn] = useState(defaults.dueOn ?? '');
  const [verifyDueOn, setVerifyDueOn] = useState(defaults.verifyDueOn ?? '');
  const [texts, setTexts] = useState({ problem: defaults.problem ?? '', detail: defaults.detail ?? '' });
  const health = !!defaults.healthWarning || !!pickedTarget?.healthWarning;
  const warnings = planningWarnings({ openedOn, dueOn, verifyDueOn }, options.today);

  const verifyLocked = editing && status === 'verifiee';
  const showDone = editing && (status === 'terminee' || status === 'verifiee');
  const showVerification = editing && status === 'verifiee';

  const changeSource = (next: string) => {
    setSource(next);
    if (!linkStillAdmitted(options.targets, next, link)) setLink('');
  };
  const changeLink = (next: string) => {
    setLink(next);
    // Site proposé : celui de l'élément (§ 13), encore modifiable ; le serveur refuse un site différent de l'élément.
    const elementSite = targetSiteId(options.targets, next);
    if (elementSite) setSiteId(defaultSiteId(sites, { elementSiteId: elementSite, siteId }));
  };

  const sourceLabel = (k: string | null | undefined) => (k && k in ACTION_SOURCES ? labelT(t)(ACTION_SOURCES[k as keyof typeof ACTION_SOURCES].label) : k ?? '');
  const originHint = hasElement
    ? t('Optional: by default, the linked item’s reference.')
    : sourceHasElement(source) && picker ? t('Required without a linked item (e.g. letter, report, study no.).') : t('Required: letter, minutes, study no.…');

  return (
    <ActionForm action={saveAction} onDone={onDone} onCancel={onCancel} submitLabel={editing ? t('Save') : t('Create action')}
      submitIcon={editing ? undefined : 'ph-list-plus'}
      hidden={{
        id: defaults.id,
        from: editing ? status : undefined,
        version: editing ? defaults.version : undefined,
        link: imposedLink ?? undefined,
        source: locked ?? undefined,
        // Référence d'origine fixée à la création : renvoyée telle quelle (affichée en lecture seule).
        originRef: editing ? defaults.originRef ?? '' : undefined,
      }}>
      {nonQse && <div role="alert" className="vg-warn-note"><i className="ph ph-warning" aria-hidden /><span><ServerMessage text={NON_QSE_LINK_MESSAGE} /></span></div>}
      {health && <HealthWarning texts={[texts.problem, texts.detail]} />}

      <FormRow>
        <Field name="openedOn" label={t('Opening date')} hint={editing ? undefined : t('Today’s date, set by Vigie.')}>
          <ReadOnly id="openedOn" value={fmtDate(openedOn)} />
        </Field>
        <Field name="pilotId" label={t('Owner')} hint={editing && defaults.pilotId && !options.people.some(([v]) => v === defaults.pilotId) ? t('Left the workforce: designate a new owner.') : undefined}>
          <Select name="pilotId" options={people} defaultValue={defaults.pilotId ?? ''} placeholder={t('Choose…')} required />
        </Field>
      </FormRow>

      <FormRow>
        <Field name="status" label={t('Progress')} hint={editing ? t('Changed with “Change the progress”.') : undefined}>
          <ReadOnly id="status" value={labelT(t)(AVANCEMENT[status].label)} />
        </Field>
        <Field name="priority" label={t('Priority')}>
          <Select name="priority" options={PRIORITY_OPTIONS} defaultValue={defaults.priority ?? ''} placeholder={t('Choose…')} required />
        </Field>
      </FormRow>

      <FormRow>
        <Field name="dueOn" label={t('Target date')} hint={editing ? undefined : t('Not before today.')}>
          <Input name="dueOn" type="date" value={dueOn} min={editing ? undefined : options.today} onChange={(e) => setDueOn(e.target.value)} required />
        </Field>
        {showDone ? (
          <Field name="doneOn" label={t('Actual date')}>
            <Input name="doneOn" type="date" defaultValue={defaults.doneOn ?? ''} min={openedOn} max={options.today} required />
          </Field>
        ) : <div />}
      </FormRow>

      <Field name="source" label={t('Source#origin')} hint={
        sourceFixed ? t('Set at creation (ACT-01): it cannot be changed.')
          : editing ? `${t('To complete (migration).')}${legacyOriginLabel ? fill(t(' Vigie origin before migration: {origin}.'), { origin: legacyOriginLabel }) : ''}${sourceHint(source) ? ` ${sourceHint(source)}` : ''}`
            : locked ? t('Imposed by the linked item.') : sourceHint(source)
      }>
        {sourceFixed || locked
          ? <ReadOnly id="source" value={sourceLabel(sourceFixed ? defaults.source : locked)} />
          : <Select name="source" options={sourceOptions(sourceChoices)} value={source} placeholder={t('Choose…')} required
              onChange={(e) => changeSource(e.target.value)} />}
      </Field>
      {(sourceFixed || locked) && sourceHint(sourceFixed ? defaults.source : locked) && (
        <span className="vg-field-hint" style={{ marginTop: -6 }}>{sourceHint(sourceFixed ? defaults.source : locked)}</span>
      )}

      {imposedLink && (
        <Field name="link" label={t('Linked item')} hint={t('Imposed by the screen: it cannot be changed afterwards.')}>
          <ReadOnly id="link" value={defaults.linkLabel ?? imposedLink} />
        </Field>
      )}
      {picker && (
        <Field name="link" label={t('Linked item')} hint={choices.length ? t('Set at creation; proposes the item’s site.') : t('No item open to actions for this source.')}>
          <Select name="link" options={choices.map((c) => [c.value, c.label] as const)} value={link} placeholder={t('— None: origin reference —')}
            onChange={(e) => changeLink(e.target.value)} />
        </Field>
      )}

      {/* VG-02 : recommandation d'une étude de sécurité des procédés — réserve bloquante du jalon (modifiable ensuite par le QHSE depuis la fiche de l'étude). */}
      {!editing && (imposedLink ?? link).startsWith('safetystudy:') && (
        <Field name="safetyBlocking" label={t('Safety milestone')} hint={t('An open blocking reservation prevents passing the study’s milestone (read by Arche).')}>
          <Checkbox name="safetyBlocking" label={t('Blocking reservation')} />
        </Field>
      )}

      <Field name="originRef" label={t('Origin reference')} hint={editing ? t('Set at creation.') : originHint}>
        {editing
          ? <ReadOnly id="originRef" value={defaults.originRef || '—'} />
          : <Input name="originRef" defaultValue={defaults.originRef ?? ''} maxLength={ORIGIN_REF_MAX} required={!hasElement} />}
      </Field>

      <FormRow>
        <Field name="domain" label={t('Domain')}>
          <Select name="domain" options={DOMAIN_OPTIONS} defaultValue={defaults.domain ?? ''} placeholder={t('Choose…')} required />
        </Field>
        <Field name="riskLevel" label={t('Risk level')} hint={t('Optional.')}>
          <Select name="riskLevel" options={RISK_LEVEL_OPTIONS} defaultValue={defaults.riskLevel == null ? '' : String(defaults.riskLevel)} placeholder="—" />
        </Field>
      </FormRow>

      <Field name="problem" label={t('Description of the problem')}>
        <TextArea name="problem" rows={3} maxLength={ACTION_TEXT_MAX} defaultValue={defaults.problem ?? ''} required
          onChange={(e) => setTexts((prev) => ({ ...prev, problem: e.target.value }))} />
      </Field>
      <Field name="detail" label={t('Detail of the action')} hint={t('The first line is the short label (90 characters).')}>
        <TextArea name="detail" rows={4} maxLength={ACTION_TEXT_MAX} defaultValue={defaults.detail ?? ''} required
          placeholder={t('Action verb + object (e.g. Replace the textile slings of station 3…)')}
          onChange={(e) => setTexts((prev) => ({ ...prev, detail: e.target.value }))} />
      </Field>

      <FormRow>
        <Field name="verifyDueOn" label={t('Planned verification')} hint={
          verifyLocked ? t('Set: the action is verified.') : warnings.length ? <span className="vg-warn-text">{warnings.map(m).join(' ')}</span> : t('Effectiveness verification by the QHSE.')
        }>
          {verifyLocked
            ? <ReadOnly id="verifyDueOn" value={defaults.verifyDueOn ? fmtDate(defaults.verifyDueOn) : '—'} />
            : <Input name="verifyDueOn" type="date" value={verifyDueOn} min={editing ? undefined : options.today} onChange={(e) => setVerifyDueOn(e.target.value)} required />}
        </Field>
        <Field name="siteId" label={t('Site')} hint={pickedTarget?.siteId ? t('Site of the linked item.') : undefined}>
          <Select name="siteId" options={sites} value={siteId} placeholder={t('Choose…')} required onChange={(e) => setSiteId(e.target.value)} />
        </Field>
      </FormRow>

      <FormRow>
        <Field name="estimatedCost" label={t('Estimated cost (€ incl. VAT)')} hint={t('Optional, without the time spent.')}>
          <Input name="estimatedCost" type="number" inputMode="decimal" step="0.01" min="0" defaultValue={numberField(defaults.estimatedCost)} />
        </Field>
        <Field name="actualCost" label={t('Actual cost (€ incl. VAT)')} hint={t('Optional.')}>
          <Input name="actualCost" type="number" inputMode="decimal" step="0.01" min="0" defaultValue={numberField(defaults.actualCost)} />
        </Field>
      </FormRow>

      {showVerification && (
        <Field name="hours" label={t('Time logged (h)')} hint={t('Time actually spent. Nature, finding, result and verification date are changed with “Reopen” then a new verification.')}>
          <Input name="hours" type="number" inputMode="decimal" step="0.01" min="0" defaultValue={numberField(defaults.hours)} />
        </Field>
      )}
    </ActionForm>
  );
}

/** Bouton « Nouvelle action » (ou libellé personnalisé) ouvrant le formulaire ; les écrans ne l'affichent qu'au QHSE (ACT-22). */
export function NewActionButton({ options, defaults, label, className = 'btn btn-primary vg-btn-sm', icon = 'ph-plus', style, disabled, tooltip }: {
  options: ActionFormOptions; defaults?: ActionDefaults; label?: string; className?: string; icon?: string; style?: CSSProperties; disabled?: boolean; tooltip?: string;
}) {
  const { t } = useI18n();
  return (
    <DialogButton label={label ?? t('New action')} icon={icon} className={className} style={style} disabled={disabled} tooltip={tooltip}
      title={defaults?.id ? fill(t('Edit {id}'), { id: defaults.id }) : t('New QSE action')} kicker={t('QSE action plan')} width={640}>
      {(close) => <ActionFields options={options} defaults={defaults} onDone={close} onCancel={close} />}
    </DialogButton>
  );
}
