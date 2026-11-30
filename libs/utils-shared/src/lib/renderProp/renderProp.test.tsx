import { isValidElement } from 'react';
import { describe, it, expect } from 'vitest';
import { asChildToRender } from './renderProp';

describe('asChildToRender', () => {
  it('should return render and children untouched without asChild', () => {
    const render = <span id='x' />;
    expect(asChildToRender({ render, children: 'Label' })).toEqual({
      render,
      children: 'Label',
    });
  });

  it('should move the child into render and lift its children', () => {
    const child = (
      <span id='x' className='link'>
        Label
      </span>
    );
    const result = asChildToRender({ asChild: true, children: child });

    expect(result.children).toBe('Label');
    expect(isValidElement(result.render)).toBe(true);
    expect(result.render).toBe(child);
  });

  it('should prefer an explicit render over asChild', () => {
    const render = <span id='explicit' />;
    const result = asChildToRender({
      asChild: true,
      render,
      children: <span id='child'>Child</span>,
    });

    expect(result.render).toBe(render);
  });

  it('should leave non-element children untouched with asChild', () => {
    expect(asChildToRender({ asChild: true, children: 'text' })).toEqual({
      render: undefined,
      children: 'text',
    });
  });
});
