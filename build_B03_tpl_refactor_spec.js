const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF';
const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCoverBlock(docId, title, subtitle) {
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      margins: { top: 400, bottom: 400, left: 300, right: 300 },
      children: [
        new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
      ]
    })] })]
  });
}

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
      margins: { top: 100, bottom: 100, left: 200, right: 200 }, children
    })] })]
  });
}

function createTable(headers, rows, colWidths) {
  const cw = colWidths || headers.map(() => Math.floor(PAGE_WIDTH / headers.length));
  const headerRow = new TableRow({ children: headers.map((h, i) => new TableCell({
    shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: cw[i], type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) });
  const dataRows = rows.map((row, idx) => new TableRow({ children: row.map((cell, i) => new TableCell({
    shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
    borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: cw[i], type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: String(cell), font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: cw, rows: [headerRow, ...dataRows] });
}

function h2(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function instruction(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 20, color: SLATE_600, italics: true })], spacing: { after: 100 } }); }
function placeholder(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: TEAL, bold: true })], spacing: { after: 80 } }); }
function spacer() { return new Paragraph({ spacing: { after: 200 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'Refactor Spec Template',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B03-TPL-REFAC', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B03-TPL-REFAC | Module 03: Spec Templates', 'Refactor Spec Template', 'Structured template for planning and executing code refactoring with minimal risk'),
      spacer(),
      createCallout('This is a reusable template. Fill in all [PLACEHOLDER] sections. Remove grey italic instructions before finalizing.', 'Usage Instructions'),
      spacer(),

      h2('1. Document Metadata'),
      instruction('Complete this table. Link to technical debt tickets or architecture decision records.'),
      createTable(['Field', 'Value'], [
        ['Spec Title', '[PLACEHOLDER: Refactor description]'],
        ['Spec ID', '[PLACEHOLDER: e.g., REFAC-001]'],
        ['Author', '[PLACEHOLDER: Name and role]'],
        ['Date Created', '[PLACEHOLDER: YYYY-MM-DD]'],
        ['Status', '[PLACEHOLDER: Draft / In Review / Approved]'],
        ['Technical Debt Ticket', '[PLACEHOLDER: Link to tech debt item]'],
        ['Risk Level', '[PLACEHOLDER: Low / Medium / High / Critical]']
      ], [4680, 4680]),
      spacer(),

      h2('2. Current State'),
      instruction('Describe the current state of the code or architecture being refactored. Include metrics if available (complexity, test coverage, coupling).'),
      placeholder('[PLACEHOLDER: Describe the current state - what exists today and why it needs refactoring]'),
      spacer(),
      h3('2.1 Current Architecture'),
      instruction('Document the current structure: components, dependencies, data flows.'),
      createTable(['Component', 'Responsibility', 'Issues', 'Complexity'], [
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: Current problems]', '[Low/Med/High]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: Current problems]', '[Low/Med/High]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: Current problems]', '[Low/Med/High]']
      ], [2200, 2800, 2800, 1560]),
      spacer(),
      h3('2.2 Current Metrics'),
      createTable(['Metric', 'Current Value', 'Target Value'], [
        ['Cyclomatic Complexity', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['Test Coverage', '[PLACEHOLDER: e.g., 45%]', '[PLACEHOLDER: e.g., 85%]'],
        ['Build Time', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['Coupling Score', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [3120, 3120, 3120]),
      spacer(),

      h2('3. Target State'),
      instruction('Describe the desired end state after refactoring. Be specific about architecture, patterns, and expected improvements.'),
      placeholder('[PLACEHOLDER: Describe the target state - what the code/architecture should look like after refactoring]'),
      spacer(),
      h3('3.1 Target Architecture'),
      createTable(['Component', 'Responsibility', 'Pattern Used', 'Dependencies'], [
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2200, 2800, 2200, 2160]),
      spacer(),

      h2('4. Migration Strategy'),
      instruction('Define the step-by-step plan to move from current state to target state. Use the strangler fig pattern for large refactors.'),
      placeholder('[PLACEHOLDER: Overall migration strategy and approach]'),
      spacer(),
      h3('4.1 Migration Phases'),
      createTable(['Phase', 'Description', 'Duration', 'Dependencies', 'Rollback Point'], [
        ['1', '[PLACEHOLDER: First phase]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[Yes/No]'],
        ['2', '[PLACEHOLDER: Second phase]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[Yes/No]'],
        ['3', '[PLACEHOLDER: Third phase]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[Yes/No]']
      ], [800, 3400, 1400, 1800, 1960]),
      spacer(),
      h3('4.2 Feature Flags'),
      instruction('List any feature flags needed to enable incremental rollout.'),
      createTable(['Flag Name', 'Purpose', 'Default', 'Removal Date'], [
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[on/off]', '[PLACEHOLDER: YYYY-MM-DD]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[on/off]', '[PLACEHOLDER: YYYY-MM-DD]']
      ], [2340, 3400, 1200, 2420]),
      spacer(),

      h2('5. Risk Assessment'),
      instruction('Identify risks and mitigation strategies for each phase of the refactor.'),
      createTable(['Risk', 'Probability', 'Impact', 'Mitigation', 'Owner'], [
        ['[PLACEHOLDER: Risk description]', '[Low/Med/High]', '[Low/Med/High]', '[PLACEHOLDER: Mitigation strategy]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER: Risk description]', '[Low/Med/High]', '[Low/Med/High]', '[PLACEHOLDER: Mitigation strategy]', '[PLACEHOLDER]'],
        ['Data loss during migration', 'Low', 'Critical', 'Backup before each phase; validate row counts', '[PLACEHOLDER]']
      ], [2200, 1200, 1200, 2800, 1960]),
      spacer(),

      h2('6. Test Coverage'),
      instruction('Define the test strategy to ensure the refactor does not introduce regressions.'),
      h3('6.1 Pre-Refactor Tests'),
      body('Document existing test coverage. Add characterization tests for untested behavior before starting the refactor.'),
      createTable(['Test Suite', 'Coverage', 'Status', 'Notes'], [
        ['[PLACEHOLDER: Test suite name]', '[PLACEHOLDER: %]', '[Existing/New/Needed]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER: Test suite name]', '[PLACEHOLDER: %]', '[Existing/New/Needed]', '[PLACEHOLDER]']
      ], [2500, 1500, 2200, 3160]),
      spacer(),
      h3('6.2 Post-Refactor Validation'),
      createTable(['Validation', 'Method', 'Success Criteria'], [
        ['Functional equivalence', '[PLACEHOLDER: How to verify]', '[PLACEHOLDER: Pass criteria]'],
        ['Performance parity', '[PLACEHOLDER: Benchmark approach]', '[PLACEHOLDER: Target metrics]'],
        ['Integration health', '[PLACEHOLDER: Integration test plan]', '[PLACEHOLDER: Pass criteria]']
      ], [2500, 3430, 3430]),
      spacer(),

      h2('7. Related Documents'),
      createTable(['Document', 'Relationship', 'Link'], [
        ['[PLACEHOLDER: Architecture decision record]', '[Depends on]', '[PLACEHOLDER]'],
        ['B15-spec-anatomy', 'Reference', 'Spec Anatomy Guide in Portal'],
        ['B03-tpl-feature-spec', 'Sibling Template', 'Feature Spec Template in Portal']
      ], [3120, 3120, 3120]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/templates/B03-tpl-refactor-spec.docx', buffer);
  console.log('Generated: content/templates/B03-tpl-refactor-spec.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
