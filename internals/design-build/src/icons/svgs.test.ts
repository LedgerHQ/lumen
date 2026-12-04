import { describe, expect, it } from 'vitest';
import {
  symbolModulesTarget,
  symbolSvgsTarget,
  toExportName,
  toKebabCase,
  withCurrentColor,
} from './svgs.js';

describe('toKebabCase', () => {
  it.each([
    ['arrow-up', 'arrow-up'],
    ['auto-Lock', 'auto-lock'],
    ['ai bubble', 'ai-bubble'],
    [' nested', 'nested'],
    ['chart-5-fill', 'chart-5-fill'],
  ])('%s → %s', (name, expected) => {
    expect(toKebabCase(name)).toBe(expected);
  });
});

describe('withCurrentColor', () => {
  it('turns black fills and strokes into currentColor', () => {
    expect(
      withCurrentColor(
        '<svg fill="none"><path stroke="black" fill="#000"/><path fill="#000000"/></svg>',
      ),
    ).toBe(
      '<svg fill="none"><path stroke="currentColor" fill="currentColor"/><path fill="currentColor"/></svg>',
    );
  });

  it('keeps other colors and leaves masks and clip paths alone', () => {
    const svg =
      '<svg><mask id="m"><rect fill="black"/></mask><clipPath id="c"><rect fill="#000"/></clipPath><path fill="white" stroke="black"/></svg>';
    expect(withCurrentColor(svg)).toBe(
      '<svg><mask id="m"><rect fill="black"/></mask><clipPath id="c"><rect fill="#000"/></clipPath><path fill="white" stroke="currentColor"/></svg>',
    );
  });
});

describe('symbolSvgsTarget', () => {
  it('emits one kebab-case SVG per icon, unformatted', async () => {
    const target = symbolSvgsTarget('libs/symbols/icons');
    const files = await target.emit({
      icons: [
        {
          name: 'ai bubble',
          svg: '<svg viewBox="0 0 16 16"><path fill="black"/></svg>',
        },
      ],
      warnings: [],
    });

    expect(target.format).toBe(false);
    expect(files).toEqual([
      {
        path: 'ai-bubble.svg',
        contents: '<svg viewBox="0 0 16 16"><path fill="currentColor"/></svg>',
      },
    ]);
  });
});

describe('symbolModulesTarget', () => {
  it('emits one module per icon exporting the recolored SVG string', async () => {
    const files = await symbolModulesTarget('libs/symbols/src/icons').emit({
      icons: [
        {
          name: 'arrow-up',
          svg: '<svg viewBox="0 0 16 16"><path stroke="black" d="M8 2v12"/></svg>\n',
        },
      ],
      warnings: [],
    });

    expect(files).toEqual([
      {
        path: 'arrow-up.ts',
        contents:
          'export const arrowUpIcon = "<svg viewBox=\\"0 0 16 16\\"><path stroke=\\"currentColor\\" d=\\"M8 2v12\\"/></svg>" as string;\n',
      },
    ]);
  });
});

describe('toExportName', () => {
  it.each([
    ['arrow-left', 'arrowLeftIcon'],
    ['delete', 'deleteIcon'],
    ['chart-5-fill', 'chart5FillIcon'],
    ['ai bubble', 'aiBubbleIcon'],
  ])('%s → %s', (name, expected) => {
    expect(toExportName(name)).toBe(expected);
  });
});
