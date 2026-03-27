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
const AMBER = 'D97706';
const AMBER_LIGHT = 'FEF3C7';

const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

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

function createAmberCallout(text, title) {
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

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Definition of Ready & Definition of Done for SDD',
  description: 'DoR and DoD checklists adapted for Specification-Driven Development.',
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
            new TextRun({ text: 'B06-DOR-DOD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 3 | Module 06', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B06-DOR-DOD | Module 06: Process & Methodology Impact',
        'Definition of Ready & Definition of Done for SDD',
        'Quality gates that control what enters and exits a sprint under Specification-Driven Development'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('In traditional Agile, Definition of Ready (DoR) and Definition of Done (DoD) are team agreements that prevent incomplete work from entering or leaving a sprint. Under SDD, these definitions expand to include specification quality, AI-generated code validation, and constitution compliance. This document provides complete DoR and DoD checklists for SDD teams along with guidance on enforcement and common failures.'),

      h2('2. Why DoR/DoD Must Change for SDD'),
      body('Traditional DoR checks whether a user story has enough detail to start work. SDD adds a new dimension: the specification must be machine-readable, constitution-compliant, and testable before AI can generate code from it. Similarly, traditional DoD checks whether code is tested and reviewed. SDD adds spec traceability, AI audit results, and gate compliance to the exit criteria.'),
      createCallout('DoR is the most impactful quality gate in SDD. A poor spec entering a sprint causes more rework than any other single factor. Invest heavily in DoR enforcement.', 'Key Insight'),

      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Definition of Ready (DoR) for SDD'),
      body('A specification is Ready when all of the following criteria are met:'),

      h3('3.1 Spec Content Checklist'),
      createTable(
        ['#', 'Criterion', 'Verified By', 'Hard Gate?'],
        [
          ['R1', 'spec.md file exists and is linked to the user story', 'Developer', 'Yes'],
          ['R2', 'Spec has a clear Problem Statement section', 'PO / BA', 'Yes'],
          ['R3', 'Spec has Acceptance Criteria with testable conditions', 'QA', 'Yes'],
          ['R4', 'Spec references the applicable constitution (L1/L2/L3)', 'Architect', 'Yes'],
          ['R5', 'Spec identifies affected components and dependencies', 'Developer', 'Yes'],
          ['R6', 'Spec includes data model changes (if applicable)', 'Developer', 'No (flag if missing)'],
          ['R7', 'Spec includes API contract changes (if applicable)', 'Developer', 'No (flag if missing)'],
          ['R8', 'Spec has been reviewed in Spec Review ceremony', 'Scrum Master', 'Yes'],
          ['R9', 'Spec has no unresolved comments or open questions', 'Developer', 'Yes'],
          ['R10', 'Spec complexity has been estimated (spec points assigned)', 'Team', 'Yes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Constitution Compliance Checklist'),
      createTable(
        ['#', 'Criterion', 'Verified By', 'Hard Gate?'],
        [
          ['C1', 'Spec does not violate any L1 (org) constitution rules', 'Architect', 'Yes'],
          ['C2', 'Spec does not violate any L2 (platform) constitution rules', 'Architect', 'Yes'],
          ['C3', 'Spec aligns with L3 (project) constitution patterns', 'Developer', 'Yes'],
          ['C4', 'If deviation is needed, deviation request has been filed', 'Developer', 'Yes'],
          ['C5', 'Technology choices in spec are on the approved stack', 'Architect', 'Yes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.3 DoR Enforcement'),
      bodyBold('Who enforces: ', 'The Scrum Master is responsible for ensuring no spec enters the sprint without passing DoR. The Architect validates constitution compliance. QA validates testability.'),
      bodyBold('When enforced: ', 'DoR is checked during Spec Review (new ceremony) and confirmed during Sprint Planning. A spec that fails any Hard Gate criterion must not enter the sprint.'),
      bodyBold('Tooling support: ', 'SpecKit validate command checks R1-R5 automatically. Constitution compliance (C1-C5) requires human review until automated linting is in place.'),

      createAmberCallout('Never bypass DoR under schedule pressure. Admitting an unready spec creates 3-5x more rework than the time saved. If a spec is not ready, it waits for the next sprint.', 'Warning'),

      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Definition of Done (DoD) for SDD'),
      body('A specification is Done when all of the following criteria are met:'),

      h3('4.1 Code Quality Checklist'),
      createTable(
        ['#', 'Criterion', 'Verified By', 'Hard Gate?'],
        [
          ['D1', 'All acceptance criteria from spec are implemented', 'Developer', 'Yes'],
          ['D2', 'Unit tests cover all spec-defined behaviors', 'Developer', 'Yes'],
          ['D3', 'Integration tests pass (if spec involves integrations)', 'QA', 'Yes'],
          ['D4', 'Code passes all CI pipeline gates (lint, build, test, security)', 'CI', 'Yes'],
          ['D5', 'PR has passed 4-Lens review (spec compliance, security, quality, AI audit)', 'Reviewer', 'Yes'],
          ['D6', 'No critical or high-severity findings from security scan', 'CI + QA', 'Yes'],
          ['D7', 'Performance benchmarks met (if spec defines performance criteria)', 'QA', 'No (flag if missing)'],
          ['D8', 'API contract matches OpenAPI spec (if API changes)', 'CI', 'Yes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 AI-Specific Checklist'),
      createTable(
        ['#', 'Criterion', 'Verified By', 'Hard Gate?'],
        [
          ['A1', 'AI-generated code has been manually reviewed (not blindly accepted)', 'Reviewer', 'Yes'],
          ['A2', 'AI hallucinations identified and corrected (non-existent APIs, wrong patterns)', 'Reviewer', 'Yes'],
          ['A3', 'AI-generated tests actually test meaningful behavior (not trivial assertions)', 'QA', 'Yes'],
          ['A4', 'Code does not contain AI artifacts (TODO comments from prompts, placeholder logic)', 'Reviewer', 'Yes'],
          ['A5', 'AI accuracy rate logged for this spec (for velocity tracking)', 'Developer', 'No (recommended)']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Documentation Checklist'),
      createTable(
        ['#', 'Criterion', 'Verified By', 'Hard Gate?'],
        [
          ['T1', 'spec.md updated to reflect any implementation deviations', 'Developer', 'Yes'],
          ['T2', 'README or inline docs updated if public API changed', 'Developer', 'No (recommended)'],
          ['T3', 'Changelog entry added for user-facing changes', 'Developer', 'No (recommended)'],
          ['T4', 'Test coverage report shows no regression', 'CI', 'Yes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 DoD Enforcement'),
      bodyBold('Who enforces: ', 'The PR reviewer enforces D1-D8 and A1-A5 during the 4-Lens review. CI enforces D4, D6, D8, and T4 automatically. The Scrum Master confirms DoD is met before marking a spec as Done.'),
      bodyBold('When enforced: ', 'DoD is checked at PR review time and confirmed during Sprint Review. A spec that fails any Hard Gate criterion is not Done, regardless of whether the code is merged.'),
      bodyBold('Partial credit: ', 'There is no partial credit in SDD. A spec is either Done (all Hard Gate criteria met) or Not Done. Partially completed specs carry over to the next sprint at their original spec point value.'),

      h2('5. Traditional vs. SDD Comparison'),
      createTable(
        ['Gate', 'Traditional DoR/DoD', 'SDD DoR/DoD', 'Why It Changed'],
        [
          ['DoR entry', 'Story has acceptance criteria', 'Spec.md exists with testable criteria + constitution reference', 'AI needs structured input; verbal agreements are not enough'],
          ['DoR review', 'PO approves story in grooming', 'Spec Review ceremony with Architect, QA, PO sign-off', 'Spec quality directly determines AI output quality'],
          ['DoD code', 'Tests pass, code reviewed', 'Tests pass + 4-Lens review + AI audit', 'AI-generated code needs specific validation patterns'],
          ['DoD docs', 'Optional / ad-hoc', 'Spec updated to reflect deviations', 'Spec is the source of truth; must stay accurate'],
          ['DoD tracking', 'Story marked Done in Jira', 'Spec marked Done + AI accuracy logged', 'Velocity depends on tracking AI effectiveness']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Common Failures'),
      createTable(
        ['Failure', 'Impact', 'Prevention'],
        [
          ['Spec enters sprint without QA review', 'Untestable acceptance criteria discovered mid-sprint', 'QA must sign off on R3 in Spec Review ceremony'],
          ['Constitution check skipped', 'Code violates org standards; fails CI gates; rework required', 'Architect validates C1-C3 before sprint planning'],
          ['AI code accepted without review', 'Hallucinated APIs, wrong patterns, security vulnerabilities', 'A1-A4 are Hard Gates; PR cannot merge without them'],
          ['Spec not updated after implementation', 'Spec becomes stale; next developer gets wrong context', 'T1 is a Hard Gate; spec must reflect actual implementation'],
          ['Partial credit counted', 'Velocity inflated; capacity planning becomes unreliable', 'Scrum Master enforces binary Done/Not-Done rule']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Quick Reference Card'),
      createCallout('DoR: spec.md exists + acceptance criteria testable + constitution compliant + Spec Review passed + estimated. DoD: all criteria implemented + tests pass + 4-Lens review passed + AI audit clean + spec updated. No partial credit. No exceptions for Hard Gates.', 'One-Liner Summary'),

      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relevance'],
        [
          ['Sprint Model for SDD', 'B06-sprint-model-sdd', 'Sprint structure and estimation model'],
          ['Process & Ceremony Changes', 'B06-process-ceremony-changes', 'How ceremonies enforce DoR/DoD'],
          ['Spec Quality Gates', 'B15-spec-quality-gates', 'Automated validation of spec completeness'],
          ['PR Review SOP', 'B08-sop-pr-review-ai', '4-Lens review process for AI-generated code']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Print the DoR and DoD checklists from Sections 3 and 4 and post them in your team space. Physical visibility reinforces adoption. Update your checklists quarterly based on retrospective feedback.', 'Adoption Tip'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B06-dor-dod-sdd.docx', buffer);
  console.log('Generated: content/sops/B06-dor-dod-sdd.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
