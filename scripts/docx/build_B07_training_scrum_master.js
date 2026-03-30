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
  creator: 'Platform Engineering', title: 'SDD Training Module — Scrum Master',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B07-TRAIN-SM', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 07', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B07-TRAIN-SM | Module 07: Training & Enablement', 'SDD Training Module — Scrum Master', 'How Scrum Masters facilitate SDD ceremonies, enforce quality gates, and coach teams through the SDD transition'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Training Overview'),
      body('This training module prepares Scrum Masters to facilitate teams using Specification-Driven Development. Your role shifts from process facilitator to quality gate guardian and SDD coach. You will learn to facilitate the new Spec Review ceremony, enforce DoR/DoD gates, use SDD metrics for coaching conversations, and guide teams through the transition. Estimated time: 4 hours self-paced.'),

      h2('2. Learning Objectives'),
      createTable(['#', 'Objective', 'Assessment'], [
        ['L1', 'Facilitate the Spec Review ceremony effectively', 'Role-play: lead a Spec Review for 3 sample specs'],
        ['L2', 'Enforce DoR/DoD gates without creating bottlenecks', 'Scenario: handle 3 situations where gates are challenged'],
        ['L3', 'Use SDD metrics for coaching conversations', 'Exercise: analyze dashboard and identify coaching opportunities'],
        ['L4', 'Guide the team through SDD adoption phases', 'Exercise: create a 3-sprint adoption plan'],
        ['L5', 'Facilitate SDD-specific retrospectives using data', 'Role-play: run a retro using the SDD retro template'],
        ['L6', 'Manage resistance and common objections to SDD', 'Scenario: respond to 5 common objections']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. How the Scrum Master Role Changes'),
      createTable(['Dimension', 'Traditional SM', 'SDD SM'], [
        ['Primary function', 'Process facilitator', 'Quality gate guardian + SDD coach'],
        ['Key ceremony', 'Sprint planning, retro', 'Spec Review (new) + adapted planning + data-driven retro'],
        ['DoR enforcement', 'Checks story has acceptance criteria', 'Checks spec passes 10-point DoR checklist + constitution compliance'],
        ['DoD enforcement', 'Checks code is tested and reviewed', 'Checks 4-Lens review passed + AI audit clean + spec updated'],
        ['Metrics focus', 'Velocity, burndown', 'Spec velocity, AI accuracy, gate pass rate, cycle time'],
        ['Coaching topics', 'Agile practices, collaboration', 'Spec quality, AI tool usage, ceremony efficiency'],
        ['Impediment types', 'Blockers, dependencies', 'Spec gaps, constitution conflicts, AI tooling issues, gate failures']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Facilitating Spec Review'),
      h3('4.1 Ceremony Structure'),
      createTable(['Phase', 'Duration', 'Activity', 'Your Role'], [
        ['Opening', '2 min', 'State purpose: validate specs for next sprint', 'Set the tone; remind team of DoR criteria'],
        ['Spec walkthrough', '8 min per spec', 'Developer presents spec; team reviews', 'Timebox each spec; ensure all reviewers speak'],
        ['QA testability check', '3 min per spec', 'QA confirms acceptance criteria are testable', 'Ensure QA has reviewed; mediate if disagreement'],
        ['Architect compliance', '3 min per spec', 'Architect checks constitution compliance', 'Ensure all constitution levels checked'],
        ['PO intent validation', '2 min per spec', 'PO confirms spec matches business intent', 'Ensure PO is engaged; flag silent approval'],
        ['Decision', '2 min per spec', 'Ready / Not Ready / Conditional', 'Record decision; assign follow-up for Not Ready specs'],
        ['Closing', '3 min', 'Summarize decisions; confirm planning readiness', 'Update spec board with status']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Spec Review is your most important ceremony. It is where quality enters the sprint. A well-facilitated Spec Review prevents 80% of mid-sprint problems. Guard this ceremony fiercely.', 'SM Priority'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Enforcing Quality Gates'),
      h3('5.1 DoR Enforcement'),
      body('You are the final checkpoint before a spec enters the sprint. Your job is not to validate technical content (that is the Architect and QA role) but to ensure the process was followed:'),
      createTable(['Check', 'What You Verify', 'If It Fails'], [
        ['Spec Review happened', 'Spec was presented and discussed in ceremony', 'Spec cannot enter sprint; schedule ad-hoc review'],
        ['All reviewers spoke', 'QA, Architect, PO all provided input', 'Send back for missing review; do not accept silent approval'],
        ['No open comments', 'All spec comments are resolved', 'Spec stays in backlog until comments resolved'],
        ['Estimate assigned', 'Spec points are assigned by team', 'Quick estimation in planning; do not skip'],
        ['DoR checklist complete', 'All 10 Hard Gate criteria checked', 'Reject spec; cite specific failing criterion']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 Handling Pushback'),
      createTable(['Objection', 'Response', 'Principle'], [
        ['"We do not have time for Spec Review"', '"Spec Review saves 3-5x the time it costs by preventing mid-sprint rework"', 'Prevention over correction'],
        ['"This spec is almost ready, let it in"', '"Almost ready means not ready. Which DoR criterion is failing?"', 'Binary gates; no partial credit'],
        ['"The AI will figure it out"', '"AI needs clear specs. Garbage in, garbage out."', 'Spec quality determines output quality'],
        ['"DoR is slowing us down"', '"Track rework hours. Compare sprints with strong DoR vs. weak DoR."', 'Data over feelings'],
        ['"We used to ship faster before SDD"', '"We shipped faster but with more bugs and rework. Check the cycle time."', 'End-to-end efficiency, not just coding speed']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. SDD Metrics for Coaching'),
      createTable(['Metric', 'Coaching Opportunity', 'Conversation Starter'], [
        ['Spec velocity declining', 'Team may be taking on too-complex specs', '"What made these specs harder than last sprint?"'],
        ['AI accuracy below 70%', 'Specs may lack sufficient detail', '"Which specs had the most AI rework? What was missing?"'],
        ['Spec revision rate > 2', 'DoR may not be enforced strictly enough', '"What changed in these specs after sprint started? Could we have caught it earlier?"'],
        ['Gate pass rate below 80%', 'Code quality or review thoroughness issue', '"What types of gate failures are we seeing? Is there a pattern?"'],
        ['Cycle time increasing', 'Bottleneck somewhere in the pipeline', '"Where are specs spending the most time? Spec writing? Review? Testing?"']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Guiding SDD Adoption'),
      h3('7.1 Three-Phase Adoption Plan'),
      createTable(['Phase', 'Duration', 'Focus', 'SM Actions'], [
        ['Phase 1: Learning', 'Sprints 1-2', 'Team learns spec writing and AI tools', 'Run training sessions; pair developers; expect lower velocity'],
        ['Phase 2: Practicing', 'Sprints 3-5', 'Team builds muscle memory; ceremonies stabilize', 'Enforce gates consistently; track metrics; celebrate improvements'],
        ['Phase 3: Optimizing', 'Sprint 6+', 'Team self-manages; focus on efficiency', 'Coach from data; reduce facilitation overhead; share learnings']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Hands-On Exercises'),
      createTable(['Exercise', 'Duration', 'What You Do', 'Success Criteria'], [
        ['Facilitate Spec Review', '45 min', 'Lead a mock Spec Review for 3 specs', 'Correct Ready/Not-Ready for each; timeboxed'],
        ['Handle gate pushback', '30 min', 'Respond to 5 simulated objections', 'Responses are principled and data-referenced'],
        ['Coach from metrics', '30 min', 'Analyze a dashboard and create coaching plan', 'Identify root causes; propose specific actions'],
        ['Run SDD retro', '45 min', 'Facilitate retro using B08-tpl-retro template', 'Data-driven discussion; actionable outcomes'],
        ['Create adoption plan', '30 min', 'Draft 3-sprint adoption plan for a sample team', 'Realistic phases with measurable milestones']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('9. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['Process & Ceremony Changes', 'B06-process-ceremony-changes', 'How each ceremony transforms under SDD'],
        ['Sprint Model for SDD', 'B06-sprint-model-sdd', 'Sprint structure and velocity tracking'],
        ['Developer Training', 'B07-training-developer', 'What developers are learning (align your coaching)']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('You are the shield that protects sprint quality and the coach that accelerates SDD adoption. Guard the gates, trust the data, and remember: your most important ceremony is Spec Review.', 'Scrum Master Mandate'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/training/B07-training-scrum-master.docx', buffer);
  console.log('Generated: content/training/B07-training-scrum-master.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
