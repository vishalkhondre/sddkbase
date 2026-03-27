const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
} = docx;

// Design system colors (NO # prefix per CLAUDE.md)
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
const AMBER = 'D97706';
const AMBER_LIGHT = 'FEF3C7';

// Constants
const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

// Helper: Create a callout box with left teal border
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

// Helper: Amber warning callout
function createWarningCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: AMBER })],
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
        shading: { fill: AMBER_LIGHT, type: ShadingType.CLEAR, color: AMBER_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          left: { style: BorderStyle.SINGLE, size: 20, color: AMBER },
          right: { style: BorderStyle.SINGLE, size: 4, color: AMBER }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

// Helper: Standard data table
function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const colWidths = headers.map(() => colWidth);

  const headerRow = new TableRow({
    children: headers.map(h => new TableCell({
      shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  });

  const dataRows = rows.map((row, idx) => new TableRow({
    children: row.map(cell => new TableCell({
      shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  }));

  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

// Helper: Cover block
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

// Helper: Section heading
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

function bodyBold(label, text) {
  return new Paragraph({
    children: [
      new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }),
      new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })
    ],
    spacing: { after: 120 }
  });
}

function placeholder(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_600, italics: true })],
    spacing: { after: 120 }
  });
}

// Build the document
const doc = new Document({
  creator: 'Platform Engineering',
  title: 'L1 Organization Constitution Template',
  description: 'L1 Organization Constitution Template for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B02-CONST-L1', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 1 | Module 02', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      // Cover block
      createCoverBlock(
        'B02-CONST-L1 | Module 02: Governance Layer',
        'L1 Organization Constitution Template',
        'Reusable template for defining organization-wide engineering principles, standards, and enforcement policies'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Usage Instructions
      h2('How to Use This Template'),
      createCallout('This is a reusable template. Replace all [PLACEHOLDER] markers with your organization-specific values. Grey italic text provides instructions and can be removed from the final document. Save a copy before editing.', 'Template Instructions'),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Document Control
      h2('1. Document Control'),
      createTable(
        ['Field', 'Value'],
        [
          ['Document Title', '[ORGANIZATION NAME] Engineering Constitution'],
          ['Constitution Level', 'L1 - Organization'],
          ['Owner', '[PLACEHOLDER: Name and role of constitution owner]'],
          ['Effective Date', '[PLACEHOLDER: YYYY-MM-DD]'],
          ['Review Cycle', '[PLACEHOLDER: Quarterly / Semi-annual / Annual]'],
          ['Version', '1.0'],
          ['Approval Authority', '[PLACEHOLDER: CTO / VP Engineering / Architecture Board]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Organization Identity
      h2('2. Organization Identity'),
      h3('2.1 Organization Name'),
      placeholder('[PLACEHOLDER: Enter your organization or business unit name]'),
      h3('2.2 Engineering Mission'),
      placeholder('[PLACEHOLDER: Define your engineering organization\'s mission in 2-3 sentences. Example: "We build reliable, scalable software that solves real customer problems. We prioritize engineering excellence through clear standards, automated enforcement, and continuous learning."]'),
      h3('2.3 Scope'),
      placeholder('[PLACEHOLDER: Define which teams, platforms, and projects this constitution governs. Example: "This constitution applies to all engineering teams within the Product Engineering division, covering 12 platform teams and 40+ project squads."]'),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Core Principles
      h2('3. Core Principles'),
      body('Define 5-7 non-negotiable engineering principles that guide all technical decisions across the organization.'),
      placeholder('[PLACEHOLDER: List your core principles. Example principles below - customize to your organization:]'),
      createTable(
        ['#', 'Principle', 'Description', 'Enforcement'],
        [
          ['P1', '[PLACEHOLDER: Principle name]', '[PLACEHOLDER: What this means in practice]', '[PLACEHOLDER: How compliance is verified]'],
          ['P2', '[PLACEHOLDER: Principle name]', '[PLACEHOLDER: What this means in practice]', '[PLACEHOLDER: How compliance is verified]'],
          ['P3', '[PLACEHOLDER: Principle name]', '[PLACEHOLDER: What this means in practice]', '[PLACEHOLDER: How compliance is verified]'],
          ['P4', '[PLACEHOLDER: Principle name]', '[PLACEHOLDER: What this means in practice]', '[PLACEHOLDER: How compliance is verified]'],
          ['P5', '[PLACEHOLDER: Principle name]', '[PLACEHOLDER: What this means in practice]', '[PLACEHOLDER: How compliance is verified]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Standards References
      h2('4. Standards References'),
      body('List all organization-level standards that L2 platform constitutions and L3 project constitutions must comply with.'),
      createTable(
        ['Standard', 'Document ID', 'Scope', 'Compliance Level'],
        [
          ['[PLACEHOLDER: Standard name, e.g., API Standards]', '[PLACEHOLDER: e.g., B01-api-standards]', '[PLACEHOLDER: What it covers]', '[PLACEHOLDER: Mandatory / Recommended]'],
          ['[PLACEHOLDER: Standard name, e.g., UI/UX Standards]', '[PLACEHOLDER: e.g., B01-ui-ux-standards]', '[PLACEHOLDER: What it covers]', '[PLACEHOLDER: Mandatory / Recommended]'],
          ['[PLACEHOLDER: Standard name, e.g., Security Standards]', '[PLACEHOLDER: e.g., B01-security-standards]', '[PLACEHOLDER: What it covers]', '[PLACEHOLDER: Mandatory / Recommended]'],
          ['[PLACEHOLDER: Standard name, e.g., Data Standards]', '[PLACEHOLDER: e.g., B01-data-standards]', '[PLACEHOLDER: What it covers]', '[PLACEHOLDER: Mandatory / Recommended]'],
          ['[PLACEHOLDER: Standard name, e.g., Observability Standards]', '[PLACEHOLDER: e.g., B01-observability-standards]', '[PLACEHOLDER: What it covers]', '[PLACEHOLDER: Mandatory / Recommended]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Before AI vs After comparison
      h2('5. Before AI vs. Constitution-as-Code'),
      body('This section contrasts the traditional heavyweight governance model with the modern constitution-as-code approach enabled by AI-accelerated development.'),
      createTable(
        ['Aspect', 'Before AI (Heavyweight Gates)', 'After (Constitution-as-Code, AI-Enforced)'],
        [
          ['Standards Communication', 'Wiki pages, PDF documents, tribal knowledge', 'Constitution files in repo; AI reads and enforces during /specify'],
          ['Compliance Verification', 'Manual architecture review boards, spreadsheet checklists', 'Automated CI gates validate against constitution rules on every PR'],
          ['Deviation Handling', 'Email chains, informal approvals, lost context', 'Formal deviation workflow with audit trail and expiration dates'],
          ['Onboarding', 'Multi-week ramp-up reading outdated wiki pages', 'AI-guided onboarding; constitution answers "why" questions instantly'],
          ['Standard Updates', 'Annual review cycle; months to propagate changes', 'Version-controlled updates; CI enforces new rules immediately'],
          ['Cross-Team Consistency', 'Periodic audits reveal drift after months', 'Real-time compliance dashboards; drift detected in minutes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Enforcement Policies
      h2('6. Enforcement Policies'),
      h3('6.1 Enforcement Levels'),
      createTable(
        ['Level', 'Description', 'Response to Violation'],
        [
          ['Hard Gate', '[PLACEHOLDER: Rules that block merge/deploy if violated]', 'CI pipeline fails; PR cannot merge until resolved'],
          ['Soft Gate', '[PLACEHOLDER: Rules that generate warnings but do not block]', 'Warning added to PR; tracked in compliance dashboard'],
          ['Advisory', '[PLACEHOLDER: Best practices that are recommended but not enforced]', 'Logged for team retrospectives; no blocking action']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('6.2 CI Enforcement Configuration'),
      placeholder('[PLACEHOLDER: Define which standards are enforced as hard gates, soft gates, and advisories in your CI pipeline. Reference the CI enforcement gates document (B05-ci-enforcement-gates) for implementation details.]'),

      h3('6.3 Deviation Process'),
      body('When a team needs to deviate from a constitution rule, they must follow the formal deviation workflow. See B02-deviation-workflow for the complete process.'),
      createTable(
        ['Step', 'Action', 'Owner'],
        [
          ['1', 'Submit deviation request with rationale', 'Requesting team lead'],
          ['2', 'Technical review of deviation impact', '[PLACEHOLDER: Architecture board / Tech lead]'],
          ['3', 'Approve or reject with conditions', '[PLACEHOLDER: Constitution owner]'],
          ['4', 'Implement with expiration date', 'Requesting team'],
          ['5', 'Audit at expiration; extend or remediate', '[PLACEHOLDER: Governance team]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Amendment Procedure
      h2('7. Amendment Procedure'),
      body('The constitution is a living document. Changes must follow this procedure:'),
      createTable(
        ['Step', 'Action', 'Owner', 'Timeline'],
        [
          ['1', 'Propose amendment via pull request to constitution file', 'Any engineering team member', '[PLACEHOLDER: e.g., Any time]'],
          ['2', 'Review period - collect feedback from affected teams', '[PLACEHOLDER: Constitution owner]', '[PLACEHOLDER: e.g., 2 weeks]'],
          ['3', 'Architecture board review and vote', '[PLACEHOLDER: Architecture board]', '[PLACEHOLDER: e.g., Next board meeting]'],
          ['4', 'Approval by constitution owner', '[PLACEHOLDER: CTO / VP Engineering]', '[PLACEHOLDER: e.g., 1 week after board review]'],
          ['5', 'Update CI enforcement rules if applicable', '[PLACEHOLDER: Platform team]', '[PLACEHOLDER: e.g., Same sprint]'],
          ['6', 'Communicate changes to all teams', '[PLACEHOLDER: Engineering comms]', '[PLACEHOLDER: e.g., Within 48 hours of approval]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Constitution Hierarchy
      h2('8. Constitution Hierarchy'),
      body('The three-level constitution hierarchy ensures that organization-wide rules cascade down to platforms and projects while allowing appropriate flexibility at each level.'),
      createTable(
        ['Level', 'Scope', 'Governed By', 'Can Override'],
        [
          ['L1 - Organization', 'All engineering teams and platforms', '[PLACEHOLDER: CTO / VP Engineering]', 'Nothing - this is the top level'],
          ['L2 - Platform', 'All projects within a specific platform', '[PLACEHOLDER: Platform architect]', 'Can add platform-specific rules; cannot relax L1 rules'],
          ['L3 - Project', 'A single project or squad', '[PLACEHOLDER: Tech lead]', 'Can add project-specific rules; cannot relax L1 or L2 rules']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('L2 and L3 constitutions inherit all L1 rules automatically. They can add stricter rules but cannot weaken or remove L1 requirements. Use the deviation workflow (B02-deviation-workflow) for any exceptions.', 'Hierarchy Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Signatures
      h2('9. Approval and Signatures'),
      createTable(
        ['Role', 'Name', 'Date', 'Signature'],
        [
          ['Constitution Owner', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['CTO / VP Engineering', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['Architecture Board Chair', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['Engineering Manager Rep', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Related Documents
      h2('10. Related Documents'),
      createTable(
        ['Document', 'ID', 'Relationship'],
        [
          ['L2 Platform Constitution Template', 'B02-constitution-template-l2', 'Child template - extends this L1 constitution'],
          ['L3 Project Constitution Template', 'B02-constitution-template-l3', 'Child template - extends L2 constitutions'],
          ['Governance Anti-Patterns', 'B02-governance-anti-patterns', 'Common pitfalls to avoid when implementing governance'],
          ['Deviation Workflow', 'B02-deviation-workflow', 'Process for requesting exceptions to constitution rules']
        ]
      ),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/governance/B02-constitution-template-l1.docx', buffer);
  console.log('Generated: content/governance/B02-constitution-template-l1.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
