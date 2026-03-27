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
function bodyBold(l, t) { return new Paragraph({ children: [new TextRun({ text: l, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text: t, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'SDD Training Module — Product Owner',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B07-TRAIN-PM', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 07', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B07-TRAIN-PM | Module 07: Training & Enablement', 'SDD Training Module — Product Owner', 'How Product Owners prioritize, plan, and verify delivery in a Specification-Driven Development environment'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Training Overview'),
      body('This training module prepares Product Owners to lead teams using Specification-Driven Development. POs in SDD shift from managing story delivery to managing spec delivery. You will learn to prioritize specs, interpret SDD velocity metrics, verify deliverables against specifications, and use AI-acceleration data for roadmap planning. Estimated time: 3 hours self-paced.'),

      h2('2. Learning Objectives'),
      createTable(['#', 'Objective', 'Assessment'], [
        ['L1', 'Prioritize backlog items using spec complexity and AI-assist factor', 'Exercise: rank 5 backlog items using SDD criteria'],
        ['L2', 'Interpret SDD velocity metrics (spec points, AI accuracy, cycle time)', 'Quiz: analyze sample sprint dashboard'],
        ['L3', 'Verify sprint deliverables against spec acceptance criteria', 'Exercise: accept or reject 3 sample deliverables'],
        ['L4', 'Adjust roadmap planning based on AI-acceleration data', 'Exercise: re-forecast a 3-month roadmap using SDD velocity'],
        ['L5', 'Participate effectively in Spec Review and Sprint Review ceremonies', 'Observation: participate in simulated ceremonies']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. How the PO Role Changes'),
      createTable(['Dimension', 'Traditional PO', 'SDD PO'], [
        ['Backlog unit', 'User story', 'User story + linked spec.md'],
        ['Prioritization', 'Business value vs. effort', 'Business value vs. spec complexity vs. AI-assist factor'],
        ['Velocity reading', 'Story points per sprint', 'Spec points + AI accuracy rate + cycle time'],
        ['Acceptance', 'Demo looks correct', 'Demo matches spec acceptance criteria exactly'],
        ['Roadmap planning', 'Velocity-based forecasting', 'AI-adjusted forecasting (2-3x throughput on suitable work)'],
        ['Ceremony role', 'Sprint planning + review', 'Spec Review + sprint planning + review'],
        ['Scope control', 'Story grooming', 'Spec boundary enforcement (out-of-scope section)']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.1 The PO in Spec Review'),
      createCallout('In Spec Review, the PO validates that the spec captures stakeholder intent. You do not review technical details (that is the Architect and QA role). Your focus: "Does this spec, if implemented perfectly, solve the business problem?" If the answer is no, the spec goes back for revision.', 'PO Focus'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Prioritization in SDD'),
      h3('4.1 The SDD Prioritization Matrix'),
      body('SDD adds a new dimension to prioritization: the AI-assist factor. Some work is highly suitable for AI generation (CRUD operations, standard patterns), while other work requires mostly manual effort (novel algorithms, complex integrations). POs must factor this into capacity planning.'),
      createTable(['Priority Factor', 'Weight', 'High Value', 'Low Value'], [
        ['Business value', '40%', 'Revenue impact, user demand, compliance', 'Nice-to-have, internal tooling'],
        ['Spec complexity', '30%', 'Simple spec, clear patterns, few dependencies', 'Complex spec, new architecture, many integrations'],
        ['AI-assist factor', '20%', 'AI can generate 80%+ of code (standard patterns)', 'AI generates <50% (novel work)'],
        ['Risk', '10%', 'Low integration risk, well-understood domain', 'High risk, unknown dependencies']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Roadmap Impact'),
      body('AI acceleration means the team can deliver 2-3x more standard work per sprint. This affects roadmap planning:'),
      createTable(['Work Type', 'Traditional Velocity', 'SDD Velocity', 'Planning Impact'], [
        ['CRUD / standard patterns', '5 stories/sprint', '12-15 specs/sprint', 'Schedule these first; highest AI ROI'],
        ['Integration work', '3 stories/sprint', '4-5 specs/sprint', 'Moderate AI assist; plan normally'],
        ['Novel / complex', '2 stories/sprint', '2-3 specs/sprint', 'Minimal AI assist; plan conservatively'],
        ['Infrastructure', '2 stories/sprint', '3-4 specs/sprint', 'Template-driven; moderate AI assist']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. SDD Metrics for Product Owners'),
      createTable(['Metric', 'What It Tells You', 'Healthy Range', 'Action if Outside Range'], [
        ['Spec velocity', 'Team throughput in spec points', 'Stable within 15%', 'Investigate spec quality or team impediments'],
        ['AI accuracy rate', 'How much AI output passes review', '70-85%', 'Below 70%: specs may be too vague'],
        ['Spec-to-code time', 'Speed from spec approval to PR', '4-16 hours', 'Above 16h: specs may be too complex'],
        ['Spec revision rate', 'Spec changes after sprint start', '<2 per spec', 'Above 2: DoR enforcement may be weak'],
        ['Gate pass rate', 'PRs passing all gates first time', '>80%', 'Below 80%: quality or spec issues']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Accepting Deliverables'),
      body('In SDD, acceptance is criteria-based, not impression-based. The PO verifies each spec acceptance criterion against the delivered output:'),
      createTable(['Step', 'Action', 'Decision'], [
        ['1', 'Review the spec acceptance criteria list', 'Ensure you understand each criterion'],
        ['2', 'Watch the demo or test the delivered feature', 'Map each demo element to a criterion'],
        ['3', 'Check every criterion: met or not met', 'All met = Accept; any not met = Reject with specific feedback'],
        ['4', 'Verify out-of-scope items were NOT implemented', 'Extra scope = discuss; may need to be removed'],
        ['5', 'Record acceptance decision with criterion-level results', 'Data feeds into sprint metrics']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Hands-On Exercises'),
      createTable(['Exercise', 'Duration', 'What You Do', 'Success Criteria'], [
        ['Prioritize backlog', '30 min', 'Rank 5 items using SDD prioritization matrix', 'Ranking matches reference answer'],
        ['Read SDD dashboard', '30 min', 'Interpret 3 sprint dashboards and identify issues', 'Correctly identify all issues'],
        ['Accept/reject deliverables', '45 min', 'Review 3 deliverables against specs', 'Correct accept/reject for each'],
        ['Reforecast roadmap', '45 min', 'Adjust 3-month plan using SDD velocity data', 'Realistic forecast with AI adjustment']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['BA Training', 'B07-training-ba', 'How BAs write spec-ready requirements'],
        ['Sprint Model for SDD', 'B06-sprint-model-sdd', 'Sprint structure and velocity tracking'],
        ['SpecKit Workflow', 'B15-speckit-workflow', 'How specs flow through the development pipeline']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Your role is to maximize business value delivered per sprint. SDD gives you a new lever: AI-acceleration. Use it strategically by sequencing high-AI-assist work to demonstrate velocity early, then tackle complex work with earned credibility.', 'PO Strategy'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/training/B07-training-pm.docx', buffer);
  console.log('Generated: content/training/B07-training-pm.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
