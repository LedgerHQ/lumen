import {
  DisabledProvider,
  isTextChildren,
  useDisabledContext,
} from '@ledgerhq/lumen-utils-shared';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import type { StyledPressableProps } from '../../../../styles';
import { useRender } from '../../../utils/useRender';
import { Box, Pressable, Text } from '../../primitives';
import type {
  TileContentProps,
  TileDescriptionProps,
  TileProps,
  TileRenderState,
  TileTitleProps,
  TileTrailingContentProps,
} from './types';

type Appearance = NonNullable<TileProps['appearance']>;

const useRootStyles = ({
  appearance,
  disabled,
  pressed,
  centered,
}: {
  appearance: Appearance;
  disabled: boolean;
  pressed: boolean;
  centered: boolean;
}) => {
  return useStyleSheet(
    (t) => {
      const bgColors: Record<Appearance, string> = {
        'no-background': t.colors.bg.baseTransparent,
        card: t.colors.bg.surface,
      };

      const pressedBgColors: Record<Appearance, string> = {
        'no-background': t.colors.bg.baseTransparentPressed,
        card: t.colors.bg.surfacePressed,
      };

      return {
        container: StyleSheet.flatten([
          {
            position: 'relative',
            flexDirection: 'column',
            overflow: 'hidden',
            width: '100%',
            flex: 1,
            alignItems: 'center',
            gap: t.spacings.s8,
            paddingHorizontal: t.spacings.s8,
            paddingVertical: t.spacings.s12,
            borderRadius: t.borderRadius.sm,
            backgroundColor: bgColors[appearance],
          },
          pressed &&
            !disabled && {
              backgroundColor: pressedBgColors[appearance],
            },
          centered && {
            justifyContent: 'center',
          },
        ]),
      };
    },
    [appearance, disabled, pressed, centered],
  );
};

/**
 * A flexible tile component that uses a composite pattern for maximum customization.
 * Displays content in a vertical layout with support for spots, text, and custom content.
 *
 * @see {@link https://ldls-react-native.vercel.app/?path=/docs/rnative-tile--docs Guidelines}
 *
 * @warning The `lx` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the tile's core appearance (colors, padding, etc). Use the `appearance` prop instead.
 *
 * @example
 * // Basic tile with icon and content
 * import { Tile, TileContent, TileTitle, TileDescription } from '@ledgerhq/lumen-ui-rnative';
 * import { Spot } from '@ledgerhq/lumen-ui-rnative';
 * import { Wallet } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <Tile appearance="card" onPress={() => console.log('Pressed!')}>
 *   <Spot icon={Wallet} />
 *   <TileContent>
 *     <TileTitle>My Wallet</TileTitle>
 *     <TileDescription>Description</TileDescription>
 *   </TileContent>
 * </Tile>
 *
 * @example
 * // With trailing content (Tags)
 * import { Tile, TileContent, TileTitle, TileTrailingContent, Tag } from '@ledgerhq/lumen-ui-rnative';
 * import { Bitcoin } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <Tile appearance="card" onLongPress={() => console.log('Long pressed')}>
 *   <Spot icon={Bitcoin} />
 *   <TileContent>
 *     <TileTitle>Bitcoin</TileTitle>
 *     <TileTrailingContent>
 *       <Tag label="Active" />
 *     </TileTrailingContent>
 *   </TileContent>
 * </Tile>
 */
export function Tile({
  lx = {},
  style,
  appearance = 'no-background',
  disabled: disabledProp = false,
  centered = false,
  children,
  ref,
  render,
  ...props
}: TileProps) {
  const disabled = useDisabledContext({
    consumerName: 'Tile',
    mergeWith: { disabled: disabledProp },
  });

  return (
    <DisabledProvider value={{ disabled }}>
      {useRender<TileRenderState, StyledPressableProps, View>({
        render,
        defaultComponent: Pressable,
        ref,
        state: { disabled: !!disabled },
        props: {
          lx,
          style: StyleSheet.flatten([
            { width: '100%', overflow: 'hidden' },
            style,
          ]),
          disabled,
          accessibilityRole: 'button',
          accessibilityState: { disabled },
          ...props,
          children: ({ pressed }) => (
            <TilePressableContent
              appearance={appearance}
              disabled={!!disabled}
              pressed={pressed}
              centered={centered}
            >
              {children}
            </TilePressableContent>
          ),
        },
      })}
    </DisabledProvider>
  );
}

function TilePressableContent({
  appearance,
  disabled,
  pressed,
  centered,
  children,
}: {
  appearance: Appearance;
  disabled: boolean;
  pressed: boolean;
  centered: boolean;
  children: ReactNode;
}) {
  const styles = useRootStyles({ appearance, disabled, pressed, centered });
  return <View style={styles.container}>{children}</View>;
}

const useContentStyles = () => {
  return useStyleSheet(
    (t) => ({
      container: {
        width: t.sizes.full,
        alignItems: 'center',
      },
    }),
    [],
  );
};
/**
 * A container for grouping TileTitle, TileDescription and TileTrailingContent with consistent spacing.
 * Use this to wrap text content within a Tile.
 *
 * @example
 * <Tile>
 *   <TileContent>
 *     <TileTitle>My Title</TileTitle>
 *     <TileDescription>Description</TileDescription>
 *     <TileTrailingContent>
 *       <Tag label="Active" />
 *     </TileTrailingContent>
 *   </TileContent>
 * </Tile>
 */
export function TileContent({ children, lx, style }: TileContentProps) {
  const styles = useContentStyles();
  return (
    <Box
      lx={lx}
      style={StyleSheet.flatten([styles.container, style])}
      testID='tile-content'
    >
      {children}
    </Box>
  );
}

const useTitleStyles = ({ disabled }: { disabled: boolean }) => {
  return useStyleSheet(
    (t) => ({
      container: {
        width: t.sizes.full,
        alignItems: 'center',
      },
      text: StyleSheet.flatten([
        t.typographies.body2SemiBold,
        {
          alignItems: 'center',
          width: t.sizes.full,
          textAlign: 'center',
          color: disabled ? t.colors.text.disabled : t.colors.text.base,
        },
      ]),
    }),
    [disabled],
  );
};

/**
 * The primary text label for a Tile. Automatically inherits the disabled state from the parent Tile.
 * Text will truncate with ellipsis if it exceeds the available width, unless `numberOfLines` is changed.
 * If children is a string, it will be automatically wrapped in a Text component.
 */
export function TileTitle({
  children,
  lx,
  style,
  numberOfLines = 1,
}: TileTitleProps) {
  const disabled = useDisabledContext({
    consumerName: 'TileTitle',
    contextRequired: true,
  });
  const styles = useTitleStyles({ disabled });

  if (isTextChildren(children)) {
    return (
      <Text
        testID='tile-title'
        numberOfLines={numberOfLines}
        lx={lx}
        style={StyleSheet.flatten([styles.text, style])}
      >
        {children}
      </Text>
    );
  }

  return (
    <Box
      lx={lx}
      style={StyleSheet.flatten([styles.container, style])}
      testID='tile-title'
    >
      {children}
    </Box>
  );
}

const useDescriptionStyles = ({ disabled }: { disabled: boolean }) => {
  return useStyleSheet(
    (t) => ({
      container: {
        width: t.sizes.full,
        alignItems: 'center',
      },
      text: StyleSheet.flatten([
        t.typographies.body3,
        {
          width: t.sizes.full,
          alignItems: 'center',
          textAlign: 'center',
          color: disabled ? t.colors.text.disabled : t.colors.text.muted,
        },
      ]),
    }),
    [disabled],
  );
};

/**
 * The secondary text label for a Tile. Automatically inherits the disabled state from the parent Tile.
 * Text will truncate with ellipsis if it exceeds the available width, unless `numberOfLines` is changed.
 * If children is a string, it will be automatically wrapped in a Text component.
 *
 * @example
 * <Tile>
 *   <TileContent>
 *     <TileTitle>My Title</TileTitle>
 *     <TileDescription>My Description</TileDescription>
 *   </TileContent>
 * </Tile>
 */
export function TileDescription({
  children,
  lx,
  style,
  numberOfLines = 1,
}: TileDescriptionProps) {
  const disabled = useDisabledContext({
    consumerName: 'TileDescription',
    contextRequired: true,
  });
  const styles = useDescriptionStyles({ disabled });

  if (isTextChildren(children)) {
    return (
      <Text
        lx={lx}
        numberOfLines={numberOfLines}
        style={StyleSheet.flatten([styles.text, style])}
        testID='tile-description'
      >
        {children}
      </Text>
    );
  }

  return (
    <Box
      lx={lx}
      style={StyleSheet.flatten([styles.container, style])}
      testID='tile-description'
    >
      {children}
    </Box>
  );
}

const useTrailingContentStyles = () => {
  return useStyleSheet(
    (t) => ({
      container: {
        width: t.sizes.full,
        alignItems: 'center',
        marginTop: t.spacings.s4,
        gap: t.spacings.s8,
      },
    }),
    [],
  );
};

/**
 * A container for trailing content inside TileContent.
 * Use this to wrap Tags, labels, or other supplementary information after title and description.
 * Multiple items inside will have 8px spacing between them.
 *
 * @example
 * <Tile>
 *   <TileSpot icon={Settings} />
 *   <TileContent>
 *     <TileTitle>My Title</TileTitle>
 *     <TileDescription>Description</TileDescription>
 *     <TileTrailingContent>
 *       <Tag label="Active" />
 *     </TileTrailingContent>
 *   </TileContent>
 * </Tile>
 */
export function TileTrailingContent({
  children,
  lx,
  style,
}: TileTrailingContentProps) {
  const styles = useTrailingContentStyles();
  return (
    <Box
      lx={lx}
      style={StyleSheet.flatten([styles.container, style])}
      testID='tile-trailing-content'
    >
      {children}
    </Box>
  );
}
