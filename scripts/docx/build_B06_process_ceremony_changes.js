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
  title: 'Process & Ceremony Changes for SDD',
  description: 'How Agile ceremonies change when adopting Specification-Driven Development.',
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
            new TextRun({ text: 'B06-PROC-CEREMONY', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B06-PROC-CEREMONY | Module 06: Process & Methodology Impact',
        'Process & Ceremony Changes for SDD',
        'How every Agile ceremony transforms when your team adopts Specification-Driven Development'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('Adopting Specification-Driven Development (SDD) changes how teams plan, collaborate, and deliver. This guide walks through every standard Agile ceremony and explains what shifts, what stays the same, and what new rituals appear. The goal is not to replace Agile but to sharpen it: specs replace ambiguity, AI accelerates execution, and quality gates move left.'),

      h2('2. Why Ceremonies Change'),
      body('In traditional Agile, ceremonies center on verbal communication and emergent design. SDD introduces written specifications as the primary artifact, which means conversations shift from "what should we build?" to "is this spec correct?" The result is shorter meetings, clearer acceptance criteria, and fewer mid-sprint surprises.'),
      createCallout('SDD does not replace Agile ceremonies. It gives them sharper inputs and clearer outputs. Every ceremony still happens; the content and focus change.', 'Key Principle'),

      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Ceremony-by-Ceremony Transformation'),

      h3('3.1 Sprint Planning'),
      createTable(
        ['Aspect', 'Before SDD', 'After SDD'],
        [
          ['Input', 'User stories with acceptance criteria', 'User stories with linked spec.md files'],
          ['Estimation', 'Story points based on team discussion', 'Story points informed by spec complexity and AI effort estimate'],
          ['Commitment', 'Team commits to stories', 'Team commits to specs; AI generates implementation plan'],
          ['Duration', '2-4 hours for a 2-week sprint', '1-2 hours (specs reduce ambiguity, fewer questions)'],
          ['Output', 'Sprint backlog with stories', 'Sprint backlog with stories, linked specs, and AI task breakdown'],
          ['Who speaks most', 'Product Owner describes intent', 'Developer walks through spec structure and flags gaps']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Daily Standup'),
      createTable(
        ['Aspect', 'Before SDD', 'After SDD'],
        [
          ['Format', 'What I did / will do / blockers', 'Spec status (drafting / implementing / reviewing) + blockers'],
          ['Duration', '15 minutes', '10 minutes (less ambiguity to discuss)'],
          ['Blocker type', 'Unclear requirements, waiting on decisions', 'Spec gaps, constitution conflicts, AI-generated code issues'],
          ['Visibility', 'Verbal updates only', 'Spec board shows status; standup confirms and flags']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.3 Backlog Refinement'),
      createTable(
        ['Aspect', 'Before SDD', 'After SDD'],
        [
          ['Activity', 'Discuss upcoming stories, add detail', 'Draft specs for upcoming stories; review spec completeness'],
          ['Output', 'Refined stories with updated acceptance criteria', 'Draft spec.md files attached to stories; DoR checklist applied'],
          ['AI role', 'None', 'AI generates initial spec draft from story description; team reviews'],
          ['Duration', '1 hour per week', '1-1.5 hours (spec drafting takes more upfront time but saves sprint time)'],
          ['Quality gate', 'PO approves story text', 'Spec passes DoR checklist before entering sprint']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.4 Sprint Review / Demo'),
      createTable(
        ['Aspect', 'Before SDD', 'After SDD'],
        [
          ['Demo source', 'Working software shown live', 'Working software shown live, traced back to spec'],
          ['Verification', 'PO accepts or rejects based on judgment', 'PO verifies against spec acceptance criteria and DoD checklist'],
          ['Stakeholder feedback', 'Free-form feedback captured as new stories', 'Feedback mapped to spec sections; delta specs created for changes'],
          ['Metrics shown', 'Velocity, burndown', 'Velocity, spec-to-code time, AI accuracy rate, quality gate pass rate']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.5 Sprint Retrospective'),
      createTable(
        ['Aspect', 'Before SDD', 'After SDD'],
        [
          ['Discussion topics', 'Process friction, team dynamics, tooling', 'Spec quality, AI effectiveness, ceremony efficiency, gate feedback'],
          ['Data inputs', 'Team feelings, velocity trend', 'Spec revision count, AI rework rate, gate failure rate, cycle time'],
          ['Action items', 'Process tweaks, team agreements', 'Spec template updates, constitution amendments, AI prompt improvements'],
          ['Facilitation', 'Scrum Master leads open discussion', 'Scrum Master uses SDD retro template (B08-tpl-retro) with data-driven prompts']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.6 New Ceremony: Spec Review'),
      createCallout('SDD introduces one new ceremony: the Spec Review. This is a 30-minute session where the team reviews draft specifications before they enter the sprint. It replaces ad-hoc "grooming" conversations and ensures specs meet the Definition of Ready.', 'New Ritual'),
      createTable(
        ['Attribute', 'Detail'],
        [
          ['Frequency', 'Once per sprint, after refinement and before planning'],
          ['Duration', '30 minutes'],
          ['Attendees', 'Developer (author), QA, Architect, PO'],
          ['Input', 'Draft spec.md files for next sprint candidates'],
          ['Process', 'Author walks through spec; QA checks testability; Architect checks constitution compliance; PO confirms intent'],
          ['Output', 'Approved specs marked "Ready"; rejected specs returned with comments'],
          ['Gate', 'Spec must pass DoR checklist to enter sprint']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Impact Summary'),
      createTable(
        ['Ceremony', 'Time Impact', 'Quality Impact', 'Key Shift'],
        [
          ['Sprint Planning', 'Shorter (30-50%)', 'Higher (specs reduce ambiguity)', 'From discussion to spec validation'],
          ['Daily Standup', 'Shorter (10-15 min)', 'Same', 'From verbal updates to spec status'],
          ['Refinement', 'Slightly longer', 'Much higher (specs drafted upfront)', 'From story discussion to spec drafting'],
          ['Sprint Review', 'Same duration', 'Higher (spec-traced verification)', 'From subjective to criteria-based acceptance'],
          ['Retrospective', 'Same duration', 'Higher (data-driven)', 'From feelings to metrics'],
          ['Spec Review (new)', '+30 min per sprint', 'High (quality gate)', 'New ceremony replacing ad-hoc grooming']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Transition Tips'),
      bodyBold('Start with refinement: ', 'Introduce spec drafting in refinement first. This is the lowest-risk ceremony to change and produces immediate quality improvements.'),
      bodyBold('Keep standups short: ', 'Resist the urge to discuss spec content in standup. Use a "spec board" (kanban with spec states) to make status visible without verbal overhead.'),
      bodyBold('Add Spec Review gradually: ', 'In the first 2-3 sprints, combine spec review with refinement. Separate it only once the team is comfortable with spec quality expectations.'),
      bodyBold('Use the retro template: ', 'The SDD retrospective template (B08-tpl-retro) includes data-driven prompts that help teams measure the impact of SDD adoption on their process.'),
      bodyBold('Coach, do not mandate: ', 'Scrum Masters should guide teams toward spec-first thinking rather than enforcing rigid ceremony scripts. Each team adapts at its own pace.'),

      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relevance'],
        [
          ['Sprint Model for SDD', 'B06-sprint-model-sdd', 'Detailed sprint structure and velocity model'],
          ['DoR/DoD for SDD', 'B06-dor-dod-sdd', 'Definition of Ready and Done checklists for specs'],
          ['Scrum Master Training', 'B07-training-scrum-master', 'How to facilitate SDD ceremonies'],
          ['Retrospective Template', 'B08-tpl-retro', 'Data-driven retro template for SDD teams']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('This document is part of Module 06: Process & Methodology Impact. It should be read alongside the Sprint Model and DoR/DoD guides for a complete picture of how SDD transforms your Agile practice.', 'Module Context'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B06-process-ceremony-changes.docx', buffer);
  console.log('Generated: content/sops/B06-process-ceremony-changes.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
