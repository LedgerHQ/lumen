/**
 * One Figma icon name gives every published name, so the React component, the
 * string module and its file always agree.
 */

const IDENTIFIER = /^[A-Za-z_$][\w$]*$/;

const assertIdentifier = (identifier: string, name: string): string => {
  if (!IDENTIFIER.test(identifier)) {
    throw new Error(
      `Icon "${name}" gives "${identifier}", which is not a valid identifier: rename it in Figma`,
    );
  }
  return identifier;
};

/** Published file name: `auto-Lock` and `autoLock` → `auto-lock`, `ai bubble` → `ai-bubble`, `chart-5` stays. */
export const toKebabCase = (name: string): string =>
  name
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .split(/[-_ ]+/)
    .filter(Boolean)
    .join('-')
    .toLowerCase();

const capitalize = (word: string): string =>
  word[0].toUpperCase() + word.slice(1);

/** Component name: `arrow-up` → `ArrowUp`, `autoLock` → `AutoLock`. */
export const toPascalCase = (name: string): string =>
  assertIdentifier(toKebabCase(name).split('-').map(capitalize).join(''), name);

/**
 * Export name: `arrow-left` → `arrowLeftIcon`. The suffix keeps names such as
 * `delete` and `switch` from being reserved words.
 */
export const toExportName = (name: string): string => {
  const [first, ...rest] = toKebabCase(name).split('-');
  return assertIdentifier(`${first}${rest.map(capitalize).join('')}Icon`, name);
};

/** Lottie export name: `cloud-sync` → `cloudSync`. */
export const toCamelCase = (name: string): string => {
  const pascal = toPascalCase(name);
  return pascal.charAt(0).toLowerCase() + pascal.slice(1);
};
