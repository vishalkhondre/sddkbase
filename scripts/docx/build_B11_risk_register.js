const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B'; const WHITE = 'FFFFFF';
const AMBER = 'D97706'; const AMBER_LIGHT = 'FEF3C7';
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

function createWarningCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: AMBER })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH], rows: [new TableRow({ children: [new TableCell({
    shading: { fill: AMBER_LIGHT, type: ShadingType.CLEAR, color: AMBER_LIGHT },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: AMBER }, bottom: { style: BorderStyle.SINGLE, size: 4, color: AMBER }, left: { style: BorderStyle.SINGLE, size: 20, color: AMBER }, right: { style: BorderStyle.SINGLE, size: 4, color: AMBER } },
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
  title: 'Risk Register & Mitigation Playbook',
  description: 'Comprehensive risk register for SDD adoption with AI-specific risks, mitigation strategies, and monitoring cadence.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B11-RISK', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 11', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B11-RISK | Module 11: Risk & Mitigation', 'Risk Register & Mitigation Playbook', 'Identifying, categorizing, and mitigating risks in AI-assisted specification-driven development'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Purpose'),
      body('This document provides a comprehensive risk register for SDD adoption, with particular focus on AI-specific risks that emerge when using large language models for specification generation and code assistance. It defines risk categories, provides a scored risk register, and establishes mitigation strategies and monitoring cadence for each identified risk.'),

      h2('2. Risk Categories'),
      createTable(
        ['Category', 'Description', 'Examples'],
        [
          ['Technical', 'Risks related to tooling, integration, and technical implementation', 'Tool failures, integration issues, performance degradation'],
          ['AI-Specific', 'Risks unique to AI-assisted development workflows', 'Hallucination, IP leakage, over-reliance, bias amplification'],
          ['Organizational', 'Risks related to people, culture, and change management', 'Resistance, skill atrophy, knowledge silos, champion burnout'],
          ['Process', 'Risks related to workflow and methodology adoption', 'Spec-washing, compliance theater, bottlenecks, quality drift'],
          ['Security & Compliance', 'Risks related to data protection, IP, and regulatory requirements', 'Data leakage to AI providers, license contamination, audit gaps']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Risk Register'),
      h3('3.1 AI-Specific Risks'),
      createTable(
        ['ID', 'Risk', 'Likelihood', 'Impact', 'Score'],
        [
          ['AI-01', 'AI hallucination: LLM generates plausible but incorrect specs or code', 'High', 'High', 'Critical'],
          ['AI-02', 'IP leakage: proprietary code or business logic sent to external AI services', 'Medium', 'Critical', 'Critical'],
          ['AI-03', 'Over-reliance: developers accept AI output without critical review', 'High', 'High', 'Critical'],
          ['AI-04', 'Skill atrophy: developers lose ability to write specs/code without AI', 'Medium', 'High', 'High'],
          ['AI-05', 'Bias amplification: AI perpetuates patterns from biased training data', 'Medium', 'Medium', 'Medium'],
          ['AI-06', 'License contamination: AI generates code matching copyleft-licensed sources', 'Low', 'High', 'Medium'],
          ['AI-07', 'Model dependency: workflow breaks when AI provider has outage or changes API', 'Medium', 'Medium', 'Medium']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Organizational Risks'),
      createTable(
        ['ID', 'Risk', 'Likelihood', 'Impact', 'Score'],
        [
          ['ORG-01', 'Change resistance: teams refuse to adopt spec-first workflow', 'High', 'High', 'Critical'],
          ['ORG-02', 'Champion burnout: early advocates carry too much coaching load', 'Medium', 'High', 'High'],
          ['ORG-03', 'Management disengagement: sponsors lose interest before ROI materializes', 'Medium', 'High', 'High'],
          ['ORG-04', 'Knowledge silos: SDD expertise concentrated in a few individuals', 'Medium', 'Medium', 'Medium'],
          ['ORG-05', 'Inconsistent enforcement: some teams follow SDD, others ignore it', 'High', 'Medium', 'High']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.3 Process Risks'),
      createTable(
        ['ID', 'Risk', 'Likelihood', 'Impact', 'Score'],
        [
          ['PROC-01', 'Spec-washing: specs written after code to satisfy compliance, not to drive design', 'High', 'High', 'Critical'],
          ['PROC-02', 'Bottleneck: spec review becomes a gate that slows delivery', 'Medium', 'High', 'High'],
          ['PROC-03', 'Template rigidity: templates too prescriptive, teams feel constrained', 'Medium', 'Medium', 'Medium'],
          ['PROC-04', 'Quality drift: spec quality degrades over time as novelty wears off', 'Medium', 'Medium', 'Medium']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Mitigation Strategies'),
      h3('4.1 AI Hallucination (AI-01)'),
      bodyBold('Prevention: ', 'Mandate human review of all AI-generated content before it enters the spec. Use the 4-Lens PR review framework to catch hallucinated requirements, impossible technical claims, and fabricated API references.'),
      bodyBold('Detection: ', 'Automated checks compare AI-generated specs against the codebase to flag references to non-existent modules, APIs, or database tables.'),
      bodyBold('Response: ', 'When hallucination is detected, flag the spec for rework and log the pattern in the CoP anti-pattern library to train future reviewers.'),

      h3('4.2 IP Leakage (AI-02)'),
      bodyBold('Prevention: ', 'Use self-hosted or enterprise AI instances with data retention agreements. Implement DLP rules that block sensitive patterns (API keys, customer data, trade secrets) from being sent to AI services.'),
      bodyBold('Detection: ', 'Audit logs of all prompts sent to AI services. Automated scanning for sensitive data patterns in outbound requests.'),
      bodyBold('Response: ', 'Immediate incident response per B08-sop-incident-response. Revoke affected credentials. Notify security team within 1 hour.'),

      h3('4.3 Over-Reliance (AI-03)'),
      bodyBold('Prevention: ', 'Require developers to annotate AI-generated sections in specs. Periodic "AI-free" exercises where teams write specs without AI assistance to maintain skills.'),
      bodyBold('Detection: ', 'Track the ratio of AI-generated to human-written content. Monitor PR review depth scores for AI-generated code.'),
      bodyBold('Response: ', 'If over-reliance is detected, increase review stringency and schedule skill-building workshops.'),

      h3('4.4 Skill Atrophy (AI-04)'),
      bodyBold('Prevention: ', 'Quarterly "craft days" where developers work without AI tools. Maintain manual spec-writing competency as part of role expectations.'),
      bodyBold('Detection: ', 'Assess spec and code quality in AI-free exercises. Compare with AI-assisted quality. Flag if gap exceeds 30%.'),
      bodyBold('Response: ', 'Targeted training and pairing with experienced engineers for identified individuals.'),

      createWarningCallout('AI-specific risks are evolving rapidly. Review this register quarterly and update risk scores based on new model capabilities, regulatory changes, and incident data.', 'Warning: Evolving Risk Landscape'),

      h2('5. Monitoring Cadence'),
      createTable(
        ['Activity', 'Frequency', 'Owner', 'Output'],
        [
          ['Risk register review', 'Monthly', 'Engineering Manager', 'Updated risk scores and new risks added'],
          ['AI incident review', 'Weekly', 'Tech Lead', 'Incident log, pattern analysis'],
          ['Mitigation effectiveness', 'Quarterly', 'Risk Committee', 'Mitigation success rate, gaps identified'],
          ['Security audit (AI tools)', 'Quarterly', 'Security Team', 'Compliance report, DLP effectiveness'],
          ['Skill assessment', 'Biannually', 'Engineering Manager', 'Team capability scores, training needs'],
          ['Full risk reassessment', 'Annually', 'Leadership Team', 'Updated register, new category identification']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Assign a Risk Owner to each Critical and High risk. The Risk Owner is accountable for monitoring the risk, maintaining mitigation controls, and escalating when the risk score changes.', 'Accountability'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/risk/B11-risk-register.docx', buffer);
  console.log('Generated: content/risk/B11-risk-register.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
