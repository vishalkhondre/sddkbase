const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF'; const AMBER = 'D97706'; const AMBER_LIGHT = 'FEF3C7';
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

function createCallout(text, title, warnColor) {
  const bgColor = warnColor ? AMBER_LIGHT : TEAL_LIGHT;
  const borderColor = warnColor ? AMBER : TEAL;
  const titleColor = warnColor ? AMBER : TEAL;
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: titleColor })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: bgColor, type: ShadingType.CLEAR, color: bgColor },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: borderColor }, bottom: { style: BorderStyle.SINGLE, size: 4, color: borderColor }, left: { style: BorderStyle.SINGLE, size: 20, color: borderColor }, right: { style: BorderStyle.SINGLE, size: 4, color: borderColor } },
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
  creator: 'Platform Engineering', title: 'Data Migration Spec Template',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B03-TPL-MIG', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B03-TPL-MIG | Module 03: Spec Templates', 'Data Migration Spec Template', 'Comprehensive template for planning and executing data migrations with validation and rollback'),
      spacer(),
      createCallout('This is a reusable template. Fill in all [PLACEHOLDER] sections. Remove grey italic instructions before finalizing. Data migrations carry high risk - complete every section thoroughly.', 'Usage Instructions'),
      spacer(),

      h2('1. Document Metadata'),
      createTable(['Field', 'Value'], [
        ['Spec Title', '[PLACEHOLDER: Migration description]'],
        ['Spec ID', '[PLACEHOLDER: e.g., MIG-001]'],
        ['Author', '[PLACEHOLDER: Name and role]'],
        ['Date Created', '[PLACEHOLDER: YYYY-MM-DD]'],
        ['Status', '[PLACEHOLDER: Draft / In Review / Approved]'],
        ['Risk Level', '[PLACEHOLDER: Low / Medium / High / Critical]'],
        ['Scheduled Date', '[PLACEHOLDER: YYYY-MM-DD and time window]'],
        ['Estimated Duration', '[PLACEHOLDER: e.g., 2 hours]']
      ], [4680, 4680]),
      spacer(),

      h2('2. Migration Scope'),
      instruction('Define what data is being migrated, the volume, and the business reason for the migration.'),
      placeholder('[PLACEHOLDER: Describe the scope of the migration - what data, why, and the business driver]'),
      spacer(),
      createTable(['Dimension', 'Details'], [
        ['Data Type', '[PLACEHOLDER: e.g., User records, Order history]'],
        ['Volume', '[PLACEHOLDER: e.g., 2.5M records, 15 GB]'],
        ['Source System', '[PLACEHOLDER: Database, service, file format]'],
        ['Target System', '[PLACEHOLDER: Database, service, file format]'],
        ['Affected Services', '[PLACEHOLDER: List services that read/write this data]'],
        ['Affected Users', '[PLACEHOLDER: Number of users impacted during migration]']
      ], [4680, 4680]),
      spacer(),

      h2('3. Source Schema'),
      instruction('Document the source data structure in detail. Include all fields, types, and constraints.'),
      createTable(['Field', 'Type', 'Nullable', 'Constraints', 'Sample Value'], [
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: varchar(255)]', '[Yes/No]', '[PLACEHOLDER: PK, FK, unique]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: integer]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: timestamp]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [1800, 1600, 1200, 2400, 2360]),
      spacer(),

      h2('4. Target Schema'),
      instruction('Document the target data structure. Highlight differences from source schema.'),
      createTable(['Field', 'Type', 'Nullable', 'Constraints', 'Maps From'], [
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: varchar(255)]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER: source field or NEW]'],
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: uuid]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER: source field or GENERATED]'],
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: jsonb]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER: Derived from X + Y]']
      ], [1800, 1600, 1200, 2200, 2560]),
      spacer(),

      h2('5. Transformation Rules'),
      instruction('Define every transformation applied during migration. Include edge cases and default values.'),
      createTable(['Source Field', 'Target Field', 'Transformation', 'Default Value', 'Edge Cases'], [
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: e.g., UPPER(trim(value))]', '[PLACEHOLDER]', '[PLACEHOLDER: Null handling, invalid data]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: e.g., Map enum values]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: e.g., Split into multiple fields]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [1600, 1600, 2400, 1600, 2160]),
      spacer(),

      h2('6. Validation'),
      instruction('Define validation checks to run before, during, and after migration.'),
      h3('6.1 Pre-Migration Validation'),
      createTable(['Check', 'Query/Script', 'Expected Result', 'Action if Failed'], [
        ['Source row count', '[PLACEHOLDER]', '[PLACEHOLDER: e.g., 2,543,891]', 'Abort migration'],
        ['Data integrity', '[PLACEHOLDER: e.g., No orphan FKs]', '[PLACEHOLDER: 0 orphans]', 'Fix source data first'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2000, 2800, 2400, 2160]),
      spacer(),
      h3('6.2 Post-Migration Validation'),
      createTable(['Check', 'Query/Script', 'Expected Result', 'Action if Failed'], [
        ['Row count match', '[PLACEHOLDER]', 'Source count = Target count', 'Investigate gaps'],
        ['Checksum validation', '[PLACEHOLDER: Hash comparison]', 'Checksums match', 'Rollback'],
        ['Sample spot check', '[PLACEHOLDER: Random 100 records]', 'All fields correct', 'Investigate'],
        ['Application smoke test', '[PLACEHOLDER: Key user flows]', 'All pass', 'Rollback']
      ], [2000, 2800, 2400, 2160]),
      spacer(),

      h2('7. Rollback Plan'),
      instruction('Define the complete rollback procedure. This must be tested before the actual migration.'),
      createCallout('Every migration must have a tested rollback plan. Run the rollback procedure in a staging environment before executing in production.', 'Critical Requirement', true),
      spacer(),
      createTable(['Step', 'Action', 'Owner', 'Time Estimate', 'Verification'], [
        ['1', '[PLACEHOLDER: First rollback step]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['2', '[PLACEHOLDER: Second rollback step]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['3', '[PLACEHOLDER: Third rollback step]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [800, 3200, 1600, 1600, 2160]),
      spacer(),
      h3('7.1 Rollback Decision Criteria'),
      createTable(['Condition', 'Decision', 'Who Decides'], [
        ['Row count mismatch > 1%', 'Rollback', '[PLACEHOLDER: DBA / Tech Lead]'],
        ['Application errors spike', 'Rollback', '[PLACEHOLDER]'],
        ['Migration exceeds time window', 'Evaluate - rollback if >150% of estimate', '[PLACEHOLDER]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [3120, 3120, 3120]),
      spacer(),

      h2('8. Downtime Plan'),
      instruction('Define the maintenance window, communication plan, and user impact.'),
      createTable(['Field', 'Value'], [
        ['Maintenance Window', '[PLACEHOLDER: Date, start time, end time, timezone]'],
        ['Expected Downtime', '[PLACEHOLDER: e.g., 45 minutes]'],
        ['Maximum Acceptable Downtime', '[PLACEHOLDER: e.g., 2 hours before rollback]'],
        ['Communication Plan', '[PLACEHOLDER: How/when users are notified]'],
        ['Status Page URL', '[PLACEHOLDER: Where to post status updates]'],
        ['Fallback Mode', '[PLACEHOLDER: Read-only / Maintenance page / Redirect]']
      ], [4680, 4680]),
      spacer(),

      h2('9. Execution Checklist'),
      createTable(['Step', 'Task', 'Owner', 'Status'], [
        ['Pre-1', 'Backup source database', '[PLACEHOLDER]', '[ ]'],
        ['Pre-2', 'Run pre-migration validation', '[PLACEHOLDER]', '[ ]'],
        ['Pre-3', 'Notify stakeholders', '[PLACEHOLDER]', '[ ]'],
        ['Pre-4', 'Enable maintenance mode', '[PLACEHOLDER]', '[ ]'],
        ['Exec-1', 'Execute migration script', '[PLACEHOLDER]', '[ ]'],
        ['Exec-2', 'Monitor for errors', '[PLACEHOLDER]', '[ ]'],
        ['Post-1', 'Run post-migration validation', '[PLACEHOLDER]', '[ ]'],
        ['Post-2', 'Smoke test application', '[PLACEHOLDER]', '[ ]'],
        ['Post-3', 'Disable maintenance mode', '[PLACEHOLDER]', '[ ]'],
        ['Post-4', 'Notify stakeholders of completion', '[PLACEHOLDER]', '[ ]']
      ], [1200, 4000, 2200, 1960]),
      spacer(),

      h2('10. Related Documents'),
      createTable(['Document', 'Relationship', 'Link'], [
        ['B01-data-standards', 'Must comply with', 'Data Standards in Portal'],
        ['B15-spec-anatomy', 'Reference', 'Spec Anatomy Guide in Portal'],
        ['[PLACEHOLDER: Runbook]', 'Execution guide', '[PLACEHOLDER]']
      ], [3120, 3120, 3120]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/templates/B03-tpl-migration-spec.docx', buffer);
  console.log('Generated: content/templates/B03-tpl-migration-spec.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
