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
  title: 'SDD Cost & Investment Framework',
  description: 'Comprehensive cost framework for SDD adoption including investment categories, ROI methodology, and TCO model.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B13-COST', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 13', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B13-COST | Module 13: Cost Framework', 'SDD Cost & Investment Framework', 'Investment categories, ROI methodology, break-even analysis, and total cost of ownership for SDD adoption'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Purpose'),
      body('This framework provides engineering managers and product owners with a structured approach to quantifying the costs and returns of SDD adoption. It defines investment categories, establishes an ROI calculation methodology, models the cost of inaction, and provides budget templates for planning conversations with finance and executive leadership.'),

      h2('2. Investment Categories'),
      h3('2.1 One-Time Investments'),
      createTable(
        ['Category', 'Description', 'Estimate Range', 'Notes'],
        [
          ['Training Development', 'Creating SDD curriculum, materials, and exercises', '$15,000-30,000', 'One-time; reusable across all waves'],
          ['Tooling Setup', 'SpecKit deployment, CI/CD integration, template creation', '$5,000-15,000', 'Engineering time + infrastructure'],
          ['Pilot Productivity Dip', 'Reduced output during first 2-3 sprints per team', '$20,000-40,000', 'Per team; recovered by sprint 4'],
          ['Process Documentation', 'SOPs, standards, governance docs, portal content', '$10,000-20,000', 'One-time authoring effort'],
          ['Change Management', 'Communications plan, stakeholder engagement, resistance handling', '$5,000-10,000', 'Internal effort, primarily EM time']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('2.2 Ongoing Investments'),
      createTable(
        ['Category', 'Description', 'Monthly Cost', 'Scales With'],
        [
          ['AI Service Costs', 'LLM API usage for spec generation and code assistance', '$1,000-5,000', 'Number of active developers'],
          ['SpecKit Licenses', 'Per-seat or enterprise tooling licenses', '$500-2,000', 'Number of licensed users'],
          ['Coaching Time', 'Internal coaches supporting new teams (first 6 months per team)', '$8,000-15,000', 'Number of teams in active adoption'],
          ['CoP Operations', 'Community of Practice meetings, knowledge sharing activities', '$2,000-4,000', 'Org size (modest increase)'],
          ['Maintenance', 'Template updates, standard revisions, tool upgrades', '$1,000-3,000', 'Content volume (stable after year 1)']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. ROI Methodology'),
      body('Calculate ROI using the following formula, applied on a rolling 12-month basis:'),
      createCallout('ROI = (Annual Benefits - Annual Costs) / Total Investment x 100%\n\nWhere:\n  Annual Benefits = Defect Savings + Rework Savings + Onboarding Savings + Incident Savings\n  Annual Costs = Ongoing monthly costs x 12\n  Total Investment = One-time costs + First-year ongoing costs', 'ROI Formula'),

      h3('3.1 Benefit Calculation Methods'),
      createTable(
        ['Benefit', 'Calculation', 'Data Source', 'Confidence'],
        [
          ['Defect Reduction', '(Baseline defects - Post-SDD defects) x Avg cost per defect', 'Bug tracker, incident management', 'High (directly measurable)'],
          ['Rework Reduction', 'Hours of rework saved x Fully-loaded hourly rate', 'Sprint retrospective data, Jira rework tags', 'Medium (requires tagging discipline)'],
          ['Onboarding Acceleration', 'Days saved per new hire x Daily rate x New hires per year', 'HR data, manager estimates', 'Medium (subjective assessment)'],
          ['Incident Reduction', '(Baseline incidents - Post-SDD incidents) x Avg incident cost', 'Incident management system', 'High (directly measurable)'],
          ['Velocity Improvement', 'Additional story points delivered x Value per story point', 'Sprint data', 'Low (many confounding factors)']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Cost of Inaction'),
      body('Not adopting SDD has real, quantifiable costs that grow over time:'),
      createTable(
        ['Cost Category', 'Annual Impact (50-person org)', 'Trend'],
        [
          ['Defect Costs', '$400,000-600,000 in production defect remediation', 'Increasing as system complexity grows'],
          ['Rework Costs', '$500,000-800,000 in sprint rework and scope churn', 'Stable but high'],
          ['Onboarding Costs', '$200,000-300,000 in slow new-hire ramp-up', 'Increasing with turnover'],
          ['AI Waste', '$100,000-200,000 in unproductive AI tool usage', 'Increasing as AI adoption grows without structure'],
          ['Knowledge Loss', '$150,000-250,000 in lost productivity when key engineers leave', 'Increasing with tenure-based risk'],
          ['Total Cost of Inaction', '$1,350,000-2,150,000 per year', 'Growing 10-15% annually']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),
      createCallout('The cost of inaction exceeds the cost of adoption by 3-5x in the first year and grows wider every subsequent year. Delaying adoption does not save money; it accumulates technical and organizational debt.', 'Key Finding'),

      h2('5. Break-Even Timeline'),
      createTable(
        ['Scenario', 'Break-Even Point', 'Assumptions'],
        [
          ['Conservative', '6 months from pilot start', '20% defect reduction, 15% rework reduction, 25% onboarding improvement'],
          ['Moderate', '4 months from pilot start', '30% defect reduction, 25% rework reduction, 40% onboarding improvement'],
          ['Optimistic', '3 months from pilot start', '40% defect reduction, 30% rework reduction, 50% onboarding improvement']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Budget Template'),
      body('Use this template for budget planning conversations:'),
      createTable(
        ['Line Item', 'Q1', 'Q2', 'Q3', 'Q4', 'Annual'],
        [
          ['Training (one-time)', '$25,000', '$0', '$0', '$0', '$25,000'],
          ['Tooling setup (one-time)', '$10,000', '$0', '$0', '$0', '$10,000'],
          ['AI Services', '$3,000', '$6,000', '$12,000', '$15,000', '$36,000'],
          ['SpecKit Licenses', '$1,500', '$3,000', '$6,000', '$6,000', '$16,500'],
          ['Coaching (internal)', '$15,000', '$15,000', '$10,000', '$5,000', '$45,000'],
          ['Productivity dip', '$40,000', '$20,000', '$0', '$0', '$60,000'],
          ['Total Investment', '$94,500', '$44,000', '$28,000', '$26,000', '$192,500'],
          ['Expected Returns', '$0', '$45,000', '$135,000', '$180,000', '$360,000'],
          ['Net', '-$94,500', '$1,000', '$107,000', '$154,000', '$167,500']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Total Cost of Ownership (TCO) Model'),
      body('The 3-year TCO model shows the full lifecycle cost of SDD adoption:'),
      createTable(
        ['Category', 'Year 1', 'Year 2', 'Year 3', '3-Year Total'],
        [
          ['One-Time Investments', '$95,000', '$0', '$0', '$95,000'],
          ['Ongoing Costs', '$150,000', '$120,000', '$100,000', '$370,000'],
          ['Total Cost', '$245,000', '$120,000', '$100,000', '$465,000'],
          ['Total Benefits', '$360,000', '$720,000', '$900,000', '$1,980,000'],
          ['Net Benefit', '$115,000', '$600,000', '$800,000', '$1,515,000'],
          ['Cumulative ROI', '47%', '291%', '426%', '326%']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('These estimates are based on a 50-person engineering organization with $100/hour fully-loaded cost. Scale linearly for different org sizes. Adjust cost-per-defect and incident cost based on your actual data.', 'Calibration Note'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/cost/B13-cost-framework.docx', buffer);
  console.log('Generated: content/cost/B13-cost-framework.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
