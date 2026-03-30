const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488';
const TEAL_LIGHT = 'CCFBF1';
const TEAL_MID = '99F6E4';
const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC';
const SLATE_100 = 'F1F5F9';
const SLATE_200 = 'E2E8F0';
const SLATE_600 = '475569';
const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF';

const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCoverBlock(docId, title, subtitle) {
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        },
        margins: { top: 400, bottom: 400, left: 300, right: 300 },
        children: [
          new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
          new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
          new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
        ]
      })
    ]})]
  });
}

function createCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  }
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: TEAL },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL },
          left: { style: BorderStyle.SINGLE, size: 20, color: TEAL },
          right: { style: BorderStyle.SINGLE, size: 4, color: TEAL }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

function createTable(headers, rows, colWidths) {
  const cw = colWidths || headers.map(() => Math.floor(PAGE_WIDTH / headers.length));
  const headerRow = new TableRow({
    children: headers.map((h, i) => new TableCell({
      shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } },
      margins: CELL_MARGINS,
      width: { size: cw[i], type: WidthType.DXA },
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })]
    }))
  });
  const dataRows = rows.map((row, idx) => new TableRow({
    children: row.map((cell, i) => new TableCell({
      shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
      borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } },
      margins: CELL_MARGINS,
      width: { size: cw[i], type: WidthType.DXA },
      children: [new Paragraph({ children: [new TextRun({ text: String(cell), font: 'Calibri', size: 20, color: SLATE_800 })] })]
    }))
  }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: cw, rows: [headerRow, ...dataRows] });
}

function h2(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function instruction(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 20, color: SLATE_600, italics: true })], spacing: { after: 100 } }); }
function placeholder(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: TEAL, bold: true })], spacing: { after: 80 } }); }
function spacer() { return new Paragraph({ spacing: { after: 200 } }); }

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Bug Fix Spec Template',
  description: 'Reusable template for specifying bug fixes in SDD projects.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: {
      page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        children: [
          new TextRun({ text: 'B03-TPL-BUG', font: 'Calibri', size: 16, color: SLATE_600 }),
          new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })
        ],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        children: [
          new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }),
          new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
          new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
        ],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
      })] })
    },
    children: [
      createCoverBlock(
        'B03-TPL-BUG | Module 03: Spec Templates',
        'Bug Fix Spec Template',
        'Structured template for documenting, diagnosing, and resolving bugs in SDD projects'
      ),
      spacer(),
      createCallout('This is a reusable template. Fill in all [PLACEHOLDER] sections. Remove grey italic instructions before finalizing.', 'Usage Instructions'),
      spacer(),

      h2('1. Document Metadata'),
      instruction('Complete this table for traceability. Link to the original bug report or ticket.'),
      createTable(['Field', 'Value'], [
        ['Spec Title', '[PLACEHOLDER: Bug title - concise description]'],
        ['Spec ID', '[PLACEHOLDER: e.g., BUG-001]'],
        ['Bug Report/Ticket', '[PLACEHOLDER: Link to JIRA/GitHub issue]'],
        ['Severity', '[PLACEHOLDER: Critical / High / Medium / Low]'],
        ['Author', '[PLACEHOLDER: Name and role]'],
        ['Date Created', '[PLACEHOLDER: YYYY-MM-DD]'],
        ['Status', '[PLACEHOLDER: Draft / In Review / Approved]'],
        ['Affected Version', '[PLACEHOLDER: Version where bug was found]'],
        ['Target Fix Version', '[PLACEHOLDER: Version for the fix]']
      ], [4680, 4680]),
      spacer(),

      h2('2. Bug Description'),
      instruction('Describe the bug clearly. What is happening vs. what should happen. Include screenshots or error messages if available.'),
      h3('2.1 Observed Behavior'),
      placeholder('[PLACEHOLDER: Describe exactly what happens when the bug occurs]'),
      h3('2.2 Expected Behavior'),
      placeholder('[PLACEHOLDER: Describe what should happen instead]'),
      h3('2.3 Impact'),
      placeholder('[PLACEHOLDER: Who is affected and how severely? Include user count or business impact if known]'),
      spacer(),

      h2('3. Reproduction Steps'),
      instruction('Provide exact steps to reproduce the bug. Include environment details, test data, and preconditions.'),
      createTable(['Step', 'Action', 'Expected Result', 'Actual Result'], [
        ['1', '[PLACEHOLDER: First step]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['2', '[PLACEHOLDER: Second step]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['3', '[PLACEHOLDER: Third step]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [800, 3400, 2580, 2580]),
      spacer(),
      h3('3.1 Environment'),
      createTable(['Detail', 'Value'], [
        ['Browser/Client', '[PLACEHOLDER: e.g., Chrome 120, iOS 17]'],
        ['OS', '[PLACEHOLDER: e.g., Windows 11, macOS Sonoma]'],
        ['Environment', '[PLACEHOLDER: Production / Staging / Dev]'],
        ['User Role', '[PLACEHOLDER: Role when bug occurs]'],
        ['Frequency', '[PLACEHOLDER: Always / Intermittent / Rare]']
      ], [4680, 4680]),
      spacer(),

      h2('4. Root Cause Analysis'),
      instruction('Document the investigation findings. What is causing the bug at a code/system level?'),
      placeholder('[PLACEHOLDER: Root cause analysis - explain the technical reason for the bug]'),
      spacer(),
      h3('4.1 Affected Components'),
      createTable(['Component', 'File/Module', 'Impact'], [
        ['[PLACEHOLDER: Component name]', '[PLACEHOLDER: File path or module]', '[PLACEHOLDER: How it contributes to the bug]'],
        ['[PLACEHOLDER: Component name]', '[PLACEHOLDER: File path or module]', '[PLACEHOLDER: How it contributes to the bug]']
      ], [2500, 3860, 3000]),
      spacer(),

      h2('5. Fix Approach'),
      instruction('Describe the proposed fix. Include code changes, configuration changes, and any database migrations needed.'),
      placeholder('[PLACEHOLDER: Detailed description of the fix approach]'),
      spacer(),
      h3('5.1 Changes Required'),
      createTable(['File/Component', 'Change Description', 'Risk Level'], [
        ['[PLACEHOLDER]', '[PLACEHOLDER: What changes]', '[Low/Medium/High]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER: What changes]', '[Low/Medium/High]']
      ], [3120, 4120, 2120]),
      spacer(),

      h2('6. Regression Tests'),
      instruction('List the tests that must pass to confirm the fix works and does not break existing functionality.'),
      createTable(['Test ID', 'Test Description', 'Type', 'Expected Result'], [
        ['RT-01', '[PLACEHOLDER: Test for the fix]', '[Unit/Integration/E2E]', '[PLACEHOLDER]'],
        ['RT-02', '[PLACEHOLDER: Regression test]', '[Unit/Integration/E2E]', '[PLACEHOLDER]'],
        ['RT-03', '[PLACEHOLDER: Edge case test]', '[Unit/Integration/E2E]', '[PLACEHOLDER]']
      ], [1100, 3800, 1800, 2660]),
      spacer(),

      h2('7. Rollback Plan'),
      instruction('Define what happens if the fix causes issues in production.'),
      placeholder('[PLACEHOLDER: Steps to rollback the fix if it causes new issues]'),
      spacer(),
      createTable(['Rollback Step', 'Action', 'Owner', 'Time Estimate'], [
        ['1', '[PLACEHOLDER: Rollback action]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['2', '[PLACEHOLDER: Rollback action]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [1400, 4000, 2000, 1960]),
      spacer(),

      h2('8. Related Documents'),
      createTable(['Document', 'Relationship', 'Link'], [
        ['[PLACEHOLDER: Related spec]', '[Depends on / Relates to]', '[PLACEHOLDER]'],
        ['B15-spec-anatomy', 'Reference', 'Spec Anatomy Guide in Portal'],
        ['B03-tpl-feature-spec', 'Sibling Template', 'Feature Spec Template in Portal']
      ], [3120, 3120, 3120]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/templates/B03-tpl-bugfix-spec.docx', buffer);
  console.log('Generated: content/templates/B03-tpl-bugfix-spec.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
