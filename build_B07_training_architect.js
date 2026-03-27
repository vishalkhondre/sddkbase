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
  creator: 'Platform Engineering', title: 'SDD Training Module — Architect',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B07-TRAIN-ARCH', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 07', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B07-TRAIN-ARCH | Module 07: Training & Enablement', 'SDD Training Module — Architect', 'How Architects write constitutions, enforce standards through specs, and govern AI-generated architecture decisions'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Training Overview'),
      body('This training module prepares Architects to govern technical decisions within Specification-Driven Development. Architects in SDD shift from ad-hoc architecture reviews to systematic constitution-based governance. You will learn to write and maintain constitutions at three levels, validate specs for architecture compliance, and catch AI-generated architecture violations. Estimated time: 4 hours self-paced.'),

      h2('2. Learning Objectives'),
      createTable(['#', 'Objective', 'Assessment'], [
        ['L1', 'Write an L3 (project) constitution with patterns, stack, and rules', 'Exercise: draft an L3 constitution for a sample project'],
        ['L2', 'Validate specs for constitution compliance during Spec Review', 'Exercise: review 3 specs and flag violations'],
        ['L3', 'Identify AI-generated architecture violations', 'Lab: find 5 architecture issues in AI-generated code'],
        ['L4', 'Manage the deviation workflow for justified exceptions', 'Exercise: process a sample deviation request'],
        ['L5', 'Maintain and evolve constitutions based on team feedback', 'Exercise: propose 3 constitution amendments from retro data']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. How the Architect Role Changes'),
      createTable(['Dimension', 'Traditional Architect', 'SDD Architect'], [
        ['Primary output', 'Architecture diagrams, tech stack decisions', 'Constitutions (L1/L2/L3) + pattern catalogs'],
        ['Governance model', 'Ad-hoc architecture reviews', 'Constitution-based automated + manual governance'],
        ['Enforcement', 'Verbal guidance in meetings', 'CI gates enforce constitution rules; Spec Review validates compliance'],
        ['AI interaction', 'Not applicable', 'Constitution is AI context; architect validates AI follows it'],
        ['Ceremony role', 'Occasional design reviews', 'Active in every Spec Review (constitution compliance check)'],
        ['Decision recording', 'Wiki pages, ADRs', 'Constitution amendments with version history'],
        ['Pattern management', 'Informal "this is how we do it"', 'Formal domain pattern catalog referenced by specs']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. The Constitution Hierarchy'),
      h3('4.1 Three Levels'),
      createTable(['Level', 'Scope', 'Owner', 'Content', 'Change Frequency'], [
        ['L1 — Organization', 'All teams, all projects', 'Platform Engineering / CTO', 'Cross-cutting standards (API, security, data, observability)', 'Quarterly or less'],
        ['L2 — Platform', 'All projects on a platform', 'Platform Architect', 'Platform-specific patterns (auth, messaging, data layer)', 'Monthly'],
        ['L3 — Project', 'Single project / service', 'Project Architect / Tech Lead', 'Project patterns, tech stack, component structure', 'Per sprint (as needed)']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Constitution Content'),
      createTable(['Section', 'Purpose', 'Example'], [
        ['Tech Stack', 'Approved technologies and versions', '"React 18.x, TypeScript 5.x, Node 20 LTS, PostgreSQL 16"'],
        ['Architecture Patterns', 'Required design patterns', '"Repository pattern for data access; CQRS for read-heavy services"'],
        ['File Structure', 'Project organization rules', '"Feature-based folders; co-locate tests with source"'],
        ['Naming Conventions', 'Code naming rules', '"PascalCase for components; camelCase for functions; kebab-case for files"'],
        ['API Contracts', 'API design rules for this project', '"REST with JSON; follow L1 API Standards (B01-api-standards)"'],
        ['Security Rules', 'Project-specific security requirements', '"All endpoints require JWT auth; PII encrypted at rest"'],
        ['Testing Requirements', 'Test coverage and strategy', '"80% unit coverage; integration tests for all API endpoints"'],
        ['Forbidden Patterns', 'What NOT to do', '"No direct database access from route handlers; no global state"']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('The constitution is the most important document in SDD. It is the context that AI uses to generate code. A weak constitution produces inconsistent AI output. A strong constitution produces code that follows your architecture from the first generation.', 'Key Insight'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Spec Review: The Architect Lens'),
      body('In Spec Review, the Architect validates constitution compliance:'),
      createTable(['Check', 'Question', 'Action if Fails'], [
        ['L1 compliance', 'Does this spec violate any org-level standards?', 'Reject spec; cite specific L1 rule'],
        ['L2 compliance', 'Does this spec follow platform patterns?', 'Reject spec; suggest correct pattern'],
        ['L3 compliance', 'Does this spec use approved tech stack and patterns?', 'Reject spec or flag deviation request'],
        ['Pattern consistency', 'Is the technical approach consistent with existing codebase?', 'Suggest alignment; flag if deviation needed'],
        ['Dependency check', 'Are new dependencies on the approved list?', 'Reject if unapproved; suggest alternative']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Managing Deviations'),
      body('Sometimes a spec legitimately needs to deviate from a constitution rule. The deviation workflow exists for this:'),
      createTable(['Step', 'Action', 'Owner', 'Output'], [
        ['1', 'Developer identifies need for deviation in spec', 'Developer', 'Deviation request form (B08-tpl-deviation)'],
        ['2', 'Architect reviews justification and risk', 'Architect', 'Approve, reject, or suggest alternative'],
        ['3', 'If approved, deviation recorded in constitution', 'Architect', 'Constitution amendment with expiration date'],
        ['4', 'CI gate configured to allow specific deviation', 'DevOps', 'Gate exception for this spec/project'],
        ['5', 'Deviation reviewed at next constitution review cycle', 'Architect', 'Decide to formalize, extend, or retire']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Catching AI Architecture Violations'),
      createTable(['Violation', 'What AI Does Wrong', 'How to Catch It'], [
        ['Pattern drift', 'Uses patterns from training data, not your constitution', 'Compare generated code structure against L3 patterns'],
        ['Wrong abstraction level', 'Creates unnecessary layers or skips required ones', 'Check against architecture diagram and layer rules'],
        ['Dependency smuggling', 'Imports unapproved libraries', 'Review package.json diff; cross-reference approved list'],
        ['Cross-boundary access', 'Bypasses service boundaries (direct DB access from UI)', 'Review import paths; ensure layer boundaries respected'],
        ['Configuration drift', 'Generates config that contradicts environment standards', 'Compare against env config guide (B03-env-config)']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Hands-On Exercises'),
      createTable(['Exercise', 'Duration', 'What You Do', 'Success Criteria'], [
        ['Write L3 constitution', '60 min', 'Draft L3 constitution for a sample project', 'All required sections present; patterns are specific'],
        ['Spec Review simulation', '30 min', 'Review 3 specs for constitution compliance', 'Correctly identify all violations'],
        ['Find AI violations', '45 min', 'Review AI-generated code for architecture issues', 'Find all 5 planted violations'],
        ['Process deviation', '30 min', 'Handle a deviation request end-to-end', 'Correct approve/reject with justification'],
        ['Amend constitution', '30 min', 'Propose 3 amendments from retro data', 'Amendments are specific and actionable']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('9. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['L1 Constitution Template', 'B02-constitution-template-l1', 'Organization constitution template'],
        ['Domain Patterns', 'B03-domain-patterns', 'Pattern catalog for spec references'],
        ['Developer Training', 'B07-training-developer', 'How developers consume constitutions']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('You are the guardian of architectural consistency. In SDD, your constitution is the rulebook that AI follows. Write it well, maintain it actively, and enforce it through Spec Review. The quality of every AI-generated line of code depends on the quality of your constitution.', 'Architect Mandate'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/training/B07-training-architect.docx', buffer);
  console.log('Generated: content/training/B07-training-architect.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
