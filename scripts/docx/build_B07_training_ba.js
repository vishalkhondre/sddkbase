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
  creator: 'Platform Engineering', title: 'SDD Training Module — Business Analyst',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B07-TRAIN-BA', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 07', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B07-TRAIN-BA | Module 07: Training & Enablement', 'SDD Training Module — Business Analyst', 'How BAs write requirements that translate cleanly into SDD specifications'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Training Overview'),
      body('This training module prepares Business Analysts to work within the Specification-Driven Development framework. BAs are the bridge between stakeholder intent and developer specifications. In SDD, this bridge must produce structured, testable, unambiguous requirements that AI can consume. Estimated time: 3 hours self-paced.'),

      h2('2. Learning Objectives'),
      createTable(['#', 'Objective', 'Assessment'], [
        ['L1', 'Write user stories that map cleanly to SDD specifications', 'Exercise: convert 3 stakeholder requests to spec-ready stories'],
        ['L2', 'Define acceptance criteria that are testable and measurable', 'Review: QA validates your criteria for testability'],
        ['L3', 'Collaborate with developers on spec creation', 'Role-play: pair with developer to draft a spec from your story'],
        ['L4', 'Identify scope creep and manage it through spec boundaries', 'Exercise: review 3 specs and flag out-of-scope items'],
        ['L5', 'Participate effectively in Spec Review ceremony', 'Observation: facilitate one Spec Review session']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. How the BA Role Changes'),
      createTable(['Dimension', 'Traditional BA', 'SDD BA'], [
        ['Primary output', 'Requirements document / user stories', 'Spec-ready user stories with structured acceptance criteria'],
        ['Level of detail', 'High-level intent with acceptance criteria', 'Detailed, testable criteria with expected values and edge cases'],
        ['Handoff to dev', 'Story in backlog; verbal walkthrough', 'Story + draft problem statement for spec.md; written context'],
        ['Scope management', 'Negotiate scope during sprint', 'Define explicit out-of-scope section in spec before sprint'],
        ['Feedback loop', 'Sprint review: see working software', 'Spec Review: validate intent before code is generated'],
        ['AI awareness', 'Not applicable', 'Understand how AI interprets requirements; avoid ambiguity']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.1 The BA-Developer Handoff'),
      createCallout('In SDD, the BA does not write the spec.md. The developer writes it. But the BA provides the raw material: a well-structured user story with testable acceptance criteria, context about stakeholder intent, and clear scope boundaries. The quality of the spec is directly proportional to the quality of the BA input.', 'Handoff Model'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Writing Spec-Ready Requirements'),
      h3('4.1 User Story Structure for SDD'),
      createTable(['Section', 'Purpose', 'Example'], [
        ['Title', 'Clear, descriptive, action-oriented', '"Allow users to reset their password via email"'],
        ['As a / I want / So that', 'Standard user story format', '"As a registered user, I want to reset my password via email, so that I can regain access without contacting support"'],
        ['Problem Context', 'Why this matters; business impact', '"Support team handles 200 password resets per month, costing 15 hours of support time"'],
        ['Acceptance Criteria', 'Testable conditions (Given/When/Then)', '"Given a valid email, when user requests reset, then email arrives within 30 seconds"'],
        ['Edge Cases', 'What could go wrong', '"Invalid email, expired token, rate limiting, concurrent requests"'],
        ['Out of Scope', 'What this does NOT include', '"Password complexity policy changes (separate story)"'],
        ['Stakeholder Notes', 'Additional context for developer', '"Legal requires reset tokens to expire in 15 minutes (compliance)"']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Acceptance Criteria Quality'),
      createTable(['Bad Criterion', 'Why It Is Bad', 'Good Criterion'], [
        ['"The feature should work correctly"', 'Not testable; no expected result', '"User receives email within 30 seconds with a valid reset link"'],
        ['"The system should be fast"', 'No measurable threshold', '"API responds in under 200ms at p95 under normal load"'],
        ['"Handle errors gracefully"', 'No specific error scenarios', '"Invalid email returns 400 with error code INVALID_EMAIL"'],
        ['"Should be secure"', 'Not actionable', '"Reset token is single-use and expires after 15 minutes"'],
        ['"Users should be able to use it easily"', 'UX is subjective without criteria', '"Password reset completes in 3 steps or fewer"']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Collaborating on Spec Creation'),
      body('The BA participates in spec creation at two points:'),
      bodyBold('Before spec drafting: ', 'Provide the developer with the user story, acceptance criteria, edge cases, and stakeholder context. Answer clarifying questions. The developer uses this to draft the spec.md.'),
      bodyBold('During Spec Review: ', 'Validate that the spec captures the stakeholder intent correctly. Confirm that the problem statement matches the original requirement. Flag any drift from the original scope.'),

      h2('6. Scope Management in SDD'),
      body('SDD makes scope management explicit through the Out of Scope section in every spec. The BA is responsible for defining these boundaries before the spec enters the sprint.'),
      createTable(['Technique', 'Description', 'When to Use'], [
        ['Explicit exclusion', 'List specific features NOT included', 'Every spec; prevents assumption-based scope creep'],
        ['Delta specs', 'Create separate specs for change requests', 'When stakeholder feedback adds new requirements during sprint'],
        ['Scope freeze at DoR', 'No scope changes after spec passes DoR', 'Sprint planning; prevents mid-sprint disruption'],
        ['Impact analysis', 'Assess whether a change warrants a new spec vs. a revision', 'When stakeholder requests a change to an in-flight spec']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Hands-On Exercises'),
      createTable(['Exercise', 'Duration', 'What You Do', 'Success Criteria'], [
        ['Convert requests to stories', '45 min', 'Convert 3 raw stakeholder requests to spec-ready stories', 'QA confirms all criteria are testable'],
        ['Pair spec drafting', '60 min', 'Pair with developer to draft spec.md from your story', 'Spec passes DoR checklist'],
        ['Spec Review facilitation', '30 min', 'Lead a Spec Review session for 2 sample specs', 'Correctly identify scope and intent issues'],
        ['Scope negotiation', '30 min', 'Handle a simulated scope change request', 'Produce a delta spec without disrupting sprint']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['Product Owner Training', 'B07-training-pm', 'How POs prioritize and manage the SDD backlog'],
        ['Feature Spec Template', 'B03-tpl-feature-spec', 'Template for feature specifications'],
        ['Spec Anatomy Guide', 'B15-spec-anatomy', 'Detailed breakdown of spec.md structure']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Your requirements are the foundation of every spec. Ambiguous input produces ambiguous specs, which produce wrong AI output. Invest in clarity upfront, and the entire downstream chain improves.', 'BA Principle'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/training/B07-training-ba.docx', buffer);
  console.log('Generated: content/training/B07-training-ba.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
