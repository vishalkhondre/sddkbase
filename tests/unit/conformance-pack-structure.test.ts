import fs from 'fs';
import path from 'path';

const PACK = path.join(process.cwd(), 'specs/002-system-design-conformance');

function readPack(file: string): string {
  return fs.readFileSync(path.join(PACK, file), 'utf-8');
}

describe('conformance pack structure (002-system-design-conformance)', () => {
  it('SC-001 / FR-011: waiver log documents dual approver columns', () => {
    const w = readPack('waiver-log.md');
    expect(w).toMatch(/approver_engineering/i);
    expect(w).toMatch(/approver_security_platform/i);
  });

  it('SC-003: ops checklist exists with checklist rows', () => {
    const o = readPack('ops-checklist.md');
    expect(o).toMatch(/SC-003/);
    const items = o.split('\n').filter((l) => /^- \[[ xX]\] /.test(l.trim()));
    expect(items.length).toBeGreaterThanOrEqual(6);
  });

  it('SC-004: architecture overview has module map and anchor sections', () => {
    const a = readPack('architecture-overview.md');
    expect(a).toMatch(/module map/i);
    expect(a).toMatch(/content loading/i);
    expect(a).toMatch(/search/i);
    expect(a).toMatch(/build and deployment|nginx/i);
  });

  it('SC-004: walkthrough record has required fields template', () => {
    const w = readPack('walkthrough-record.md');
    expect(w).toMatch(/walkthrough_complete/i);
    expect(w).toMatch(/duration_minutes/i);
  });

  it('SC-004: when walkthrough_complete is yes, duration is within 30 minutes', () => {
    const w = readPack('walkthrough-record.md');
    const complete = /walkthrough_complete\s*\|\s*`?yes`?/i.test(w);
    if (!complete) {
      expect(w).toMatch(/walkthrough_complete/i);
      return;
    }
    const m = w.match(/duration_minutes\s*\|\s*(\d+)/i);
    expect(m, 'duration_minutes required when walkthrough is complete').toBeTruthy();
    const mins = m ? parseInt(m[1], 10) : 999;
    expect(mins).toBeLessThanOrEqual(30);
  });

  it('SC-001: traceability matrix includes SC-001 row for must-fix closure tracking', () => {
    const t = readPack('traceability-matrix.md');
    expect(t).toMatch(/\bSC-001\b/);
  });

  it('FR-001: baseline documents git and external pins', () => {
    const b = readPack('baseline.md');
    expect(b).toMatch(/git_commit|Git repository baseline/i);
    expect(b).toMatch(/external/i);
    expect(b).toMatch(/recorded_at|Recorded at/i);
  });

  it('FR-012 / FR-013: accessibility bar lists themes', () => {
    const a = readPack('accessibility-bar.md');
    expect(a).toMatch(/accessibility_bar|wcag/i);
    expect(a).toMatch(/themes_evaluated|theme/i);
  });

  it('contracts: conformance-pack lists required documents', () => {
    const c = fs.readFileSync(
      path.join(PACK, 'contracts', 'conformance-pack.md'),
      'utf-8'
    );
    expect(c).toMatch(/ops-checklist\.md/);
    expect(c).toMatch(/walkthrough-record\.md/);
  });
});

describe('SC-003 release gate (optional)', () => {
  it('when RELEASE_GATE=1, ops checklist has no open [ ] items', () => {
    if (process.env.RELEASE_GATE !== '1') return;
    const o = readPack('ops-checklist.md');
    const open = o.split('\n').filter((l) => l.trim().startsWith('- [ ]'));
    expect(open, `Open checklist rows: ${open.join('; ')}`).toHaveLength(0);
  });
});
