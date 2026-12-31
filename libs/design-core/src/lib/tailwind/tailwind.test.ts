import { beforeAll, describe, expect, it } from 'vitest';
import { normalizeCss } from './testing/cssFingerprint.js';
import {
  compileCss,
  loadDesignSystem,
  lumenCss,
} from './testing/loadTailwind.js';

type DesignSystem = Awaited<ReturnType<typeof loadDesignSystem>>;

/**
 * A few real classes compiled from `ledger-live.css`, read as CSS. The token
 * utilities are generated and committed, so `design-build check` already
 * guards them; these mostly guard the hand-written `lumen.css`, which nothing
 * else does.
 */
describe('Lumen Tailwind classes', () => {
  let lumen: DesignSystem;
  // Without the `@property` registrations Tailwind appends to its own utilities.
  const css = (className: string): string =>
    normalizeCss(lumen.candidatesToCss([className])[0] ?? '').replace(
      / @property [^{]+\{[^}]*\}/g,
      '',
    );

  beforeAll(async () => {
    lumen = await loadDesignSystem(lumenCss('ledger-live.css'));
  });

  it('maps token utilities to their variables', () => {
    expect(css('bg-base')).toMatchInlineSnapshot(
      `".bg-base { background-color: var(--background-base) }"`,
    );
    expect(css('text-muted')).toMatchInlineSnapshot(
      `".text-muted { color: var(--text-muted) }"`,
    );
    expect(css('p-16')).toMatchInlineSnapshot(
      `".p-16 { padding: var(--spacing-16) }"`,
    );
    expect(css('rounded-md')).toMatchInlineSnapshot(
      `".rounded-md { border-radius: var(--border-radius-md) }"`,
    );
    expect(css('heading-0')).toMatchInlineSnapshot(
      `".heading-0 { font-family: var(--font-family-font); font-size: var(--font-style-heading-0-size); font-weight: var(--font-style-heading-0-weight-medium); line-height: var(--font-style-heading-0-line-height); letter-spacing: var(--font-style-heading-0-letter-spacing); -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale }"`,
    );
    expect(css('shadow-md')).toMatchInlineSnapshot(
      `".shadow-md { --tw-shadow: var(--shadow-md); box-shadow: var(--tw-inset-shadow), var(--tw-inset-ring-shadow), var(--tw-ring-offset-shadow), var(--tw-ring-shadow), var(--tw-shadow) }"`,
    );
  });

  it('keeps the hand-written wiring of lumen.css', () => {
    expect(css('dark:bg-base')).toMatchInlineSnapshot(
      `".dark\\:bg-base { &:is(.dark, .dark *):not(:where(.dark .light, .dark .light *)) { background-color: var(--background-base) } }"`,
    );
    expect(css('md:p-16')).toMatchInlineSnapshot(
      `".md\\:p-16 { @media (width >= 768px) { padding: var(--spacing-16) } }"`,
    );
    expect(css('animate-fade-in')).toMatchInlineSnapshot(
      `".animate-fade-in { animation: fade-in 300ms ease-in }"`,
    );
    expect(css('z-dialog-content')).toMatchInlineSnapshot(
      `".z-dialog-content { z-index: 100 }"`,
    );
    expect(css('scrollbar-none')).toMatchInlineSnapshot(
      `".scrollbar-none { scrollbar-width: none; &::-webkit-scrollbar { display: none } }"`,
    );
    expect(css('scrollbar-custom')).toMatchInlineSnapshot(
      `".scrollbar-custom { scrollbar-width: thin; scrollbar-color: var(--background-muted-strong) transparent; &::-webkit-scrollbar { width: var(--size-10) } &::-webkit-scrollbar-track { background: transparent } &::-webkit-scrollbar-thumb { background-color: var(--background-muted-strong); border-radius: var(--border-radius-full); border: var(--size-2) solid transparent; background-clip: padding-box } &::-webkit-scrollbar-thumb:hover { background-color: var(--background-muted-strong-hover); border: var(--size-2) solid transparent } &::-webkit-scrollbar-thumb:active { background-color: var(--background-muted-strong-hover); border: var(--size-2) solid transparent } }"`,
    );
    expect(css('mask-fade-y')).toMatchInlineSnapshot(
      `".mask-fade-y { -webkit-mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent); mask-image: linear-gradient(to bottom, transparent, black 20%, black 80%, transparent) }"`,
    );
  });

  it('applies the Lumen scrollbar to every element in the base layer', async () => {
    const compiled = await compileCss(lumenCss('ledger-live.css'));
    const baseRule = /@layer base \{\s*\* \{\s*scrollbar-width: thin;/;

    expect(compiled.build([])).toMatch(baseRule);
  });

  it('layers trigger indicators above an open trigger but below toasts', () => {
    const zIndex = (className: string): number =>
      Number(/z-index: (\d+)/.exec(css(className))?.[1]);

    expect(zIndex('z-above-popup-trigger')).toBeGreaterThan(zIndex('z-menu'));
    expect(zIndex('z-toast')).toBeGreaterThan(zIndex('z-above-popup-trigger'));
  });

  it('keeps the Tailwind classes that are not Lumen tokens', () => {
    expect(css('max-w-prose')).toMatchInlineSnapshot(
      `".max-w-prose { max-width: 65ch }"`,
    );
  });

  it('drops the Tailwind defaults Lumen replaces with tokens', () => {
    for (const className of [
      'text-lg',
      'font-bold',
      'leading-tight',
      'bg-red-500',
    ]) {
      expect(css(className), className).toBe('');
    }
  });
});
