import type { Decorator } from '@storybook/react-vite';
import type { MouseEvent } from 'react';

const preventLinkNavigation = (event: MouseEvent): void => {
  if (event.target instanceof Element && event.target.closest('a[href]')) {
    event.preventDefault();
  }
};

/**
 * Stops story links from navigating the Storybook frame.
 */
export const withoutLinkNavigation: Decorator = (Story) => (
  <div className='contents' onClickCapture={preventLinkNavigation}>
    <Story />
  </div>
);
