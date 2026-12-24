/**
 * The URL fragment of a section id, encoded the way the browser stores it in
 * `location.hash`.
 */
export const toHash = (id: string): string => `#${encodeURIComponent(id)}`;

/**
 * The section id in the URL hash, decoded. Undefined when there is no hash or
 * it is not valid percent-encoding.
 */
export const getHashId = (): string | undefined => {
  const hash = window.location.hash.slice(1);
  if (!hash) return undefined;
  try {
    return decodeURIComponent(hash);
  } catch {
    return undefined;
  }
};

/**
 * Sets the URL hash to the section without scrolling. Replaces the entry when
 * the hash is already there, so repeated clicks don't stack history.
 */
export const updateHash = (id: string, replace: boolean): void => {
  const hash = toHash(id);
  if (replace || window.location.hash === hash) {
    window.history.replaceState(window.history.state, '', hash);
  } else {
    window.history.pushState(null, '', hash);
  }
};

/**
 * Moves focus to a section without scrolling, so the next Tab continues from it,
 * as a native in-page link would (WCAG 2.4.3).
 */
export const focusSection = (id: string): void => {
  const target = document.getElementById(id);
  if (!target) return;

  target.focus({ preventScroll: true });
  if (document.activeElement !== target && !target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  }
};
