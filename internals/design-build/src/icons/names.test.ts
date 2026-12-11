import { describe, expect, it } from 'vitest';
import { toExportName, toKebabCase, toPascalCase } from './names.js';

describe('toKebabCase', () => {
  it.each([
    ['arrow-up', 'arrow-up'],
    ['auto-Lock', 'auto-lock'],
    ['autoLock', 'auto-lock'],
    ['ai bubble', 'ai-bubble'],
    [' nested', 'nested'],
    ['chart-5-fill', 'chart-5-fill'],
  ])('%s → %s', (name, expected) => {
    expect(toKebabCase(name)).toBe(expected);
  });
});

describe('toPascalCase', () => {
  it.each([
    ['arrow-up', 'ArrowUp'],
    ['auto-Lock', 'AutoLock'],
    ['autoLock', 'AutoLock'],
    ['ai bubble', 'AiBubble'],
    [' nested', 'Nested'],
    ['chart-5-fill', 'Chart5Fill'],
  ])('%s → %s', (name, expected) => {
    expect(toPascalCase(name)).toBe(expected);
  });
});

describe('toExportName', () => {
  it.each([
    ['arrow-left', 'arrowLeftIcon'],
    ['delete', 'deleteIcon'],
    ['chart-5-fill', 'chart5FillIcon'],
    ['ai bubble', 'aiBubbleIcon'],
    ['autoLock', 'autoLockIcon'],
  ])('%s → %s', (name, expected) => {
    expect(toExportName(name)).toBe(expected);
  });
});

describe('names that are no identifier', () => {
  it.each(['1inch', 'usd.c'])('%s throws', (name) => {
    expect(() => toPascalCase(name)).toThrow(/rename it in Figma/);
    expect(() => toExportName(name)).toThrow(/rename it in Figma/);
  });
});
