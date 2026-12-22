import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { resolveRenderLabel } from './renderProp';

describe('resolveRenderLabel', () => {
  it('should return the children when there are some', () => {
    const render = createElement('a', { href: '/x' }, 'Element label');
    expect(resolveRenderLabel('Own label', render)).toBe('Own label');
  });

  it('should keep falsy but rendered children such as 0', () => {
    expect(resolveRenderLabel(0, createElement('a', null, 'Label'))).toBe(0);
  });

  it('should fall back to the render element children', () => {
    const render = createElement('a', { href: '/x' }, 'Element label');
    expect(resolveRenderLabel(undefined, render)).toBe('Element label');
  });

  it('should return undefined for a render function or no render', () => {
    expect(resolveRenderLabel(undefined, () => null)).toBeUndefined();
    expect(resolveRenderLabel(undefined, undefined)).toBeUndefined();
  });

  it('should return undefined for an element without children', () => {
    expect(
      resolveRenderLabel(null, createElement('a', { href: '/x' })),
    ).toBeUndefined();
  });
});
