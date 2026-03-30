const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B'; const WHITE = 'FFFFFF';
const PAGE_WIDTH = 9360; const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH], rows: [new TableRow({ children: [new TableCell({
    shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
    margins: { top: 100, bottom: 100, left: 200, right: 200 }, children
  })] })] });
}

function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const headerRow = new TableRow({ children: headers.map(h => new TableCell({
    shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) });
  const dataRows = rows.map((row, idx) => new TableRow({ children: row.map(cell => new TableCell({
    shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
    borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: headers.map(() => colWidth), rows: [headerRow, ...dataRows] });
}

function createCoverBlock(docId, title, subtitle) {
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH], rows: [new TableRow({ children: [new TableCell({
    shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
    borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
    margins: { top: 400, bottom: 400, left: 300, right: 300 },
    children: [
      new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
      new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
      new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
    ]
  })] })] });
}

function h2(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function bodyBold(label, text) { return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'KPI Definitions & Measurement Guide',
  description: 'Complete KPI catalog for measuring SDD adoption effectiveness across velocity, quality, developer experience, and adoption dimensions.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B14-KPI', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 14', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B14-KPI | Module 14: KPIs & Measurement', 'KPI Definitions & Measurement Guide', 'Complete KPI catalog with definitions, formulas, data sources, targets, and baselines for SDD measurement'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('This document defines the key performance indicators (KPIs) used to measure the effectiveness of SDD adoption. KPIs are organized into four categories: Velocity, Quality, Developer Experience (DX), and Adoption. Each KPI includes a precise definition, calculation formula, data source, measurement cadence, target, and baseline guidance.'),
      createCallout('Measure what matters, not what is easy. A small number of well-tracked KPIs is more valuable than a dashboard full of vanity metrics. Start with 5-7 KPIs and expand only when the initial set is stable and actionable.', 'Measurement Philosophy'),

      h2('2. KPI Categories Overview'),
      createTable(
        ['Category', 'What It Measures', 'Key Question', 'KPI Count'],
        [
          ['Velocity', 'Delivery speed and predictability', 'Are teams delivering faster and more predictably with SDD?', '4'],
          ['Quality', 'Defect rates and code quality', 'Is SDD reducing defects and improving code quality?', '4'],
          ['Developer Experience', 'Developer satisfaction and productivity perception', 'Do developers find SDD valuable and not burdensome?', '3'],
          ['Adoption', 'SDD usage and compliance rates', 'Are teams actually using SDD consistently?', '4'],
          ['AI Effectiveness', 'AI tool value in the SDD workflow', 'Is AI assistance helping or hindering?', '3']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Velocity KPIs'),
      h3('KPI-V1: Spec-to-Code Cycle Time'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Time from spec approval to first PR submission for that story'],
          ['Formula', 'PR Submitted Timestamp - Spec Approved Timestamp (in hours)'],
          ['Data Source', 'Jira/Azure DevOps + Git PR timestamps'],
          ['Cadence', 'Per sprint (averaged across stories)'],
          ['Target', 'Within 20% of pre-SDD baseline by sprint 4; 15% improvement by sprint 8'],
          ['Baseline', 'Measure for 2 sprints before pilot begins']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-V2: Sprint Commitment Accuracy'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Percentage of committed story points delivered within the sprint'],
          ['Formula', '(Delivered Story Points / Committed Story Points) x 100%'],
          ['Data Source', 'Sprint planning and review data'],
          ['Cadence', 'Per sprint'],
          ['Target', '85% accuracy (up from typical 65-75% baseline)'],
          ['Baseline', 'Average of last 6 sprints before pilot']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-V3: PR Review Cycle Time'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Time from PR submission to final approval'],
          ['Formula', 'PR Approved Timestamp - PR Submitted Timestamp (in hours)'],
          ['Data Source', 'Git platform analytics'],
          ['Cadence', 'Weekly (rolling average)'],
          ['Target', '25% reduction from baseline'],
          ['Baseline', 'Average PR review time over last 30 days before pilot']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-V4: PR Revision Rounds'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Number of review-revise cycles before a PR is approved'],
          ['Formula', 'Count of review rounds (request changes events) per PR'],
          ['Data Source', 'Git platform PR history'],
          ['Cadence', 'Weekly (rolling average)'],
          ['Target', 'Average < 1.5 rounds (down from typical 2.5-3)'],
          ['Baseline', 'Average revision rounds over last 30 days']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Quality KPIs'),
      h3('KPI-Q1: Defect Escape Rate'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Number of defects found in production per release'],
          ['Formula', 'Production defects reported within 14 days of release / Total stories in release'],
          ['Data Source', 'Bug tracking system + release notes'],
          ['Cadence', 'Per release'],
          ['Target', '30-40% reduction from baseline'],
          ['Baseline', 'Average defect escape rate over last 3 releases']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-Q2: Spec Quality Score'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Quality rating of specifications based on completeness and clarity'],
          ['Formula', 'Weighted score across: completeness (30%), clarity (25%), testability (25%), AI-readiness (20%)'],
          ['Data Source', 'Spec review checklist scores'],
          ['Cadence', 'Per spec (aggregated monthly)'],
          ['Target', 'Average score > 80% by month 3'],
          ['Baseline', 'First month scores establish baseline']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-Q3: Rework Rate'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Percentage of sprint capacity spent on rework (bugs, scope changes, misunderstandings)'],
          ['Formula', '(Rework Story Points / Total Story Points) x 100%'],
          ['Data Source', 'Sprint data with rework tagging'],
          ['Cadence', 'Per sprint'],
          ['Target', '< 10% (down from typical 20-30%)'],
          ['Baseline', 'Average rework rate over last 6 sprints']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-Q4: Test Coverage from Specs'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Percentage of spec acceptance criteria that have corresponding automated tests'],
          ['Formula', '(Acceptance criteria with automated tests / Total acceptance criteria) x 100%'],
          ['Data Source', 'Test management system + spec review'],
          ['Cadence', 'Per sprint'],
          ['Target', '> 90% coverage of spec acceptance criteria'],
          ['Baseline', 'Measure from sprint 1 of pilot']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Developer Experience KPIs'),
      h3('KPI-DX1: Developer Satisfaction (NPS)'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Net Promoter Score for SDD workflow satisfaction'],
          ['Formula', '% Promoters (9-10) - % Detractors (0-6) on "Would you recommend SDD to a colleague?"'],
          ['Data Source', 'Anonymous quarterly survey'],
          ['Cadence', 'Quarterly'],
          ['Target', 'NPS > 30 by quarter 2; NPS > 50 by quarter 4'],
          ['Baseline', 'First survey establishes baseline']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-DX2: Spec Writing Time'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Average time developers spend writing a spec for a standard feature story'],
          ['Formula', 'Self-reported time per spec (validated by coach observation)'],
          ['Data Source', 'Developer time logs or sprint retrospective data'],
          ['Cadence', 'Monthly'],
          ['Target', '30-45 minutes for standard stories; decreasing over time'],
          ['Baseline', 'First month average']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-DX3: Workflow Friction Score'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Developer-reported friction points in the SDD workflow (1=frictionless, 5=painful)'],
          ['Formula', 'Average score across: tooling ease, template clarity, review speed, AI helpfulness'],
          ['Data Source', 'Monthly pulse survey (4 questions)'],
          ['Cadence', 'Monthly'],
          ['Target', 'Average < 2.0 by month 3'],
          ['Baseline', 'First month survey']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Adoption KPIs'),
      h3('KPI-A1: Spec Coverage Rate'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Percentage of stories that have an approved spec before development begins'],
          ['Formula', '(Stories with approved spec / Total stories in sprint) x 100%'],
          ['Data Source', 'Sprint data + spec repository'],
          ['Cadence', 'Per sprint'],
          ['Target', '> 90% by sprint 4; 100% by sprint 8'],
          ['Baseline', '0% (pre-SDD)']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-A2: Teams on SDD'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Number and percentage of engineering teams actively using SDD'],
          ['Formula', '(Teams with > 80% spec coverage / Total teams) x 100%'],
          ['Data Source', 'Adoption tracking dashboard'],
          ['Cadence', 'Monthly'],
          ['Target', '100% by month 12'],
          ['Baseline', '0 teams (pre-pilot)']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. AI-Specific KPIs'),
      h3('KPI-AI1: AI Suggestion Acceptance Rate'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Percentage of AI-generated spec or code suggestions accepted by the developer'],
          ['Formula', '(Accepted suggestions / Total suggestions) x 100%'],
          ['Data Source', 'AI tool telemetry or manual logging'],
          ['Cadence', 'Weekly'],
          ['Target', '> 60% acceptance rate'],
          ['Baseline', 'First 2 weeks of AI tool usage']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('KPI-AI2: AI-Generated Code Defect Rate'),
      createTable(
        ['Attribute', 'Value'],
        [
          ['Definition', 'Defect rate in AI-generated code vs. human-written code'],
          ['Formula', '(Defects in AI code / Lines of AI code) vs. (Defects in human code / Lines of human code)'],
          ['Data Source', 'Code annotation + defect tracking'],
          ['Cadence', 'Monthly'],
          ['Target', 'AI code defect rate equal to or lower than human code'],
          ['Baseline', 'First month of tracked data']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Start collecting baseline data at least 2 sprints before the pilot begins. Without baselines, you cannot demonstrate improvement. The baseline collection period is not optional.', 'Critical: Baselines First'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/kpis/B14-kpi-definitions.docx', buffer);
  console.log('Generated: content/kpis/B14-kpi-definitions.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
