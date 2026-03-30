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
  title: 'Stakeholder Presentation Guide',
  description: 'Executive-ready presentation content for gaining stakeholder buy-in on SDD adoption.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B12-STAKEHOLDER', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 12', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B12-STAKEHOLDER | Module 12: Change Management', 'Stakeholder Presentation Guide', 'Executive-ready content for building the business case and gaining buy-in for SDD adoption'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Executive Summary'),
      body('Specification-Driven Development (SDD) is a methodology that transforms how engineering teams design and build software. By writing structured specifications before code, teams reduce defects by 30-40%, cut rework by 25%, and create a foundation for effective AI-assisted development. This document provides the complete business case for SDD adoption, including ROI projections, timeline, risk mitigation, and the ask for executive sponsorship.'),
      createCallout('This document is designed to be presented slide-by-slide in a 30-minute executive briefing. Each section maps to one presentation slide. Use the data tables as speaking notes.', 'How to Use This Document'),

      h2('2. Problem Statement'),
      body('Engineering organizations face three converging challenges that SDD addresses directly:'),
      h3('2.1 The Quality Gap'),
      bodyBold('Current State: ', 'Defects discovered in production cost 10-25x more to fix than defects caught during design. Without structured specifications, design decisions are made implicitly during coding, leading to misalignment, rework, and escaped defects.'),
      h3('2.2 The AI Integration Challenge'),
      bodyBold('Current State: ', 'AI coding assistants generate code faster, but without clear specifications, they produce more code that is wrong in subtle ways. Teams using AI without specs see higher volumes of plausible but incorrect code reaching review.'),
      h3('2.3 The Knowledge Gap'),
      bodyBold('Current State: ', 'Design decisions live in developers\' heads, Slack threads, and meeting notes. When team members leave, the rationale behind architectural choices is lost. New team members spend weeks reverse-engineering intent from code.'),

      h2('3. SDD Value Proposition'),
      createTable(
        ['Benefit', 'Mechanism', 'Expected Impact'],
        [
          ['Fewer production defects', 'Design decisions made and reviewed before coding begins', '30-40% reduction in defect escape rate'],
          ['Reduced rework', 'Specs catch misalignment between PM intent and dev implementation early', '20-30% reduction in sprint rework'],
          ['Faster onboarding', 'Specs serve as living documentation of design decisions', '40% faster time-to-productivity for new hires'],
          ['Effective AI usage', 'Specs give AI tools the context needed to generate correct code', '50-60% of code generated from well-written specs'],
          ['Audit readiness', 'Spec trail provides evidence of design decisions and review', 'Compliance requirements met without additional overhead'],
          ['Predictable delivery', 'Spec quality correlates with delivery accuracy', '15-25% improvement in sprint commitment accuracy']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. ROI Projections'),
      h3('4.1 Investment Required'),
      createTable(
        ['Category', 'One-Time Cost', 'Ongoing Monthly', 'Notes'],
        [
          ['Tooling (SpecKit licenses)', '$0', '$500-2,000', 'Per-seat or enterprise license'],
          ['AI Services (LLM APIs)', '$0', '$1,000-5,000', 'Usage-based, scales with team size'],
          ['Training Development', '$15,000-25,000', '$0', 'One-time curriculum creation'],
          ['Training Delivery', '$5,000', '$2,000', 'Pilot training + ongoing onboarding'],
          ['Coaching (internal)', '$0', '$8,000-15,000', 'Dedicated coach time, first 6 months'],
          ['Productivity Dip', '$20,000-40,000', '$0', 'One-time, first 2-3 sprints per team']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Expected Returns'),
      createTable(
        ['Benefit', 'Annual Value (50-person eng org)', 'Calculation Basis'],
        [
          ['Defect reduction', '$180,000-360,000', '30-40% fewer prod defects at $3,000 avg cost per defect'],
          ['Rework reduction', '$250,000-500,000', '20-30% less rework at $100/hour avg fully-loaded cost'],
          ['Onboarding acceleration', '$50,000-100,000', '40% faster onboarding, 10 new hires/year at $25K onboarding cost'],
          ['Incident reduction', '$60,000-120,000', '25% fewer incidents at $5,000 avg incident cost'],
          ['Total Annual Return', '$540,000-1,080,000', 'Conservative to optimistic range']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Break-even timeline: 4-6 months from pilot start. Full ROI realization: 12-18 months. These projections assume a 50-person engineering organization. Scale linearly for larger teams.', 'Break-Even Analysis'),

      h2('5. Implementation Timeline'),
      createTable(
        ['Phase', 'Duration', 'Milestone', 'Investment'],
        [
          ['Pilot', 'Weeks 1-6', 'One team trained and practicing SDD', 'Training + coaching'],
          ['Validation', 'Weeks 7-8', 'Pilot metrics analyzed, go/no-go decision', 'Analysis time'],
          ['Wave 1', 'Weeks 9-16', '3-5 teams onboarded', 'Expanded coaching'],
          ['Wave 2', 'Weeks 17-24', '10-15 teams onboarded', 'Self-service tooling'],
          ['Enterprise', 'Month 7+', 'All teams on SDD', 'Maintenance mode']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Risk Mitigation'),
      body('Every major risk has been identified and mitigated in advance:'),
      createTable(
        ['Risk', 'Mitigation', 'Residual Risk'],
        [
          ['Teams resist adoption', 'Start with volunteers, build evidence, expand gradually', 'Low: evidence-based expansion eliminates mandate resistance'],
          ['Productivity drops permanently', 'Sprint scope reduction during pilot, close monitoring', 'Low: pilot data proves recovery within 3 sprints'],
          ['AI tools introduce errors', 'Mandatory human review, 4-Lens framework, automated checks', 'Medium: continuous monitoring required'],
          ['Champion burnout', 'Rotate coaching, limit to 2 teams per coach, recognize contributions', 'Low: sustainable coaching model built into plan'],
          ['Executive sponsor leaves', 'Document ROI data, build multiple sponsors, create institutional memory', 'Medium: normal organizational risk']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. The Ask'),
      body('To proceed with the SDD pilot, we need:'),
      bodyBold('1. Executive Sponsorship: ', 'A VP-level sponsor to champion SDD adoption and remove organizational blockers.'),
      bodyBold('2. Pilot Team Allocation: ', 'One team of 5-8 engineers dedicated to the pilot for 6 weeks with 20% sprint scope reduction.'),
      bodyBold('3. Coaching Investment: ', 'One experienced engineer allocated 50% to coaching the pilot team for the first 3 weeks.'),
      bodyBold('4. Tooling Budget: ', 'Approval for SpecKit and AI service costs (estimated $3,000-7,000 for the pilot period).'),
      bodyBold('5. Decision Point: ', 'Commitment to a go/no-go review at the end of week 8, with pre-agreed success criteria.'),

      createCallout('Next Step: Schedule a 30-minute pilot kickoff planning session with the nominated pilot team manager and executive sponsor. Target date: within 2 weeks of approval.', 'Immediate Action'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/change-mgmt/B12-change-stakeholder-deck.docx', buffer);
  console.log('Generated: content/change-mgmt/B12-change-stakeholder-deck.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
