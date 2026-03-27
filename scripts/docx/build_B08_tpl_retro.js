const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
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

function placeholder(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_600, italics: true })],
    spacing: { after: 120 }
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
  title: 'Retrospective Template',
  description: 'Reusable sprint retrospective template with AI-era retro prompts for SDD teams.',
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
            new TextRun({ text: 'B08-TPL-RETRO', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 2 | Module 08', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B08-TPL-RETRO | Module 08: Templates & SOPs',
        'Sprint Retrospective Template',
        'Reusable template for SDD-era sprint retrospectives with AI-specific reflection prompts'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('This is a reusable template. Fill in the [PLACEHOLDER] fields for each retrospective. Grey italic text provides instructions and should be removed from the final document.', 'Usage Instructions'),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 1: Sprint Info
      h2('1. Sprint Information'),
      createTable(
        ['Field', 'Value'],
        [
          ['Sprint Name', '[SPRINT_NAME — e.g., Sprint 14]'],
          ['Sprint Dates', '[START_DATE] to [END_DATE]'],
          ['Team', '[TEAM_NAME]'],
          ['Scrum Master', '[SCRUM_MASTER_NAME]'],
          ['Sprint Goal', '[SPRINT_GOAL — the primary objective for this sprint]'],
          ['Sprint Outcome', '[ACHIEVED / PARTIALLY_ACHIEVED / NOT_ACHIEVED]'],
          ['Participants', '[LIST_OF_ATTENDEES]'],
          ['Date of Retro', '[RETRO_DATE]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 2: What Went Well
      h2('2. What Went Well'),
      placeholder('[Instructions: List things that worked well during the sprint. Focus on process, collaboration, tooling, and outcomes. Each item should include who raised it.]'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['#', 'What Went Well', 'Raised By', 'Category'],
        [
          ['1', '[ITEM — e.g., Spec quality was high; zero rework on feature X]', '[NAME]', '[process / tooling / collaboration / delivery]'],
          ['2', '[ITEM]', '[NAME]', '[category]'],
          ['3', '[ITEM]', '[NAME]', '[category]'],
          ['4', '[ITEM]', '[NAME]', '[category]'],
          ['5', '[ITEM]', '[NAME]', '[category]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 3: What Didn't Go Well
      h2('3. What Didn\'t Go Well'),
      placeholder('[Instructions: List things that caused friction, delays, or quality issues. Be specific about the impact. This is a blameless exercise — focus on systems and processes, not individuals.]'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['#', 'What Didn\'t Go Well', 'Raised By', 'Impact'],
        [
          ['1', '[ITEM — e.g., CI pipeline was flaky; 3 hours lost to false failures]', '[NAME]', '[high / medium / low]'],
          ['2', '[ITEM]', '[NAME]', '[impact]'],
          ['3', '[ITEM]', '[NAME]', '[impact]'],
          ['4', '[ITEM]', '[NAME]', '[impact]'],
          ['5', '[ITEM]', '[NAME]', '[impact]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 4: Action Items
      h2('4. Action Items'),
      placeholder('[Instructions: Convert the top 3-5 issues from Section 3 into concrete, assignable action items with deadlines. Each action must have a single owner.]'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['#', 'Action Item', 'Owner', 'Deadline', 'Status'],
        [
          ['1', '[ACTION — e.g., Add retry logic to flaky CI test stage]', '[OWNER_NAME]', '[DATE]', '[ ] Not Started'],
          ['2', '[ACTION]', '[OWNER]', '[DATE]', '[ ] Not Started'],
          ['3', '[ACTION]', '[OWNER]', '[DATE]', '[ ] Not Started'],
          ['4', '[ACTION]', '[OWNER]', '[DATE]', '[ ] Not Started'],
          ['5', '[ACTION]', '[OWNER]', '[DATE]', '[ ] Not Started']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 5: AI-Era Retro Prompts
      h2('5. AI-Era Retrospective Prompts'),
      body('These prompts address SDD-specific and AI-tooling topics that traditional retrospectives miss. Discuss at least 3 of these prompts each sprint.'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('5.1 Spec Quality'),
      createTable(
        ['Prompt', 'Team Response'],
        [
          ['Did any specs require significant rework after the /specify command?', '[RESPONSE]'],
          ['Were there specs that passed quality gates but still caused implementation confusion?', '[RESPONSE]'],
          ['What spec sections were most useful during implementation? Which were ignored?', '[RESPONSE]'],
          ['Did we discover missing edge cases during coding that should have been in the spec?', '[RESPONSE]']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('5.2 AI Tool Effectiveness'),
      createTable(
        ['Prompt', 'Team Response'],
        [
          ['Which AI tools saved the most time this sprint? How much time (estimate)?', '[RESPONSE]'],
          ['Were there tasks where AI tools slowed us down or produced unusable output?', '[RESPONSE]'],
          ['Did we use AI tools for tasks they are not suited for? Which ones?', '[RESPONSE]'],
          ['What new AI tool capabilities should we explore next sprint?', '[RESPONSE]']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('5.3 Hallucination Incidents'),
      createTable(
        ['Prompt', 'Team Response'],
        [
          ['Did AI-generated code reference APIs, libraries, or methods that do not exist?', '[RESPONSE]'],
          ['Were hallucinations caught during PR review or did any reach production?', '[RESPONSE]'],
          ['What patterns of hallucination did we observe (e.g., outdated API versions, invented functions)?', '[RESPONSE]'],
          ['Do we need to update our PR review checklist to catch these patterns?', '[RESPONSE]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 6: Metrics Snapshot
      h2('6. Sprint Metrics Snapshot'),
      placeholder('[Instructions: Fill in the metrics below from your sprint tracking tool and CI dashboard. These provide objective data to complement the qualitative feedback above.]'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['Metric', 'This Sprint', 'Previous Sprint', 'Trend'],
        [
          ['Story points committed', '[VALUE]', '[VALUE]', '[UP / DOWN / STABLE]'],
          ['Story points delivered', '[VALUE]', '[VALUE]', '[trend]'],
          ['Velocity (% committed vs delivered)', '[VALUE]%', '[VALUE]%', '[trend]'],
          ['Specs created', '[VALUE]', '[VALUE]', '[trend]'],
          ['Spec quality gate pass rate', '[VALUE]%', '[VALUE]%', '[trend]'],
          ['PRs merged', '[VALUE]', '[VALUE]', '[trend]'],
          ['PR review turnaround (avg hours)', '[VALUE]', '[VALUE]', '[trend]'],
          ['CI pipeline pass rate', '[VALUE]%', '[VALUE]%', '[trend]'],
          ['Bugs found in production', '[VALUE]', '[VALUE]', '[trend]'],
          ['AI-generated code ratio (%)', '[VALUE]%', '[VALUE]%', '[trend]'],
          ['Incidents (P1-P4)', '[VALUE]', '[VALUE]', '[trend]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // Section 7: Previous Action Items Review
      h2('7. Previous Sprint Action Items Review'),
      placeholder('[Instructions: Review action items from the previous retrospective. Mark each as completed, in progress, or not started. Carry forward incomplete items.]'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['#', 'Action Item (from previous retro)', 'Owner', 'Status'],
        [
          ['1', '[PREVIOUS_ACTION]', '[OWNER]', '[COMPLETED / IN_PROGRESS / NOT_STARTED]'],
          ['2', '[PREVIOUS_ACTION]', '[OWNER]', '[status]'],
          ['3', '[PREVIOUS_ACTION]', '[OWNER]', '[status]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Save this completed retrospective in the project repository under docs/retros/[SPRINT_NAME]-retro.md. Action items must also be created as tickets in the project tracking tool.', 'Filing Instructions'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B08-tpl-retro.docx', buffer);
  console.log('Generated: content/sops/B08-tpl-retro.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
