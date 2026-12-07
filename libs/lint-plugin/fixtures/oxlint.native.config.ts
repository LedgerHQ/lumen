import { defineConfig } from 'oxlint';

import lumen from '@ledgerhq/lumen-lint-plugin/oxlint';

// What a consumer writes to opt in to the logical-properties rule.
export default defineConfig({
  extends: [lumen.configs.reactnative.strict],
  rules: { 'lumen/enforce-logical-properties': 'error' },
});
