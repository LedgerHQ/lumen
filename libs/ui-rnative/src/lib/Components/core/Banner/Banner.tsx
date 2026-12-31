import {
  createSafeContext,
  isTextChildren,
} from '@ledgerhq/lumen-utils-shared';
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

const iconColors: Record<
  BannerAppearance,
  'base' | 'success' | 'warning' | 'error'
> = {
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
        gray: t.colors.bg.surface,
        accent: t.colors.bg.activeSubtle,
        red: t.colors.bg.errorTransparent,
        green: t.colors.bg.successTransparent,
        yellow: t.colors.bg.warningTransparent,
      };

      return {
        inline: {
          flexDirection: 'row',
          width: t.sizes.full,
          alignItems: 'flex-start',
          gap: t.spacings.s8,
          borderRadius: t.borderRadius.md,
          paddingHorizontal: t.spacings.s12,
          paddingVertical: t.spacings.s10,
          backgroundColor: fills[appearance],
        },
        global: {
          flexDirection: 'row',
          width: t.sizes.full,
          alignItems: 'center',
          gap: t.spacings.s8,
          // 56 = 16 inset + 32 close button + 8 gap.
          paddingHorizontal: closable ? t.spacings.s56 : t.spacings.s16,
          paddingVertical: t.spacings.s12,
          backgroundColor: fills[appearance],
        },
        globalClose: {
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

const usePartStyles = (layout: BannerLayout, hasIcon = false) => {
  return useStyleSheet(
    (t) => ({
      inlineContent: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: t.spacings.s8,
      },
      globalContent: {
        flexGrow: 1,
        flexShrink: 1,
        flexBasis: 'auto',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: t.spacings.s8,
      },
      globalText: {
        flexShrink: 1,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'center',
        gap: t.spacings.s8,
      },
      globalDescription: { flexShrink: 1 },
      inlineIcon: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: t.spacings.s4,
      },
      iconSpacer: {
        ...t.typographies.body1SemiBold,
        width: 0,
        overflow: 'hidden',
      },
      inlineText: {
        marginEnd: t.spacings.s8,
        paddingVertical: t.spacings.s4,
        flex: 1,
        flexDirection: 'column',
        gap: t.spacings.s4,
      },
      title: StyleSheet.flatten([
        t.typographies.body1SemiBold,
        { color: t.colors.text.base },
      ]),
      description: StyleSheet.flatten([
        t.typographies.body2,
        { color: t.colors.text.base },
        layout === 'global' && !hasIcon && { textAlign: 'center' as const },
      ]),
      actions: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: t.spacings.s4,
        marginTop: layout === 'inline' ? t.spacings.s4 : 0,
      },
      trailing: {
        flexShrink: 0,
        flexDirection: 'row',
        alignItems: 'center',
        gap: t.spacings.s8,
      },
    }),
    [layout, hasIcon],
  );
};

/**
 * A message about the screen or the app, with an optional icon, title, actions and close button.
 *
 * The `inline` layout sits in the content. The `global` layout spans the screen,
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
 * <Banner layout='global' appearance='accent' onClose={hide}>
 *   <BannerContent>
 *     <BannerDescription>Ledger Live 3.0 is out.</BannerDescription>
 *   </BannerContent>
 * </Banner>
 */
export function Banner({
  appearance = 'gray',
  layout = 'inline',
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

  const isGlobal = layout === 'global';

  return (
    <BannerProvider value={{ layout, appearance, icon }}>
      <Box
        lx={lx}
        style={StyleSheet.flatten([
          isGlobal ? styles.global : styles.inline,
          style,
        ])}
        {...props}
      >
        {children}
        {closeButton &&
          (isGlobal ? (
            <View style={styles.globalClose}>{closeButton}</View>
          ) : (
            closeButton
          ))}
      </Box>
    </BannerProvider>
  );
}

/**
 * Holds the icon, title, description and actions. On the global banner, it is the centered part.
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

  return layout === 'inline' ? (
    <View style={StyleSheet.flatten([styles.inlineContent, style])} {...props}>
      {iconElement && (
        <View style={styles.inlineIcon}>
          <Text style={styles.iconSpacer} />
          {iconElement}
        </View>
      )}
      <View style={styles.inlineText}>{children}</View>
    </View>
  ) : (
    <View style={StyleSheet.flatten([styles.globalContent, style])} {...props}>
      {iconElement}
      <View style={styles.globalText}>{children}</View>
    </View>
  );
}

/**
 * The title of an inline banner, announced as a header.
 */
export function BannerTitle({
  numberOfLines = 2,
  style,
  ...props
}: BannerTitleProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerTitle',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);

  return (
    <Text
      accessibilityRole='header'
      numberOfLines={numberOfLines}
      style={StyleSheet.flatten([styles.title, style])}
      {...props}
    />
  );
}

/**
 * The banner's message.
 */
export function BannerDescription({
  numberOfLines,
  style,
  children,
  ...props
}: BannerDescriptionProps) {
  const { layout, icon } = useBannerContext({
    consumerName: 'BannerDescription',
    contextRequired: true,
  });
  const styles = usePartStyles(layout, !!icon);

  return (
    <View
      style={StyleSheet.flatten([
        layout === 'global' && styles.globalDescription,
        style,
      ])}
      {...props}
    >
      {isTextChildren(children) ? (
        <Text
          numberOfLines={numberOfLines ?? (layout === 'global' ? 2 : 5)}
          style={styles.description}
        >
          {children}
        </Text>
      ) : (
        children
      )}
    </View>
  );
}

/**
 * Holds up to two actions, buttons or links, primary first.
 */
export function BannerActions({ style, ...props }: BannerActionsProps) {
  const { layout } = useBannerContext({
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
export function BannerTrailing({ style, ...props }: BannerTrailingProps) {
  const { layout } = useBannerContext({
    consumerName: 'BannerTrailing',
    contextRequired: true,
  });
  const styles = usePartStyles(layout);

  return (
    <View style={StyleSheet.flatten([styles.trailing, style])} {...props} />
  );
}
