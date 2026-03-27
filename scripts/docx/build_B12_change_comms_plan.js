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
  title: 'Change Communications Plan',
  description: 'Comprehensive communications plan for SDD adoption covering stakeholder mapping, messaging, channels, and resistance handling.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B12-COMMS', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 12', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B12-COMMS | Module 12: Change Management', 'Change Communications Plan', 'Stakeholder mapping, key messages, channels, and resistance handling for SDD adoption'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Purpose'),
      body('This communications plan ensures that every stakeholder group receives the right message, through the right channel, at the right time during SDD adoption. Effective communication reduces resistance, builds understanding, and creates the psychological safety needed for teams to experiment with new workflows.'),

      h2('2. Stakeholder Map'),
      createTable(
        ['Stakeholder Group', 'Interest Level', 'Influence Level', 'Communication Need'],
        [
          ['C-Suite / VP Engineering', 'Medium', 'Critical', 'ROI, strategic alignment, risk mitigation, timeline'],
          ['Engineering Managers', 'High', 'High', 'Implementation details, team impact, resource needs, success metrics'],
          ['Developers', 'High', 'High', 'Day-to-day workflow changes, tool training, career growth'],
          ['QA Engineers', 'High', 'Medium', 'Testing workflow changes, spec-to-test alignment, quality gains'],
          ['Product Owners', 'Medium', 'High', 'Spec quality impact on delivery, planning process changes'],
          ['Business Analysts', 'High', 'Medium', 'Requirements-to-spec pipeline, collaboration model changes'],
          ['Scrum Masters', 'High', 'Medium', 'Ceremony changes, velocity impact, retrospective patterns'],
          ['HR / L&D', 'Low', 'Medium', 'Training requirements, role evolution, career path updates']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Key Messages by Audience'),
      h3('3.1 Executive Leadership'),
      bodyBold('Primary Message: ', 'SDD reduces defect escape rates by 30-40% and improves delivery predictability, directly supporting our quality and velocity OKRs.'),
      bodyBold('Supporting Points: ', 'Industry benchmarks show spec-first teams deliver 25% fewer production incidents. Our pilot team demonstrated [X]% improvement in [metric]. The investment pays back within [N] quarters.'),

      h3('3.2 Engineering Managers'),
      bodyBold('Primary Message: ', 'SDD gives your team a structured way to use AI tools effectively while maintaining quality standards and reducing rework.'),
      bodyBold('Supporting Points: ', 'You will receive coaching support, reduced sprint scope during pilot, and clear metrics to demonstrate team improvement. This is about making your team more effective, not adding process overhead.'),

      h3('3.3 Developers'),
      bodyBold('Primary Message: ', 'SDD helps you write better code faster by thinking through the design before you code, with AI assistance at every step.'),
      bodyBold('Supporting Points: ', 'Specs take 30-45 minutes but save hours of rework. AI tools generate 60-70% of the spec content. You spend less time in PR review cycles. Your career grows as you build design and architecture skills.'),

      h3('3.4 QA Engineers'),
      bodyBold('Primary Message: ', 'SDD gives you clear, testable specifications before development begins, so you can write test cases earlier and catch defects before they reach code.'),
      bodyBold('Supporting Points: ', 'Specs include acceptance criteria, edge cases, and test scenarios. Test automation can be generated from spec content. Defect reports trace back to spec gaps, enabling root cause analysis.'),

      h2('4. Communication Channels'),
      createTable(
        ['Channel', 'Audience', 'Frequency', 'Content Type', 'Owner'],
        [
          ['All-Hands Presentation', 'All engineering', 'Quarterly', 'Progress update, wins, roadmap', 'VP Engineering'],
          ['Engineering Newsletter', 'All engineering', 'Biweekly', 'Tips, success stories, FAQ', 'CoP Lead'],
          ['Slack #sdd-updates', 'Opted-in engineers', 'As needed', 'Quick updates, tool changes, wins', 'Platform Team'],
          ['Manager 1:1 Talking Points', 'Engineering Managers', 'Monthly', 'Key messages, FAQ, metrics', 'Change Lead'],
          ['Team Demo Sessions', 'Individual teams', 'During onboarding', 'Live workflow demo, Q&A', 'Coach'],
          ['Executive Dashboard', 'C-Suite', 'Monthly', 'Metrics, ROI, risks, asks', 'Program Manager'],
          ['Confluence/Wiki', 'All', 'Continuous', 'Reference docs, guides, templates', 'Platform Team']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Communication Timeline'),
      createTable(
        ['Phase', 'Timing', 'Key Communications', 'Goal'],
        [
          ['Awareness', 'Weeks 1-2', 'All-hands announcement, manager briefing, Slack channel launch', 'Everyone knows SDD is coming and why'],
          ['Understanding', 'Weeks 3-4', 'Demo sessions, FAQ publication, 1:1 talking points distributed', 'People understand what SDD means for their role'],
          ['Pilot Launch', 'Week 5', 'Pilot team kickoff, first newsletter issue, coaching begins', 'Pilot team feels supported and ready'],
          ['Pilot Progress', 'Weeks 6-10', 'Biweekly updates, success stories, quick wins shared', 'Organization sees evidence of value'],
          ['Rollout Decision', 'Week 11', 'Results presentation, rollout plan announcement', 'Go/no-go decision communicated clearly'],
          ['Scale', 'Ongoing', 'Wave communications, new team onboarding, continuous improvement', 'Sustained engagement and adoption growth']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. FAQ'),
      createTable(
        ['Question', 'Answer'],
        [
          ['Will SDD slow us down?', 'In the first 2 sprints, expect a 10-20% velocity dip as the team learns. By sprint 3-4, velocity recovers and typically exceeds baseline due to reduced rework.'],
          ['Is this replacing my job with AI?', 'No. SDD augments your skills with AI tools. You make all design decisions; AI helps generate boilerplate and suggests patterns. Human judgment remains central.'],
          ['What if my team does not want to do this?', 'Adoption starts with volunteers. We build evidence with willing teams first, then expand. Mandatory adoption only follows proven results.'],
          ['How much time do specs take?', '30-45 minutes per story for a standard feature. Complex stories may take 60-90 minutes. This time is recovered through reduced rework and faster code review.'],
          ['What happens if the AI tools go down?', 'SDD works without AI tools. The spec-first workflow is valuable on its own. AI acceleration is a bonus, not a dependency.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Resistance Handling'),
      createTable(
        ['Resistance Pattern', 'Root Cause', 'Response Strategy'],
        [
          ['This is just more process', 'Fear of bureaucracy', 'Show time-savings data from pilot. Emphasize that specs replace meetings, not add to them.'],
          ['I already know how to code', 'Perceived threat to expertise', 'Frame SDD as a senior skill: design thinking. Highlight career growth opportunities.'],
          ['AI will make mistakes', 'Valid technical concern', 'Agree, then show the review safeguards. Emphasize human-in-the-loop design.'],
          ['We tried this before and it failed', 'Past trauma', 'Acknowledge the history. Explain what is different this time (tooling, AI, coaching).'],
          ['My manager does not care', 'Lack of top-down support', 'Escalate to change lead. Ensure manager is briefed and given talking points.'],
          ['This works for new projects, not ours', 'Legacy system concern', 'Show refactor and bugfix spec templates. Demonstrate SDD for maintenance work.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Feedback Loop'),
      body('Communication is bidirectional. Establish these feedback mechanisms to continuously improve messaging and address emerging concerns:'),
      bodyBold('Anonymous Pulse Survey: ', 'Monthly 3-question survey measuring awareness, understanding, and sentiment. Track trends over time.'),
      bodyBold('Slack Reactions: ', 'Monitor emoji reactions and thread engagement on #sdd-updates posts. Low engagement signals messaging fatigue.'),
      bodyBold('Manager Escalation Channel: ', 'Dedicated Slack channel for managers to flag team concerns. Response SLA: 24 hours.'),
      bodyBold('Quarterly Retro: ', 'Include SDD adoption as a standing topic in quarterly engineering retrospectives.'),

      createCallout('The most effective communication strategy is showing, not telling. A 5-minute demo of a developer writing a spec with AI assistance and generating code from it is worth more than any slide deck or email.', 'Key Principle'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/change-mgmt/B12-change-comms-plan.docx', buffer);
  console.log('Generated: content/change-mgmt/B12-change-comms-plan.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
