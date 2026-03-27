const docx = require('docx');
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType, Header, Footer, TabStopPosition, TabStopType, PageNumber } = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B'; const WHITE = 'FFFFFF';
const PAGE_WIDTH = 9360; const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({ shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
      margins: { top: 100, bottom: 100, left: 200, right: 200 }, children })] })] });
}
function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const headerRow = new TableRow({ children: headers.map(h => new TableCell({ shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 }, borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } }, margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })] })) });
  const dataRows = rows.map((row, idx) => new TableRow({ children: row.map(cell => new TableCell({ shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 }, borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } }, margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })] })] })) }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: headers.map(() => colWidth), rows: [headerRow, ...dataRows] });
}
function createCoverBlock(docId, title, subtitle) {
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({ shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      margins: { top: 400, bottom: 400, left: 300, right: 300 },
      children: [
        new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
      ] })] })] });
}
function h2(t) { return new Paragraph({ children: [new TextRun({ text: t, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(t) { return new Paragraph({ children: [new TextRun({ text: t, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(t) { return new Paragraph({ children: [new TextRun({ text: t, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function bodyBold(l, t) { return new Paragraph({ children: [new TextRun({ text: l, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text: t, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'CI/CD Pipeline Setup Guide',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B09-TOOL-CICD', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 09', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B09-TOOL-CICD | Module 09: Tooling & Infrastructure', 'CI/CD Pipeline Setup Guide', 'Configuring continuous integration and deployment pipelines with SDD quality gates and automated enforcement'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('This guide covers the setup and configuration of CI/CD pipelines for teams using Specification-Driven Development. SDD pipelines include additional quality gates beyond traditional CI: spec validation, constitution compliance checks, AI-generated code auditing, and 4-Lens review enforcement. This document provides pipeline templates for GitHub Actions and general guidance applicable to any CI platform.'),

      h2('2. SDD Pipeline Architecture'),
      body('An SDD CI/CD pipeline has five stages, each with specific gates:'),
      createTable(['Stage', 'Purpose', 'Gates', 'Blocks Merge?'], [
        ['1. Lint & Format', 'Code style consistency', 'ESLint, Prettier, SpecKit lint', 'Yes'],
        ['2. Spec Validation', 'Spec completeness and DoR', 'speckit validate --changed', 'Yes'],
        ['3. Build & Test', 'Compile and run tests', 'Build, unit tests, integration tests', 'Yes'],
        ['4. Security Scan', 'Vulnerability detection', 'SAST, dependency audit, secrets', 'Yes (critical/high)'],
        ['5. Quality Gates', 'Coverage and standards', 'Coverage >= 80%, no TODO markers', 'Yes']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Every gate in the SDD pipeline is a hard gate by default. PRs that fail any gate cannot merge. Deviations require a formal deviation request (B02-deviation-workflow).', 'Pipeline Philosophy'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Stage 1: Lint & Format'),
      createTable(['Tool', 'What It Checks', 'Configuration'], [
        ['ESLint', 'JS/TS code quality rules', '.eslintrc.json (extend org config)'],
        ['Prettier', 'Code formatting', '.prettierrc (extend org config)'],
        ['SpecKit lint', 'Spec file structure', '.speckit/config.json'],
        ['Stylelint', 'CSS/SCSS consistency', '.stylelintrc']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Stage 2: Spec Validation'),
      body('This stage is unique to SDD pipelines. It validates that spec files modified in the PR meet DoR requirements:'),
      createTable(['Check', 'Command', 'Validates'], [
        ['Spec completeness', 'speckit validate --changed', 'Required sections present'],
        ['Constitution reference', 'speckit validate --check constitution', 'Valid L1/L2/L3 refs'],
        ['Criteria format', 'speckit validate --check criteria', 'Structured and testable'],
        ['Estimation present', 'speckit validate --check estimation', 'Spec points assigned']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Stage 3: Build & Test'),
      createTable(['Step', 'Command', 'Gate Criteria'], [
        ['Build', 'npm run build', 'Zero compilation errors'],
        ['Unit tests', 'npm run test:unit', 'All pass; no skipped'],
        ['Integration tests', 'npm run test:integration', 'All pass; mocks used'],
        ['Contract tests', 'npm run test:contract', 'Match OpenAPI spec'],
        ['Coverage', 'npm run test:coverage', '>= 80% overall; no file < 60%']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Stage 4: Security Scan'),
      createTable(['Scanner', 'Detects', 'Gate Criteria'], [
        ['npm audit', 'Dependency vulnerabilities', 'Zero critical/high'],
        ['SAST (Semgrep)', 'Code security issues', 'Zero high-severity'],
        ['Secret scanning', 'Hardcoded secrets', 'Zero secrets'],
        ['License check', 'Incompatible licenses', 'No copyleft in prod deps']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Stage 5: Quality Gates'),
      createTable(['Gate', 'Threshold', 'Rationale'], [
        ['Test coverage', '>= 80%', 'Adequate protection for AI code'],
        ['No TODO/FIXME', 'Zero in diff', 'AI leaves markers; must resolve'],
        ['No console.log', 'Zero in diff', 'Debug statements must not ship'],
        ['Max file size', '<= 500 lines', 'Prevents AI monolithic files'],
        ['Spec traceability', 'PR references spec', 'Audit trail requirement'],
        ['Review approval', '>= 1 approved (4-Lens)', 'Human validation required']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Pipeline Configuration'),
      h3('8.1 GitHub Actions Structure'),
      createTable(['Job', 'Runs On', 'Timeout', 'Depends On'], [
        ['lint-format', 'ubuntu-latest', '5 min', 'None'],
        ['spec-validation', 'ubuntu-latest', '3 min', 'lint-format'],
        ['build-test', 'ubuntu-latest', '15 min', 'spec-validation'],
        ['security-scan', 'ubuntu-latest', '10 min', 'build-test'],
        ['quality-gates', 'ubuntu-latest', '5 min', 'security-scan']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('8.2 Environment Configuration'),
      createTable(['Environment', 'Branch', 'Deploy'], [
        ['Development', 'feature/* branches', 'No (PR validation only)'],
        ['Staging', 'develop branch', 'Auto-deploy on merge'],
        ['Production', 'main branch', 'Manual trigger after approval']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('9. Troubleshooting'),
      createTable(['Failure', 'Common Cause', 'Fix'], [
        ['Spec validation fails', 'Missing sections', 'Run speckit validate locally'],
        ['Build fails', 'AI hallucinated imports', 'Remove non-existent packages'],
        ['Tests fail', 'Trivial AI assertions', 'Replace meaningless assertions'],
        ['Secrets detected', 'AI generated placeholders', 'Use env variables instead'],
        ['Coverage low', 'Insufficient AI tests', 'Add tests for error paths'],
        ['TODO markers', 'AI placeholder comments', 'Search and replace all markers']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('10. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['CI Enforcement Gates', 'B05-ci-enforcement-gates', 'Gate specifications and thresholds'],
        ['DevOps Standards', 'B01-devops-standards', 'Org-level CI/CD standards'],
        ['SpecKit Setup', 'B09-tooling-speckit-setup', 'SpecKit CLI for spec validation']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('The CI/CD pipeline is the automated enforcer of your quality standards. Every gate exists because human review alone cannot catch AI-generated defects at scale. Trust the pipeline; fix failures instead of bypassing gates.', 'Pipeline Principle'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/tooling/B09-tooling-cicd-setup.docx', buffer);
  console.log('Generated: content/tooling/B09-tooling-cicd-setup.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
