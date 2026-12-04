import { describe, expect, it } from 'vitest';
import {
  symbolModulesTarget,
  toExportName,
  toKebabCase,
  withCurrentColor,
  withIconClass,
} from './modules.js';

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

describe('symbolModulesTarget', () => {
  it('names the module and its export after the kebab-case icon name', async () => {
    const files = await symbolModulesTarget('libs/symbols/src/icons').emit({
      icons: [{ name: 'ai bubble', svg: '<svg/>' }],
      warnings: [],
    });

    expect(files.map(({ path }) => path)).toEqual(['ai-bubble.ts']);
    expect(files[0].contents).toMatch(/^export const aiBubbleIcon = /);
  });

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
          'export const arrowUpIcon = "<svg class=\\"lumen-icon lumen-icon-arrow-up\\" viewBox=\\"0 0 16 16\\"><path stroke=\\"currentColor\\" d=\\"M8 2v12\\"/></svg>" as string;\n',
      },
    ]);
  });
});

describe('withIconClass', () => {
  it('adds the shared and per-icon classes to the root svg only', () => {
    expect(
      withIconClass('<svg viewBox="0 0 16 16"><svg/></svg>', 'ai bubble'),
    ).toBe(
      '<svg class="lumen-icon lumen-icon-ai-bubble" viewBox="0 0 16 16"><svg/></svg>',
    );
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
