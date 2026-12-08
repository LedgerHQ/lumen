import { cn } from '@ledgerhq/lumen-design-core/cn';

import { LegendItem } from './LegendItem';
import type { LegendProps } from './types';

export function Legend({
  ref,
  series,
  ariaLabel,
  className,
  ...props
}: LegendProps) {
  if (series.length === 0) {
    return null;
  }

  return (
    <ul
      ref={ref}
      aria-label={ariaLabel}
      className={cn(
        'm-0 flex list-none flex-wrap gap-x-16 gap-y-6 p-0',
        className,
      )}
      {...props}
    >
      {series.map((item) => (
        <LegendItem key={item.id} item={item} />
      ))}
    </ul>
  );
}
