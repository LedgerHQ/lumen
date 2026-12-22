import { afterEach, describe, expect, it, vi } from 'vitest';
import { focusSection, getHashId, updateHash } from './location';

describe('updateHash', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    window.history.replaceState(null, '', '/');
  });

  it('should not stack history for an id with non-ASCII characters', () => {
    const pushState = vi.spyOn(window.history, 'pushState');

    updateHash('résumé', false);
    updateHash('résumé', false);

    expect(pushState).toHaveBeenCalledTimes(1);
    expect(decodeURIComponent(window.location.hash)).toBe('#résumé');
  });
});

describe('focusSection', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  it('should focus a section that is not focusable, by script only', () => {
    document.body.innerHTML = '<h2 id="setup">Setup</h2>';

    focusSection('setup');

    const heading = document.getElementById('setup');
    expect(document.activeElement).toBe(heading);
    expect(heading?.getAttribute('tabindex')).toBe('-1');
  });

  it('should keep the tabindex of a focusable section', () => {
    document.body.innerHTML = '<a id="setup" href="/setup">Setup</a>';

    focusSection('setup');

    const link = document.getElementById('setup');
    expect(document.activeElement).toBe(link);
    expect(link?.hasAttribute('tabindex')).toBe(false);
  });

  it('should do nothing when the section does not exist', () => {
    expect(() => focusSection('missing')).not.toThrow();
  });
});

describe('getHashId', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/');
  });

  it('should decode the section id in the hash', () => {
    window.history.replaceState(null, '', '#r%C3%A9sum%C3%A9');

    expect(getHashId()).toBe('résumé');
  });

  it('should return undefined without a hash', () => {
    expect(getHashId()).toBeUndefined();
  });

  it('should return undefined for malformed encoding', () => {
    window.history.replaceState(null, '', '#%E0%A4%A');

    expect(getHashId()).toBeUndefined();
  });
});
