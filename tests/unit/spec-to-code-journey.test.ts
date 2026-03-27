import { describe, expect, it } from 'vitest';
import fs from 'fs';
import path from 'path';

describe('B15-spec-to-code-journey.html', () => {
  it('defines exactly 8 stages in the stepper script', () => {
    const fp = path.join(process.cwd(), 'content/slides/B15-spec-to-code-journey.html');
    const html = fs.readFileSync(fp, 'utf-8');
    const nums = [...html.matchAll(/\bnum:\s*(\d+)/g)].map((m) => Number(m[1]));
    const stageNums = nums.filter((n) => n >= 1 && n <= 8);
    expect(new Set(stageNums).size).toBe(8);
    expect(stageNums.sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
    expect(html).toContain('1 of 8');
    expect(html).toContain('stages.length');
  });
});
