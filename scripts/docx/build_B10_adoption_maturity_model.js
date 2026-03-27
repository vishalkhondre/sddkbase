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
  title: 'SDD Adoption Maturity Model',
  description: 'Five-level maturity model for assessing and improving SDD adoption across the organization.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B10-MATURITY', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 10', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B10-MATURITY | Module 10: Scaling & Adoption', 'SDD Adoption Maturity Model', 'A five-level framework for assessing, scoring, and improving SDD adoption maturity'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('This maturity model provides a structured framework for assessing how effectively teams and organizations have adopted specification-driven development. It defines five maturity levels, from ad-hoc practices to optimized and self-improving processes. Use this model to identify your current state, set improvement goals, and track progress over time.'),

      h2('2. Five Maturity Levels'),
      createTable(
        ['Level', 'Name', 'Description', 'Typical Indicators'],
        [
          ['L1', 'Ad Hoc', 'No formal spec process. Code-first development. Specifications written after the fact, if at all.', 'No spec templates, no review process, inconsistent documentation'],
          ['L2', 'Emerging', 'Some teams write specs. Templates exist but usage is inconsistent. Quality varies widely.', 'Templates available, some teams use specs, no enforcement'],
          ['L3', 'Defined', 'Spec-first is the standard process. Templates are used consistently. Quality gates exist.', 'All teams use templates, CI gates check spec presence, coach available'],
          ['L4', 'Managed', 'Spec quality is measured. Metrics drive improvement. AI assistance is integrated.', 'Quality scores tracked, AI tools in workflow, cross-team consistency'],
          ['L5', 'Optimizing', 'Continuous improvement. Teams innovate on spec patterns. Organization contributes back.', 'CoP active, patterns shared, metrics improving quarter-over-quarter']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Assessment Criteria'),
      body('Each maturity level is assessed across six dimensions. A team must score at or above the threshold in all six dimensions to qualify for that level.'),

      h3('3.1 Dimension: Process'),
      createTable(
        ['Level', 'Criteria'],
        [
          ['L1', 'No defined spec workflow. Developers decide individually whether to write specs.'],
          ['L2', 'Spec workflow documented but optional. Some teams follow it consistently.'],
          ['L3', 'Spec-first workflow is mandatory. All stories require a spec before development begins.'],
          ['L4', 'Workflow is optimized based on story type. Different spec templates for features, bugs, refactors.'],
          ['L5', 'Teams continuously refine their workflow. Process improvements are shared across the org.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Dimension: Quality'),
      createTable(
        ['Level', 'Criteria'],
        [
          ['L1', 'No quality standards for specs. Content and format vary completely.'],
          ['L2', 'Basic template structure followed. Missing sections are common.'],
          ['L3', 'All required sections completed. Peer review of specs is standard.'],
          ['L4', 'Spec quality scored. Average scores above 80%. Low-quality specs are reworked before dev.'],
          ['L5', 'Specs are exemplary. Teams produce reusable patterns. Quality scores above 90%.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.3 Dimension: Tooling'),
      createTable(
        ['Level', 'Criteria'],
        [
          ['L1', 'Specs written in ad-hoc tools (email, chat, wikis). No standard tooling.'],
          ['L2', 'Standard template files available. IDE integration minimal.'],
          ['L3', 'SpecKit or equivalent integrated. AI assistance available for spec generation.'],
          ['L4', 'Full CI/CD integration. Automated spec validation. AI suggestions rated and improved.'],
          ['L5', 'Custom tooling innovations. Team-built extensions shared across org.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.4 Dimension: Culture'),
      createTable(
        ['Level', 'Criteria'],
        [
          ['L1', 'Specs seen as overhead. Developers resist writing them.'],
          ['L2', 'Some champions advocate for specs. Mixed sentiment across the team.'],
          ['L3', 'Team accepts spec-first as valuable. Compliance is not questioned.'],
          ['L4', 'Team sees specs as a competitive advantage. Developers prefer spec-first.'],
          ['L5', 'Team evangelizes SDD externally. Members mentor other teams voluntarily.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.5 Dimension: Metrics'),
      createTable(
        ['Level', 'Criteria'],
        [
          ['L1', 'No metrics collected on spec usage or quality.'],
          ['L2', 'Basic tracking: number of specs written per sprint.'],
          ['L3', 'Coverage metrics: percentage of stories with specs, quality scores.'],
          ['L4', 'Outcome metrics: spec impact on defect rates, cycle time, rework.'],
          ['L5', 'Predictive metrics: spec quality predicts delivery outcomes.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.6 Dimension: Knowledge Sharing'),
      createTable(
        ['Level', 'Criteria'],
        [
          ['L1', 'No structured knowledge sharing. Learning is individual.'],
          ['L2', 'Occasional team presentations. No formal sharing mechanism.'],
          ['L3', 'CoP established. Regular sessions. Pattern library maintained.'],
          ['L4', 'Cross-team pollination active. Case studies published. FAQ maintained.'],
          ['L5', 'External sharing (conferences, blog posts). Organization is a recognized leader.']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Scoring Rubric'),
      body('Score each dimension from 1 to 5 based on the criteria above. The overall maturity level is the minimum score across all six dimensions (weakest-link model). This prevents teams from claiming a high maturity level while having significant gaps.'),
      createCallout('Overall Maturity Level = MIN(Process, Quality, Tooling, Culture, Metrics, Knowledge Sharing). A team scoring L4 in five dimensions but L2 in Culture is at L2 overall.', 'Scoring Rule'),

      h2('5. Self-Assessment Worksheet'),
      createTable(
        ['Dimension', 'Current Level (1-5)', 'Evidence', 'Target Level', 'Gap Actions'],
        [
          ['Process', '[Score]', '[What demonstrates this level]', '[Target]', '[Actions to close gap]'],
          ['Quality', '[Score]', '[What demonstrates this level]', '[Target]', '[Actions to close gap]'],
          ['Tooling', '[Score]', '[What demonstrates this level]', '[Target]', '[Actions to close gap]'],
          ['Culture', '[Score]', '[What demonstrates this level]', '[Target]', '[Actions to close gap]'],
          ['Metrics', '[Score]', '[What demonstrates this level]', '[Target]', '[Actions to close gap]'],
          ['Knowledge Sharing', '[Score]', '[What demonstrates this level]', '[Target]', '[Actions to close gap]']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Improvement Roadmap'),
      body('Moving from one maturity level to the next typically takes 1-2 quarters of focused effort. Prioritize the dimension with the lowest score first, as it determines the overall level.'),
      createTable(
        ['Transition', 'Typical Duration', 'Key Investments', 'Success Indicator'],
        [
          ['L1 to L2', '4-6 weeks', 'Template creation, champion identification, management buy-in', 'At least 50% of stories have specs'],
          ['L2 to L3', '6-10 weeks', 'Mandatory spec workflow, CI gates, coaching program', '100% spec coverage, quality reviews standard'],
          ['L3 to L4', '1-2 quarters', 'Metrics infrastructure, AI tooling integration, quality scoring', 'Quality scores tracked, AI in daily workflow'],
          ['L4 to L5', '2-4 quarters', 'CoP maturity, innovation time, external engagement', 'Predictive metrics, external recognition']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Most organizations see the biggest ROI moving from L2 to L3. This is where spec-first becomes the default and quality gates prevent the most common defect categories. Do not rush past L3 to pursue L4 metrics before L3 habits are solid.', 'Key Insight'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/adoption/B10-adoption-maturity-model.docx', buffer);
  console.log('Generated: content/adoption/B10-adoption-maturity-model.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
