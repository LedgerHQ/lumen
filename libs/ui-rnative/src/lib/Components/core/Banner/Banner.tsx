import {
  createSafeContext,
  isTextChildren,
} from '@ledgerhq/lumen-utils-shared';
import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useStyleSheet } from '../../../../styles';
import { useCommonTranslation } from '../../../../translations';
import { Box } from '../../primitives';
import { Close } from '../../symbols';
import { IconButton } from '../IconButton';
import type {
  BannerActionsProps,
  BannerAppearance,
  BannerContentProps,
  BannerContextValue,
  BannerDescriptionProps,
  BannerLayout,
  BannerProps,
  BannerTitleProps,
  BannerTrailingProps,
} from './types';

const [BannerProvider, useBannerContext] =
  createSafeContext<BannerContextValue>('Banner');

// Lets the text parts require BannerContent, so they never land in the trailing area by mistake.
const [BannerContentProvider, useBannerContentContext] =
  createSafeContext<Record<string, never>>('BannerContent');

const iconColors: Record<
  BannerAppearance,
  'base' | 'success' | 'warning' | 'error'
> = {
  base: 'base',
  gray: 'base',
  accent: 'base',
  red: 'error',
  green: 'success',
  yellow: 'warning',
};

const useRootStyles = (appearance: BannerAppearance, closable: boolean) => {
  return useStyleSheet(
    (t) => {
      const fills: Record<BannerAppearance, string> = {
        base: t.colors.bg.canvas,
        gray: t.colors.bg.surface,
        accent: t.colors.bg.activeSubtle,
        red: t.colors.bg.errorTransparent,
        green: t.colors.bg.successTransparent,
        yellow: t.colors.bg.warningTransparent,
      };
      const isBase = appearance === 'base';

      return {
        card: {
          flexDirection: 'row',
          width: t.sizes.full,
          alignItems: 'flex-start',
          gap: t.spacings.s8,
          borderRadius: t.borderRadius.md,
          padding: t.spacings.s16,
          backgroundColor: fills[appearance],
          borderWidth: isBase ? t.borderWidth.s1 : 0,
          borderColor: t.colors.border.mutedSubtle,
        },
        bar: {
          flexDirection: 'row',
          width: t.sizes.full,
          alignItems: 'center',
          gap: t.spacings.s8,
          // The close button floats over the end edge: 56 = 16 inset + 32 button + 8 gap. Padding both sides keeps the content clear of it and still centered.
          paddingHorizontal: closable ? t.spacings.s56 : t.spacings.s16,
          paddingVertical: t.spacings.s12,
          backgroundColor: fills[appearance],
          borderBottomWidth: isBase ? t.borderWidth.s1 : 0,
          borderColor: t.colors.border.mutedSubtle,
        },
        barClose: {
          position: 'absolute',
          top: 0,
          bottom: 0,
          end: t.spacings.s16,
          justifyContent: 'center',
        },
      };
    },
    [appearance, closable],
  );
};

const usePartStyles = (layout: BannerLayout) => {
  return useStyleSheet(
    (t) => ({
      cardContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: t.spacings.s8,
      },
      barContent: {
        flex: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: t.spacings.s8,
      },
      cardIcon: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
      },
      // Gives the icon row the title's line height, so the icon centers on the first line.
      iconSpacer: {
        ...t.typographies.body1SemiBold,
        width: 0,
        overflow: 'hidden',
      },
      cardText: {
        marginEnd: t.spacings.s8,
        flex: 1,
        flexDirection: 'column',
        gap: t.spacings.s4,
      },
      title: StyleSheet.flatten([
        layout === 'bar'
          ? t.typographies.body2SemiBold
          : t.typographies.body1SemiBold,
        { color: t.colors.text.base },
        layout === 'bar' && { textAlign: 'center' as const },
      ]),
      description: StyleSheet.flatten([
        t.typographies.body2,
        { color: t.colors.text.base },
        layout === 'bar' && { textAlign: 'center' as const },
      ]),
      actions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: t.spacings.s4,
        marginTop: layout === 'card' ? t.spacings.s4 : 0,
      },
      trailing: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: t.spacings.s8,
      },
    }),
    [layout],
  );
};

/**
 * A message about the screen or the app, with an optional icon, title, actions and close button.
 *
 * The `card` layout sits in the content. The `bar` layout spans the screen,
 * with its content centered and `BannerTrailing` and the close button at the end.
 *
 * @see {@link https://lumen-storybook-rn.ledger.com/?path=/docs/rnative-banner--docs Guidelines}
 *
 * @warning The `lx` prop should only be used for layout adjustments like margins or positioning.
 * Do not use it to modify the banner's core appearance (colors, padding, etc). Use the `appearance` prop instead.
 *
 * @example
 * import {
 *   Banner,
 *   BannerContent,
 *   BannerTitle,
 *   BannerDescription,
 *   BannerActions,
 * } from '@ledgerhq/lumen-ui-rnative';
 * import { WarningFill } from '@ledgerhq/lumen-ui-rnative/symbols';
 *
 * <Banner appearance='yellow' icon={WarningFill} onClose={hide}>
 *   <BannerContent>
 *     <BannerTitle>Network congestion</BannerTitle>
 *     <BannerDescription>Transactions may take longer.</BannerDescription>
 *     <BannerActions>
 *       <Button size='sm'>Learn more</Button>
 *     </BannerActions>
 *   </BannerContent>
 * </Banner>
 *
 * <Banner layout='bar' appearance='accent' onClose={hide}>
 *   <BannerContent>
 *     <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
 *   </BannerContent>
 * </Banner>
 */
export function Banner({
  appearance = 'gray',
  layout = 'card',
  icon,
  onClose,
  closeAriaLabel,
  lx = {},
  style,
  children,
  ...props
}: BannerProps) {
  const { t } = useCommonTranslation();
  const styles = useRootStyles(appearance, !!onClose);
  // The bar mirrors BannerTrailing's width at the start, so the content stays centered on the full width.
  const [trailingWidth, setTrailingWidth] = useState(0);

  const closeButton = onClose ? (
    <IconButton
      testID='banner-close-button'
      appearance='transparent'
      size='xs'
      icon={Close}
      onPress={() => onClose()}
      accessibilityLabel={
        closeAriaLabel || t('components.banner.closeAriaLabel')
      }
    />
  ) : null;

  const isBar = layout === 'bar';

  return (
    <BannerProvider value={{ layout, appearance, icon, setTrailingWidth }}>
      <Box
        lx={lx}
        style={StyleSheet.flatten([isBar ? styles.bar : styles.card, style])}
        {...props}
      >
        {isBar && trailingWidth > 0 && (
          <View style={{ width: trailingWidth }} />
        )}
        {children}
        {closeButton &&
          (isBar ? (
            <View style={styles.barClose}>{closeButton}</View>
          ) : (
            closeButton
          ))}
      </Box>
    </BannerProvider>
  );
}

/**
 * Holds the icon, title, description and actions. On the bar, it is the centered part.
 */
export function BannerContent({
  style,
  children,
  ...props
}: BannerContentProps) {
  const {
    layout,
    appearance,
    icon: Icon,
  } = useBannerContext({
    consumerName: 'BannerContent',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);
  const iconElement = Icon && <Icon lx={{ color: iconColors[appearance] }} />;

  return (
    <BannerContentProvider value={{}}>
      {layout === 'card' ? (
        <View
          style={StyleSheet.flatten([styles.cardContent, style])}
          {...props}
        >
          {iconElement && (
            <View style={styles.cardIcon}>
              <Text style={styles.iconSpacer} />
              {iconElement}
            </View>
          )}
          <View style={styles.cardText}>{children}</View>
        </View>
      ) : (
        <View style={StyleSheet.flatten([styles.barContent, style])} {...props}>
          {iconElement}
          {children}
        </View>
      )}
    </BannerContentProvider>
  );
}

/**
 * The banner's title, announced as a header.
 */
export function BannerTitle({ style, ...props }: BannerTitleProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerTitle',
    contextRequired: true,
  });
  useBannerContentContext({
    consumerName: 'BannerTitle',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);

  return (
    <Text
      accessibilityRole='header'
      numberOfLines={layout === 'card' ? 2 : undefined}
      style={StyleSheet.flatten([styles.title, style])}
      {...props}
    />
  );
}

/**
 * The banner's message.
 */
export function BannerDescription({
  children,
  ...props
}: BannerDescriptionProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerDescription',
    contextRequired: true,
  });
  useBannerContentContext({
    consumerName: 'BannerDescription',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);

  return (
    <View {...props}>
      {isTextChildren(children) ? (
        <Text style={styles.description}>{children}</Text>
      ) : (
        children
      )}
    </View>
  );
}

/**
 * Holds up to two buttons, primary first.
 */
export function BannerActions({ style, ...props }: BannerActionsProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerActions',
    contextRequired: true,
  });
  useBannerContentContext({
    consumerName: 'BannerActions',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);

  return (
    <View style={StyleSheet.flatten([styles.actions, style])} {...props} />
  );
}

/**
 * Content placed at the end of the banner, before the close button, such as a link or the carousel controls.
 * A sibling of `BannerContent`.
 */
export function BannerTrailing({
  style,
  onLayout,
  ...props
}: BannerTrailingProps) {
  const { layout, setTrailingWidth } = useBannerContext({
    consumerName: 'BannerTrailing',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);

  useEffect(() => () => setTrailingWidth(0), [setTrailingWidth]);

  return (
    <View
      style={StyleSheet.flatten([styles.trailing, style])}
      onLayout={(event) => {
        if (layout === 'bar') setTrailingWidth(event.nativeEvent.layout.width);
        onLayout?.(event);
      }}
      {...props}
    />
  );
}
