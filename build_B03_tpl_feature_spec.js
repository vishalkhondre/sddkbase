const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

// Design system colors (NO # prefix)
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
          new Paragraph({
            children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })],
            spacing: { after: 80 }
          }),
          new Paragraph({
            children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })],
            spacing: { after: 80 }
          }),
          new Paragraph({
            children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })]
          })
        ]
      })
    ]})]
  });
}

function createCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })],
      spacing: { after: 60 }
    }));
  }
  children.push(new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
  }));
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
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: cw[i], type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  });
  const dataRows = rows.map((row, idx) => new TableRow({
    children: row.map((cell, i) => {
      const runs = [];
      if (typeof cell === 'object' && cell.italic) {
        runs.push(new TextRun({ text: cell.text, font: 'Calibri', size: 20, color: SLATE_600, italics: true }));
      } else {
        runs.push(new TextRun({ text: String(cell), font: 'Calibri', size: 20, color: SLATE_800 }));
      }
      return new TableCell({
        shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
          bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
          left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
          right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }
        },
        margins: CELL_MARGINS,
        width: { size: cw[i], type: WidthType.DXA },
        children: [new Paragraph({ children: runs })]
      });
    })
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: cw,
    rows: [headerRow, ...dataRows]
  });
}

function h2(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 360, after: 200 }
  });
}

function h3(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })],
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 240, after: 120 }
  });
}

function body(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
    spacing: { after: 120 },
    alignment: AlignmentType.JUSTIFIED
  });
}

function instruction(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 20, color: SLATE_600, italics: true })],
    spacing: { after: 100 }
  });
}

function placeholder(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: TEAL, bold: true })],
    spacing: { after: 80 }
  });
}

function spacer() {
  return new Paragraph({ spacing: { after: 200 } });
}

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Feature Spec Template',
  description: 'Reusable template for specifying new features in SDD projects.',
  styles: {
    default: {
      document: {
        run: { font: 'Calibri', size: 22, color: SLATE_800 }
      }
    }
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'B03-TPL-FEAT', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B03-TPL-FEAT | Module 03: Spec Templates',
        'Feature Spec Template',
        'Reusable template for defining new features in Spec-Driven Development projects'
      ),
      spacer(),

      createCallout('This is a reusable template. Fill in all [PLACEHOLDER] sections. Remove grey italic instructions before finalizing. Follow your project constitution for naming and structure conventions.', 'Usage Instructions'),
      spacer(),

      // Document metadata
      h2('1. Document Metadata'),
      instruction('Complete this table for every spec. These fields drive traceability in SpecKit.'),
      createTable(
        ['Field', 'Value'],
        [
          ['Spec Title', '[PLACEHOLDER: Descriptive feature name]'],
          ['Spec ID', '[PLACEHOLDER: e.g., FEAT-001]'],
          ['Author', '[PLACEHOLDER: Name and role]'],
          ['Date Created', '[PLACEHOLDER: YYYY-MM-DD]'],
          ['Status', '[PLACEHOLDER: Draft / In Review / Approved]'],
          ['Priority', '[PLACEHOLDER: P0-Critical / P1-High / P2-Medium / P3-Low]'],
          ['Target Release', '[PLACEHOLDER: Sprint or release version]'],
          ['Reviewers', '[PLACEHOLDER: Names and roles of reviewers]']
        ],
        [4680, 4680]
      ),
      spacer(),

      // Problem Statement
      h2('2. Problem Statement'),
      instruction('Describe the problem this feature solves. Be specific about who is affected and the impact of not solving it. 3-5 sentences maximum.'),
      placeholder('[PLACEHOLDER: Problem statement goes here]'),
      spacer(),

      // User Scenarios
      h2('3. User Scenarios'),
      instruction('Define 2-5 user scenarios that this feature must support. Use the format: As a [role], I want to [action] so that [outcome].'),
      createTable(
        ['ID', 'Scenario', 'Priority', 'Acceptance Criteria'],
        [
          ['US-01', '[PLACEHOLDER: As a [role], I want to [action] so that [outcome]]', '[P0-P3]', '[PLACEHOLDER: Given/When/Then]'],
          ['US-02', '[PLACEHOLDER: As a [role], I want to [action] so that [outcome]]', '[P0-P3]', '[PLACEHOLDER: Given/When/Then]'],
          ['US-03', '[PLACEHOLDER: As a [role], I want to [action] so that [outcome]]', '[P0-P3]', '[PLACEHOLDER: Given/When/Then]']
        ],
        [900, 3400, 900, 4160]
      ),
      spacer(),

      // Functional Requirements
      h2('4. Functional Requirements'),
      instruction('List each functional requirement with a unique ID. Mark each as Must Have, Should Have, or Could Have (MoSCoW).'),
      createTable(
        ['Req ID', 'Requirement', 'MoSCoW', 'Notes'],
        [
          ['FR-01', '[PLACEHOLDER: Requirement description]', '[Must/Should/Could]', '[PLACEHOLDER]'],
          ['FR-02', '[PLACEHOLDER: Requirement description]', '[Must/Should/Could]', '[PLACEHOLDER]'],
          ['FR-03', '[PLACEHOLDER: Requirement description]', '[Must/Should/Could]', '[PLACEHOLDER]']
        ],
        [1100, 4000, 1600, 2660]
      ),
      spacer(),

      // Non-Functional Requirements
      h2('5. Non-Functional Requirements'),
      instruction('Define performance, security, scalability, and accessibility requirements.'),
      createTable(
        ['Category', 'Requirement', 'Target Metric'],
        [
          ['Performance', '[PLACEHOLDER: e.g., Page load under 2 seconds]', '[PLACEHOLDER: Measurable target]'],
          ['Security', '[PLACEHOLDER: e.g., All inputs sanitized]', '[PLACEHOLDER: Measurable target]'],
          ['Scalability', '[PLACEHOLDER: e.g., Support 10K concurrent users]', '[PLACEHOLDER: Measurable target]'],
          ['Accessibility', '[PLACEHOLDER: e.g., WCAG 2.1 AA compliance]', '[PLACEHOLDER: Measurable target]']
        ],
        [2000, 4360, 3000]
      ),
      spacer(),

      // Key Entities
      h2('6. Key Entities'),
      instruction('List the domain entities this feature creates, modifies, or reads. Include key attributes and relationships.'),
      createTable(
        ['Entity', 'Key Attributes', 'Relationships', 'Notes'],
        [
          ['[PLACEHOLDER: Entity name]', '[PLACEHOLDER: id, name, status, ...]', '[PLACEHOLDER: belongs to X, has many Y]', '[PLACEHOLDER]'],
          ['[PLACEHOLDER: Entity name]', '[PLACEHOLDER: id, name, status, ...]', '[PLACEHOLDER: belongs to X, has many Y]', '[PLACEHOLDER]']
        ],
        [2000, 3000, 2660, 1700]
      ),
      spacer(),

      // Success Criteria
      h2('7. Success Criteria'),
      instruction('Define the measurable criteria that determine whether this feature is complete and successful.'),
      createTable(
        ['Criterion', 'Measure', 'Target', 'Validation Method'],
        [
          ['[PLACEHOLDER: What to measure]', '[PLACEHOLDER: How to measure]', '[PLACEHOLDER: Target value]', '[PLACEHOLDER: How to validate]'],
          ['[PLACEHOLDER: What to measure]', '[PLACEHOLDER: How to measure]', '[PLACEHOLDER: Target value]', '[PLACEHOLDER: How to validate]']
        ],
        [2340, 2340, 2340, 2340]
      ),
      spacer(),

      // Dependencies
      h2('8. Dependencies'),
      instruction('List external and internal dependencies that must be resolved before or during implementation.'),
      createTable(
        ['Dependency', 'Type', 'Status', 'Owner', 'Impact if Blocked'],
        [
          ['[PLACEHOLDER]', '[Internal/External]', '[Open/Resolved]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
          ['[PLACEHOLDER]', '[Internal/External]', '[Open/Resolved]', '[PLACEHOLDER]', '[PLACEHOLDER]']
        ],
        [2200, 1400, 1400, 1800, 2560]
      ),
      spacer(),

      // Out of Scope
      h2('9. Out of Scope'),
      instruction('Explicitly list what this feature does NOT cover. This prevents scope creep during implementation.'),
      placeholder('[PLACEHOLDER: List items explicitly excluded from this feature spec]'),
      spacer(),

      // Technical Notes
      h2('10. Technical Notes'),
      instruction('Optional section for architecture decisions, API contracts, database changes, or other technical details relevant to implementation.'),
      placeholder('[PLACEHOLDER: Technical implementation notes, architecture decisions, API contracts]'),
      spacer(),

      // Related Documents
      h2('11. Related Documents'),
      instruction('Link to related specs, standards, and governance documents.'),
      createTable(
        ['Document', 'Relationship', 'Link'],
        [
          ['[PLACEHOLDER: Related spec or standard]', '[Depends on / Extends / Replaces]', '[PLACEHOLDER: Portal link or file path]'],
          ['B15-spec-anatomy', 'Reference', 'Spec Anatomy Guide in Portal'],
          ['B15-speckit-commands', 'Reference', 'SpecKit Command Reference in Portal']
        ],
        [3120, 3120, 3120]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/templates/B03-tpl-feature-spec.docx', buffer);
  console.log('Generated: content/templates/B03-tpl-feature-spec.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
