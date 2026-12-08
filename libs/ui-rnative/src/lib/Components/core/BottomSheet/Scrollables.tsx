import {
  BottomSheetView as GorhomBottomSheetView,
  BottomSheetFlatList as GorhomBottomSheetFlatList,
  BottomSheetSectionList as GorhomBottomSheetSectionList,
  BottomSheetScrollView as GorhomBottomSheetScrollView,
  BottomSheetVirtualizedList as GorhomBottomSheetVirtualizedList,
} from '@gorhom/bottom-sheet';
import { createContext, useContext } from 'react';
import type { DefaultSectionT } from 'react-native';
import { useResolveViewStyle, useStyleSheet } from '../../../../styles';
import { useBottomSheetContext } from './BottomSheet';
import type {
  BottomSheetViewProps,
  BottomSheetFlatListProps,
  BottomSheetSectionListProps,
  BottomSheetScrollViewProps,
  BottomSheetVirtualizedListProps,
} from './types';

const BottomSheetScrollableViewContext = createContext(false);
export const useIsInsideScrollableView = () =>
  useContext(BottomSheetScrollableViewContext);

const useHasFooter = () => {
  const ctx = useBottomSheetContext({
    consumerName: 'BottomSheetScrollable',
    contextRequired: false,
  });
  return ctx?.hasFooter ?? false;
};

const useScrollableStyles = () => {
  const hasFooter = useHasFooter();
  return useStyleSheet(
    (t) => ({
      container: {
        flex: 1,
        paddingHorizontal: t.spacings.s16,
        paddingBottom: hasFooter ? 0 : t.spacings.s16,
      },
    }),
    [hasFooter],
  );
};

export const BottomSheetView = ({
  children,
  style,
  lx = {},
  ...props
}: BottomSheetViewProps) => {
  const styles = useScrollableStyles();
  const lxStyle = useResolveViewStyle(lx);

  return (
    <GorhomBottomSheetView
      style={[styles.container, style, lxStyle]}
      {...props}
    >
      <BottomSheetScrollableViewContext.Provider value={true}>
        {children}
      </BottomSheetScrollableViewContext.Provider>
    </GorhomBottomSheetView>
  );
};

export const BottomSheetFlatList = <T,>({
  children,
  style,
  lx = {},
  ref,
  ...props
}: BottomSheetFlatListProps<T>) => {
  const styles = useScrollableStyles();
  const lxStyle = useResolveViewStyle(lx);

  return (
    <GorhomBottomSheetFlatList<T>
      ref={ref}
      style={[styles.container, style, lxStyle]}
      {...props}
    >
      {children}
    </GorhomBottomSheetFlatList>
  );
};

export const BottomSheetSectionList = <ItemT, SectionT = DefaultSectionT>({
  children,
  style,
  lx = {},
  ref,
  ...props
}: BottomSheetSectionListProps<ItemT, SectionT>) => {
  const styles = useScrollableStyles();
  const lxStyle = useResolveViewStyle(lx);

  return (
    <GorhomBottomSheetSectionList<ItemT, SectionT>
      ref={ref}
      style={[styles.container, style, lxStyle]}
      {...props}
    >
      {children}
    </GorhomBottomSheetSectionList>
  );
};

export const BottomSheetScrollView = ({
  children,
  style,
  lx = {},
  ref,
  ...props
}: BottomSheetScrollViewProps) => {
  const styles = useScrollableStyles();
  const lxStyle = useResolveViewStyle(lx);

  return (
    <GorhomBottomSheetScrollView
      ref={ref}
      style={[styles.container, style, lxStyle]}
      {...props}
    >
      {children}
    </GorhomBottomSheetScrollView>
  );
};

export const BottomSheetVirtualizedList = <T,>({
  children,
  style,
  lx = {},
  ref,
  ...props
}: BottomSheetVirtualizedListProps<T>) => {
  const styles = useScrollableStyles();
  const lxStyle = useResolveViewStyle(lx);

  return (
    <GorhomBottomSheetVirtualizedList<T>
      ref={ref}
      style={[styles.container, style, lxStyle]}
      {...props}
    >
      {children}
    </GorhomBottomSheetVirtualizedList>
  );
};
