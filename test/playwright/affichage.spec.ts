import { expect, test } from '@playwright/test';
import { asRole } from './helpers';

// Norma 2.1 (COQUE.md § 4) : FR / EN au-dessus de sombre / clair, empilés, de même taille, dernier élément de l'en-tête de
// page (barre supérieure ≤ 1024 px) ; cookie atrium-theme (Norma 3.0) relu par le serveur qui pose data-theme sur <html> au rendu (pas
// de flash), sombre par défaut ; cookie vigie-lang pour la langue (VG-N01).

test('affichage sombre par défaut, clair par le bouton, gardé au rechargement', async ({ page, context, baseURL }) => {
  await asRole(context, baseURL!, 'Animateur QHSE', 'site_a');
  await page.goto('/');
  await page.waitForLoadState('networkidle'); // bouton hydraté
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'dark');
  const group = page.locator('.coque-header').getByRole('group', { name: 'Affichage' });
  await expect(group.getByRole('button', { name: 'Affichage sombre' })).toHaveAttribute('aria-pressed', 'true');

  await group.getByRole('button', { name: 'Affichage clair' }).click();
  await expect(html).toHaveAttribute('data-theme', 'light');
  const cookie = (await context.cookies()).find((c) => c.name === 'atrium-theme');
  expect(cookie?.value).toBe('light');
  expect(cookie?.path).toBe('/');

  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await expect(group.getByRole('button', { name: 'Affichage clair' })).toHaveAttribute('aria-pressed', 'true');

  await group.getByRole('button', { name: 'Affichage sombre' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('langue au-dessus de l’affichage, même taille, dernier élément de l’en-tête', async ({ page, context, baseURL }) => {
  await asRole(context, baseURL!, 'Animateur QHSE', 'site_a');
  await page.goto('/');
  const pair = page.locator('.coque-header > .coque-prefs');
  await expect(pair).toBeVisible();
  expect(await pair.evaluate((el) => el.parentElement!.lastElementChild === el)).toBe(true);
  const [lang, theme] = await pair.locator('.coque-pref').evaluateAll((els) => els.map((e) => {
    const r = e.getBoundingClientRect();
    return { x: r.x, y: r.y, w: r.width, h: r.height, label: e.getAttribute('aria-label') };
  }));
  expect(lang.label).toBe('Langue');
  expect(theme.label).toBe('Affichage');
  expect(lang.y).toBeLessThan(theme.y);
  expect([lang.x, lang.w, lang.h]).toEqual([theme.x, theme.w, theme.h]);
});

// VG-N01 : français par défaut ; EN rend la coque (barre latérale, navigation, en-tête) en anglais, cookie vigie-lang relu
// par le serveur ; FR ramène le français. Les identifiants de route restent en français.
test('français par défaut, anglais par le sélecteur FR / EN, gardé au rechargement', async ({ page, context, baseURL }) => {
  await asRole(context, baseURL!, 'Animateur QHSE', 'site_a');
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('lang', 'fr');
  const header = page.locator('.coque-header');
  const langs = header.getByRole('group', { name: 'Langue' });
  await expect(langs.getByRole('button', { name: 'FR' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('navigation', { name: 'Menu commun' }).getByRole('link', { name: /^Accueil/ })).toBeVisible();

  await langs.getByRole('button', { name: 'EN' }).click();
  await expect(page.getByRole('navigation', { name: 'Common menu' }).getByRole('link', { name: /^Home/ })).toBeVisible();
  await expect(html).toHaveAttribute('lang', 'en');
  expect((await context.cookies()).find((c) => c.name === 'vigie-lang')?.value).toBe('en');
  await page.reload();
  await page.waitForLoadState('networkidle');
  await expect(page.getByRole('navigation', { name: 'Common menu' }).getByRole('link', { name: /^Action plan/ })).toHaveAttribute('href', '/actions');

  await page.locator('.coque-header').getByRole('group', { name: 'Language' }).getByRole('button', { name: 'FR' }).click();
  await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();
});

// VG-N07 : ⌘K / Ctrl+K place le curseur dans la recherche de pages, sous la marque ; Entrée ouvre la première page trouvée.
test('recherche de pages ⌘K', async ({ page, context, baseURL }) => {
  await asRole(context, baseURL!, 'Animateur QHSE', 'site_a');
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.keyboard.press('ControlOrMeta+k');
  const input = page.getByRole('textbox', { name: 'Aller à une page…' });
  await expect(input).toBeFocused();
  await input.fill('veille');
  await expect(page.locator('.coque-side').getByRole('link', { name: /Veille et contrôles/ })).toBeVisible();
  await input.press('Enter');
  await expect(page).toHaveURL(/\/veille$/);
});

// Norma 3.3 (COQUE.md § 2 ter) : au-delà de 1024 px, barre en rail d'icônes ; une souris arrêtée la déploie par-dessus la
// page, elle se replie à la sortie ; un clic direct sur une icône ouvre la page sans la déployer ; réglage par l'épingle
// gardé dans le cookie commun atrium-nav.
test('barre latérale en verre : rail, survol, clic direct, réglage', async ({ page, context, baseURL }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await asRole(context, baseURL!, 'Animateur QHSE', 'site_a');
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  const side = page.locator('.coque-side');
  const width = () => side.evaluate((el) => Math.round(el.getBoundingClientRect().width));
  const mainLeft = () => page.locator('.coque-main').evaluate((el) => Math.round(el.getBoundingClientRect().left));
  await expect(side).toHaveClass(/is-narrow/);
  expect(await width()).toBe(72);
  const left = await mainLeft();

  // Survol arrêté : déployée par-dessus la page (le contenu ne bouge pas).
  await page.mouse.move(40, 300);
  await page.waitForTimeout(700);
  await expect(side).not.toHaveClass(/is-narrow/);
  await expect.poll(width).toBe(232);
  expect(await mainLeft()).toBe(left);
  // Sortie : repliée.
  await page.mouse.move(900, 400);
  await expect(side).toHaveClass(/is-narrow/);

  // Clic direct sur une icône : la page s'ouvre, la barre reste en rail.
  const link = page.getByRole('navigation', { name: 'Menu commun' }).getByRole('link', { name: /^Plan d.actions/ });
  await expect(link).toHaveAttribute('title', /^Plan d.actions/);
  await link.click();
  await expect(page).toHaveURL(/\/actions$/);
  await expect(side).toHaveClass(/is-narrow/);

  // Réglage : « Toujours déployé », gardé dans le cookie commun.
  await page.mouse.move(900, 400);
  await page.getByRole('button', { name: 'Comportement du menu' }).click();
  await page.getByRole('button', { name: 'Toujours déployé', exact: true }).click();
  await expect(side).not.toHaveClass(/is-narrow/);
  expect((await context.cookies()).find((c) => c.name === 'atrium-nav')?.value).toBe('open.450');
});
