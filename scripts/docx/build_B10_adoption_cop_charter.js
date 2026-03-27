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
  title: 'Community of Practice Charter',
  description: 'Charter document for establishing and running an SDD Community of Practice.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B10-COP', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 10', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B10-COP | Module 10: Scaling & Adoption', 'Community of Practice Charter', 'Establishing a self-sustaining community to drive SDD knowledge sharing and continuous improvement'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Purpose'),
      body('The SDD Community of Practice (CoP) is a cross-functional group of practitioners who meet regularly to share knowledge, solve common challenges, and drive continuous improvement in specification-driven development. This charter defines the CoP structure, membership, cadence, and success criteria.'),
      createCallout('A Community of Practice is not a committee. It is a voluntary group of practitioners united by a shared domain of interest and a desire to improve their craft together.', 'Definition'),

      h2('2. Mission Statement'),
      body('To accelerate SDD adoption, improve spec quality across teams, and create a self-sustaining network of practitioners who learn from each other and contribute to the evolving body of SDD knowledge within the organization.'),

      h2('3. Membership'),
      h3('3.1 Membership Tiers'),
      createTable(
        ['Tier', 'Role', 'Expected Commitment', 'Selection'],
        [
          ['Core Members', 'Drive agenda, present regularly, mentor newcomers', '4-6 hours/month', 'Nominated by manager or self-nominated, approved by CoP lead'],
          ['Active Members', 'Attend meetings, participate in discussions, share learnings', '2-3 hours/month', 'Open to anyone who has completed SDD training'],
          ['Observers', 'Attend sessions of interest, learn from others', '1 hour/month as desired', 'Open to all engineering staff'],
          ['CoP Lead', 'Coordinate activities, manage backlog, report to leadership', '6-8 hours/month', 'Appointed by engineering leadership, rotates annually']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Joining the CoP'),
      body('Any engineer, BA, QA, or architect who has completed the SDD foundational training module can join as an Active Member. No approval is needed. To become a Core Member, submit a brief proposal describing your area of contribution to the CoP Lead.'),

      h2('4. Meeting Cadence'),
      createTable(
        ['Meeting', 'Frequency', 'Duration', 'Format', 'Audience'],
        [
          ['Knowledge Share', 'Biweekly', '60 minutes', 'Presentation + Q&A', 'All members'],
          ['Deep Dive', 'Monthly', '90 minutes', 'Workshop or live coding', 'Core + Active members'],
          ['Retrospective', 'Quarterly', '60 minutes', 'Facilitated retro', 'Core members'],
          ['Leadership Update', 'Quarterly', '30 minutes', 'Metrics + highlights deck', 'CoP Lead + engineering leadership'],
          ['Onboarding Session', 'Monthly', '45 minutes', 'Intro to CoP + SDD overview', 'New members']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.1 Knowledge Share Format'),
      body('Each biweekly knowledge share follows a consistent format: 5-minute lightning talk from a team sharing a recent win or challenge, followed by a 30-minute deep presentation on a rotating topic, and 15 minutes of open discussion. The remaining 10 minutes are reserved for announcements and backlog grooming.'),

      h2('5. Knowledge Sharing'),
      h3('5.1 Knowledge Artifacts'),
      body('The CoP maintains a shared knowledge base that captures collective learning:'),
      createTable(
        ['Artifact', 'Description', 'Owner', 'Update Cadence'],
        [
          ['Pattern Library', 'Reusable spec patterns discovered across teams', 'Core Members', 'Continuous (PR-based)'],
          ['Anti-Pattern Log', 'Common mistakes and how to avoid them', 'Core Members', 'After each Deep Dive'],
          ['Tool Tips Collection', 'IDE shortcuts, AI prompt techniques, workflow hacks', 'All Members', 'Continuous'],
          ['Case Studies', 'Detailed write-ups of successful SDD implementations', 'Presenting team', 'After each Knowledge Share'],
          ['FAQ Document', 'Frequently asked questions with vetted answers', 'CoP Lead', 'Monthly review']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 Cross-Team Pollination'),
      body('Core Members are encouraged to attend sprint retrospectives of other teams (with invitation) to share SDD practices and learn from different contexts. Each Core Member should visit at least one other team per quarter.'),

      h2('6. Success Metrics'),
      createTable(
        ['Metric', 'Target', 'Measurement', 'Cadence'],
        [
          ['Active membership', '15% of engineering org', 'Attendance tracking', 'Monthly'],
          ['Session attendance', '70% of active members per session', 'Meeting sign-in', 'Per session'],
          ['Knowledge artifacts produced', '2+ new patterns per month', 'Pattern library PRs', 'Monthly'],
          ['Member satisfaction (NPS)', 'NPS > 40', 'Anonymous quarterly survey', 'Quarterly'],
          ['Cross-team engagement', '3+ teams represented per session', 'Attendance tracking', 'Per session'],
          ['Spec quality improvement', 'Measurable improvement in member teams', 'Spec quality scores', 'Quarterly']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Activities Calendar'),
      body('The CoP runs on a quarterly cycle with themed focus areas:'),
      createTable(
        ['Quarter', 'Theme', 'Key Activities'],
        [
          ['Q1', 'Foundations', 'Onboarding wave, baseline metrics, pattern library kickoff'],
          ['Q2', 'Deepening', 'Advanced spec techniques, AI prompt optimization, cross-team pairing'],
          ['Q3', 'Innovation', 'Hackathon, experimental patterns, tool evaluation'],
          ['Q4', 'Reflection', 'Annual retrospective, next-year planning, recognition awards']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('The CoP must demonstrate value within the first quarter to sustain voluntary participation. Front-load practical, immediately applicable content in early sessions. Save theoretical discussions for after the community has established trust and momentum.', 'Sustainability Tip'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/adoption/B10-adoption-cop-charter.docx', buffer);
  console.log('Generated: content/adoption/B10-adoption-cop-charter.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
