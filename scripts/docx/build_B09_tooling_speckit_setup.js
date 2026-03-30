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

const doc = new Document({
  creator: 'Platform Engineering', title: 'SpecKit CLI Setup Guide',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B09-TOOL-SPECKIT', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 09', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B09-TOOL-SPECKIT | Module 09: Tooling & Infrastructure', 'SpecKit CLI Setup Guide', 'Installing, configuring, and using SpecKit CLI for specification management and validation'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('SpecKit is the command-line tool that powers the SDD workflow. It creates, validates, and manages specifications throughout their lifecycle. This guide covers installation, project initialization, command reference, and integration with your development workflow.'),

      h2('2. Prerequisites'),
      createTable(['Requirement', 'Version', 'Notes'], [
        ['Node.js', '18 LTS or 20 LTS', 'Required runtime for SpecKit'],
        ['npm', '9.0+', 'Comes with Node.js; used for installation'],
        ['Git', '2.30+', 'SpecKit integrates with Git for spec versioning'],
        ['Project constitution', 'L3 file present', 'SpecKit reads constitution for validation rules'],
        ['Cursor or VS Code', 'Latest', 'IDE integration for spec editing']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Installation'),
      createTable(['Step', 'Command', 'Notes'], [
        ['1. Install globally', 'npm install -g @speckit/cli', 'Makes speckit command available system-wide'],
        ['2. Verify installation', 'speckit --version', 'Should display current version number'],
        ['3. Initialize project', 'speckit init', 'Run in project root; creates .speckit/ directory'],
        ['4. Link constitution', 'speckit config set constitution ./constitution.md', 'Points SpecKit to your L3 constitution'],
        ['5. Verify setup', 'speckit doctor', 'Checks all dependencies and configuration']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.1 Project Structure After Init'),
      createTable(['Path', 'Purpose'], [
        ['.speckit/', 'SpecKit configuration directory'],
        ['.speckit/config.json', 'Project-level SpecKit settings'],
        ['.speckit/templates/', 'Spec templates (feature, bugfix, refactor, etc.)'],
        ['specs/', 'Default directory for specification files'],
        ['specs/{feature-name}/spec.md', 'Individual spec files organized by feature']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Core Commands'),
      createTable(['Command', 'Purpose', 'Example'], [
        ['speckit init', 'Initialize SpecKit in a project', 'speckit init --template standard'],
        ['speckit new', 'Create a new spec from template', 'speckit new feature user-password-reset'],
        ['speckit validate', 'Validate spec against DoR checklist', 'speckit validate specs/user-password-reset/spec.md'],
        ['speckit status', 'Show status of all specs in project', 'speckit status --sprint current'],
        ['speckit lint', 'Check spec formatting and completeness', 'speckit lint specs/'],
        ['speckit diff', 'Show changes between spec versions', 'speckit diff specs/user-password-reset/spec.md'],
        ['speckit export', 'Export spec to different formats', 'speckit export specs/user-password-reset/ --format pdf'],
        ['speckit doctor', 'Check SpecKit health and dependencies', 'speckit doctor']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Validation Rules'),
      body('The speckit validate command checks specs against the DoR checklist:'),
      createTable(['Rule', 'What It Checks', 'Severity'], [
        ['problem-statement', 'Spec has a Problem Statement section', 'Error (blocks)'],
        ['acceptance-criteria', 'Spec has testable acceptance criteria', 'Error (blocks)'],
        ['constitution-ref', 'Spec references applicable constitution levels', 'Error (blocks)'],
        ['components', 'Spec identifies affected components', 'Error (blocks)'],
        ['dependencies', 'Spec lists external dependencies', 'Warning'],
        ['data-model', 'Spec includes data model changes (if applicable)', 'Warning'],
        ['out-of-scope', 'Spec has out-of-scope section', 'Warning'],
        ['estimation', 'Spec has complexity estimate', 'Error (blocks)']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Run speckit validate before every Spec Review ceremony. Fix all errors (blocking) before presenting. Warnings should be addressed but do not block.', 'Workflow Tip'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. CI Integration'),
      body('Add SpecKit validation to your CI pipeline to catch spec issues before they reach Spec Review:'),
      createTable(['Pipeline Stage', 'Command', 'Behavior'], [
        ['Pre-commit hook', 'speckit lint --staged', 'Checks modified specs for formatting'],
        ['PR validation', 'speckit validate --changed', 'Validates all specs modified in the PR'],
        ['Sprint readiness', 'speckit status --sprint next --check-dor', 'Verifies all next-sprint specs pass DoR'],
        ['Post-merge', 'speckit status --update', 'Updates spec status tracking after merge']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Configuration'),
      createTable(['Setting', 'Default', 'Description'], [
        ['constitution', './constitution.md', 'Path to L3 constitution file'],
        ['specsDir', './specs', 'Directory where specs are stored'],
        ['templates', '.speckit/templates/', 'Custom spec templates directory'],
        ['validation.strict', 'true', 'Treat warnings as errors in CI'],
        ['git.trackChanges', 'true', 'Track spec changes in Git'],
        ['output.format', 'markdown', 'Default export format']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Troubleshooting'),
      createTable(['Issue', 'Cause', 'Fix'], [
        ['speckit not found', 'Not installed globally', 'Run: npm install -g @speckit/cli'],
        ['Init fails', 'Not in a Git repository', 'Run: git init first, then speckit init'],
        ['Validation errors on valid spec', 'Outdated SpecKit version', 'Run: npm update -g @speckit/cli'],
        ['Constitution not found', 'Wrong path in config', 'Run: speckit config set constitution {correct-path}'],
        ['Template not found', 'Missing template type', 'Run: speckit templates list to see available types']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('9. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['Cursor Setup Guide', 'B09-tooling-cursor-setup', 'IDE that works alongside SpecKit'],
        ['SpecKit Commands Reference', 'B15-speckit-commands', 'Complete command reference'],
        ['L3 Constitution Template', 'B02-constitution-template-l3', 'Constitution file that SpecKit reads']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('SpecKit is the quality gate enforcer for specifications. Run validate early and often. Integrate it into your CI pipeline so spec quality is checked automatically, not manually.', 'Adoption Tip'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/tooling/B09-tooling-speckit-setup.docx', buffer);
  console.log('Generated: content/tooling/B09-tooling-speckit-setup.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
