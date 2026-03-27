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
  title: 'Sprint Model for SDD',
  description: 'How to structure sprints under Specification-Driven Development, including velocity, estimation, and capacity models.',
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
            new TextRun({ text: 'B06-SPRINT-MODEL', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B06-SPRINT-MODEL | Module 06: Process & Methodology Impact',
        'Sprint Model for SDD',
        'Structuring sprints, estimation, and velocity when specifications drive development'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('This document defines how sprint structure, estimation, and velocity tracking change under Specification-Driven Development (SDD). Traditional Agile sprints optimize for story throughput. SDD sprints optimize for spec-to-working-code throughput, with AI assistance factored into capacity planning. This guide provides two sprint models (2-week and 1-week) and explains how to measure velocity in an SDD context.'),

      h2('2. Traditional vs. SDD Sprint Comparison'),
      createTable(
        ['Dimension', 'Traditional Sprint', 'SDD Sprint'],
        [
          ['Primary artifact', 'User story', 'Specification (spec.md)'],
          ['Estimation unit', 'Story points (relative effort)', 'Spec points (complexity + AI-assist factor)'],
          ['Planning input', 'Backlog with groomed stories', 'Backlog with reviewed specs (passed DoR)'],
          ['Work phases', 'Dev -> Test -> Review -> Done', 'Specify -> Generate -> Review -> Test -> Done'],
          ['Velocity measure', 'Story points completed per sprint', 'Spec points completed + AI accuracy rate'],
          ['Capacity model', 'Developer hours available', 'Developer hours + AI throughput multiplier'],
          ['Quality gate', 'Code review + QA sign-off', 'Spec review + 4-Lens PR review + automated gates'],
          ['Mid-sprint risk', 'Scope creep from unclear stories', 'Spec revision from incomplete specifications']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('3. The 2-Week SDD Sprint'),

      h3('3.1 Sprint Timeline'),
      createTable(
        ['Day', 'Activity', 'Owner', 'Output'],
        [
          ['Day 1 (Mon)', 'Sprint Planning: review approved specs, commit to sprint backlog', 'Scrum Master + Team', 'Sprint backlog with linked specs'],
          ['Day 1-2', 'Spec finalization: close any remaining spec gaps', 'Developer + BA', 'Final spec.md files'],
          ['Day 2-7', 'Implementation: AI-assisted code generation from specs', 'Developer', 'Working code + unit tests'],
          ['Day 3-8', 'Testing: validate against spec acceptance criteria', 'QA', 'Test results mapped to spec sections'],
          ['Day 8-9', 'PR Review: 4-Lens review (spec compliance, security, quality, AI audit)', 'Reviewer + AI', 'Approved PRs'],
          ['Day 9', 'Integration: merge approved code, run integration tests', 'Developer + CI', 'Green pipeline'],
          ['Day 10 (Fri)', 'Sprint Review + Retrospective', 'Scrum Master + PO', 'Demo + retro actions']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Key Differences from Traditional'),
      bodyBold('Front-loaded specification: ', 'Days 1-2 focus on spec finalization rather than "just starting to code." This upfront investment reduces mid-sprint surprises by 60-80% based on pilot team data.'),
      bodyBold('Parallel AI generation: ', 'Once a spec is finalized, AI can generate implementation code in parallel with other specs being finalized. This compresses the implementation phase.'),
      bodyBold('Earlier testing: ', 'QA can begin writing test cases from the spec before code is generated. Testing starts on Day 3, not Day 7.'),
      bodyBold('Structured PR review: ', 'The 4-Lens review framework replaces ad-hoc code review. Each lens takes 10-15 minutes, making reviews predictable.'),

      h2('4. The 1-Week SDD Sprint'),
      body('For teams with mature SDD practices, a 1-week sprint is viable because specs eliminate the upfront ambiguity that makes short sprints risky.'),
      createTable(
        ['Day', 'Activity', 'Owner'],
        [
          ['Monday AM', 'Sprint Planning (30 min): commit to 2-3 approved specs', 'Scrum Master + Team'],
          ['Monday PM', 'Spec finalization + AI code generation begins', 'Developer'],
          ['Tuesday-Wednesday', 'Implementation + testing in parallel', 'Developer + QA'],
          ['Thursday AM', 'PR Review (4-Lens)', 'Reviewer'],
          ['Thursday PM', 'Integration + merge', 'Developer + CI'],
          ['Friday AM', 'Sprint Review (20 min) + Retrospective (20 min)', 'Team']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('1-week sprints require: (a) all specs pass DoR before sprint starts, (b) team has at least 3 sprints of SDD experience, (c) CI pipeline runs in under 15 minutes. Do not attempt 1-week sprints during SDD adoption phase.', 'Prerequisite'),

      h2('5. Estimation in SDD'),

      h3('5.1 Spec Points'),
      body('SDD replaces traditional story points with spec points. Spec points measure three dimensions:'),
      createTable(
        ['Dimension', 'Weight', 'Low (1)', 'Medium (2)', 'High (3)'],
        [
          ['Spec complexity', '40%', 'Single component, clear patterns', 'Multiple components, some new patterns', 'Cross-cutting, new architecture decisions'],
          ['AI assist factor', '30%', 'AI can generate 80%+ of code', 'AI generates 50-80%, manual work needed', 'AI generates <50%, mostly manual implementation'],
          ['Integration risk', '30%', 'No external dependencies', '1-2 external service integrations', 'Multiple integrations, data migration, or auth changes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 Calculating Spec Points'),
      body('Total spec points = (Complexity x 0.4) + (AI factor x 0.3) + (Integration risk x 0.3), rounded to nearest integer. A typical 2-week sprint capacity is 15-25 spec points for a team of 4-5 developers.'),

      createCallout('Do not compare spec points to traditional story points. They measure different things. A "3-point spec" is not equivalent to a "3-point story." Recalibrate velocity baselines when adopting SDD.', 'Warning'),

      h2('6. Velocity Tracking'),
      createTable(
        ['Metric', 'What It Measures', 'Target Range', 'Review Cadence'],
        [
          ['Spec velocity', 'Spec points completed per sprint', 'Stable within 15% variance', 'Every sprint'],
          ['Spec-to-code time', 'Hours from spec approval to PR submitted', '4-16 hours per spec', 'Every sprint'],
          ['AI accuracy rate', 'Percentage of AI-generated code passing review without changes', '70-85%', 'Every sprint'],
          ['Spec revision rate', 'Number of spec changes after sprint commitment', '<2 revisions per spec', 'Every sprint'],
          ['Gate pass rate', 'Percentage of PRs passing all quality gates on first submission', '>80%', 'Monthly'],
          ['Cycle time', 'Days from spec creation to production deployment', '<5 days for 2-week sprint', 'Monthly']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Capacity Planning'),
      body('SDD changes capacity planning because AI acts as a force multiplier. A developer with AI assistance can produce 2-3x the implementation output per hour. However, spec writing, review, and testing still require human time.'),
      createTable(
        ['Activity', 'Traditional % of Sprint', 'SDD % of Sprint', 'Notes'],
        [
          ['Spec writing/review', '0%', '20%', 'New activity; replaces some design discussion'],
          ['Implementation', '50%', '25%', 'AI reduces manual coding time significantly'],
          ['Code review', '15%', '15%', '4-Lens review is structured but similar in total time'],
          ['Testing', '20%', '20%', 'Earlier start, same total effort'],
          ['Ceremonies', '10%', '15%', 'Spec Review adds 30 min; other ceremonies slightly shorter'],
          ['Buffer/slack', '5%', '5%', 'Always maintain buffer for unexpected issues']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Anti-Patterns'),
      createTable(
        ['Anti-Pattern', 'Symptom', 'Fix'],
        [
          ['Spec churning', 'Specs revised 3+ times during sprint', 'Enforce DoR gate; do not admit unready specs'],
          ['AI over-reliance', 'Developers skip spec review, trust AI output blindly', 'Mandatory 4-Lens review; AI audit lens catches blind trust'],
          ['Velocity inflation', 'Team claims higher velocity by counting incomplete specs', 'Only count specs that pass DoD; partial credit is not allowed'],
          ['Planning theater', 'Sprint planning becomes a formality; specs not actually reviewed', 'PO and Architect must sign off on each spec in planning'],
          ['Testing debt', 'QA starts late because specs are not ready', 'Spec Review ceremony must happen before planning']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('9. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relevance'],
        [
          ['Process & Ceremony Changes', 'B06-process-ceremony-changes', 'How each ceremony transforms under SDD'],
          ['DoR/DoD for SDD', 'B06-dor-dod-sdd', 'Quality gates that control sprint entry and exit'],
          ['Retrospective Template', 'B08-tpl-retro', 'Data-driven retro template for SDD teams'],
          ['Spec Quality Gates', 'B15-spec-quality-gates', 'Automated gates that validate spec completeness']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('This sprint model is a starting point. Teams should calibrate their velocity baselines over 3-4 sprints and adjust capacity percentages based on actual data. Use the retrospective template to track and refine.', 'Calibration Note'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B06-sprint-model-sdd.docx', buffer);
  console.log('Generated: content/sops/B06-sprint-model-sdd.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
