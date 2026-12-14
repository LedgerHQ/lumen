---
changes:
  - change: changed
    surface: dependency
    ref: 'react-native'
    signal: silent # only a peer warning under pnpm, yarn or --legacy-peer-deps
    detect:
      - { pattern: '"react-native":\s*"[~^>=\s]*0\.(7\d|8[0-5])\b', in: manifests }
      - { pattern: '"react-native":\s*"catalog:', in: manifests, expect: review }
  - change: changed
    surface: dependency
    ref: 'react-native-reanimated'
    signal: silent # only a peer warning under pnpm, yarn or --legacy-peer-deps
    detect:
      - { pattern: '"react-native-reanimated":\s*"[~^>=\s]*4\.[0-3]\b', in: manifests }
      - { pattern: '"react-native-reanimated":\s*"catalog:', in: manifests, expect: review }
  - change: changed
    surface: dependency
    ref: 'react-native-worklets'
    signal: silent # only a peer warning under pnpm, yarn or --legacy-peer-deps
    detect:
      - { pattern: '"react-native-worklets":\s*"[~^>=\s]*0\.[4-8]\b', in: manifests }
      - { pattern: '"react-native-worklets":\s*"catalog:', in: manifests, expect: review }
  - change: changed
    surface: dependency
    ref: 'expo'
    signal: silent # only a peer warning under pnpm, yarn or --legacy-peer-deps
    detect:
      - { pattern: '"expo":\s*"[~^>=\s]*5[0-6]\b', in: manifests }
      - { pattern: '"expo":\s*"catalog:', in: manifests, expect: review }
  - change: changed
    surface: dependency
    ref: 'expo-clipboard'
    signal: silent # only a peer warning under pnpm, yarn or --legacy-peer-deps
    detect:
      - { pattern: '"expo-clipboard":\s*"[~^>=\s]*(8|5[56])\b', in: manifests }
      - { pattern: '"expo-clipboard":\s*"catalog:', in: manifests, expect: review }
  - change: changed
    surface: dependency
    ref: 'expo-haptics'
    signal: silent # only a peer warning under pnpm, yarn or --legacy-peer-deps
    detect:
      - { pattern: '"expo-haptics":\s*"[~^>=\s]*(1[45]|5[56])\b', in: manifests }
      - { pattern: '"expo-haptics":\s*"catalog:', in: manifests, expect: review }
---

## Before → after

```json before
"dependencies": {
  "react-native": "0.81.6",
  "react-native-reanimated": "4.3.4",
  "react-native-worklets": "0.8.1",
  "expo": "~54.0.0",
  "expo-clipboard": "~8.0.8",
  "expo-haptics": "~15.0.8"
}
```

```json after
"dependencies": {
  "react-native": "0.86.3",
  "react-native-reanimated": "4.5.1",
  "react-native-worklets": "0.10.1",
  "expo": "~57.0.31",
  "expo-clipboard": "~57.0.2",
  "expo-haptics": "~57.0.3"
}
```

## Decide

`@ledgerhq/lumen-ui-rnative` now supports React Native 0.86 only: it peers on
`react-native` `>=0.86.0 <0.87`, `react-native-reanimated` `^4.4.0`,
`react-native-worklets` `>=0.9.0 <0.11`, and Expo SDK 57 (`expo` `>=57.0.0`,
`expo-clipboard` and `expo-haptics` `^57.0.0`). Its styles spread
`StyleSheet.absoluteFill`, which React Native 0.81 types reject.

- An app still on React Native 0.85 or older cannot take this version. Default:
  stop the upgrade and report it, rather than forcing the install.
- Upgrading React Native is the app's own project. Follow the React Native
  upgrade helper and Expo SDK 57 notes, then `npx expo install --fix` to align
  `expo-clipboard`, `expo-haptics`, Reanimated and worklets.
- A `catalog:` hit is resolved in `pnpm-workspace.yaml`: check the version
  there, and in any `overrides` or `resolutions`.

## Verify

No version-range hits, and every `catalog:` hit resolves to an allowed version.
Install shows no peer warning for these packages. The app builds on iOS and
Android, and Lumen components render and animate.
