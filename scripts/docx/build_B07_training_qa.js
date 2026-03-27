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
function h2(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function bodyBold(label, text) { return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'SDD Training Module — QA Engineer',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B07-TRAIN-QA', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 07', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B07-TRAIN-QA | Module 07: Training & Enablement', 'SDD Training Module — QA Engineer', 'How QA validates AI-generated code, writes spec-driven tests, and catches AI-specific defects'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Training Overview'),
      body('This training module prepares QA engineers to validate software built under Specification-Driven Development. QA in SDD shifts from testing code after it is written to validating that AI-generated code meets specification acceptance criteria. You will learn to write tests from specs before code exists, identify AI-specific defect patterns, and use the security testing lens effectively. Estimated time: 4 hours self-paced.'),

      h2('2. Learning Objectives'),
      createTable(['#', 'Objective', 'Assessment'], [
        ['L1', 'Derive test cases directly from spec acceptance criteria', 'Exercise: generate test plan from sample spec'],
        ['L2', 'Identify AI-specific defect patterns in generated code', 'Lab: find 5 AI defects in a prepared codebase'],
        ['L3', 'Validate spec testability during Spec Review ceremony', 'Role-play: review 3 specs and flag testability gaps'],
        ['L4', 'Execute the Security Testing lens from the 4-Lens review', 'Lab: run security scan and interpret results'],
        ['L5', 'Distinguish real tests from AI-generated "test theater"', 'Exercise: classify 10 tests as meaningful or trivial'],
        ['L6', 'Report AI accuracy metrics for velocity tracking', 'Exercise: calculate accuracy rate for a sample sprint']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. How QA Changes Under SDD'),
      h3('3.1 The QA Role Shift'),
      createTable(['Dimension', 'Traditional QA', 'SDD QA'], [
        ['Test timing', 'Tests written after code is complete', 'Test cases derived from spec before code is generated'],
        ['Test source', 'Requirements doc, user story', 'spec.md acceptance criteria (machine-readable)'],
        ['Primary focus', 'Does the code work?', 'Does the code match the spec? Did AI implement correctly?'],
        ['AI involvement', 'None', 'QA reviews AI-generated tests for "test theater"'],
        ['Defect patterns', 'Logic errors, edge cases, UI bugs', 'Hallucinated APIs, pattern drift, missing auth, trivial assertions'],
        ['Ceremony role', 'Attends sprint review; runs regression', 'Active in Spec Review (validates testability); runs spec-mapped regression'],
        ['Metrics', 'Bug count, test coverage', 'AI accuracy rate, spec-to-test coverage, gate pass rate']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 QA in Spec Review'),
      createCallout('QA has a specific mandate in the Spec Review ceremony: verify that every acceptance criterion is testable. If a criterion cannot be converted to a test case with clear expected results, QA must reject the spec and send it back for revision.', 'QA Mandate'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Spec-Driven Test Design'),
      h3('4.1 From Acceptance Criteria to Test Cases'),
      createTable(['Spec Acceptance Criterion', 'Test Case', 'Type'], [
        ['User receives reset email within 30 seconds', 'Send reset request; verify email received in <30s', 'Integration'],
        ['Invalid email returns 400 with error envelope', 'POST with invalid email; assert 400 + error.code', 'Unit / API'],
        ['Rate limit of 3 requests per minute per user', 'Send 4 requests in 60s; assert 4th returns 429', 'Integration'],
        ['Token expires after 15 minutes', 'Use token at 16 minutes; assert 401 response', 'Integration'],
        ['Password must meet complexity requirements', 'Submit weak password; assert 422 with details', 'Unit / API']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Test Categories in SDD'),
      createTable(['Category', 'What It Tests', 'When It Runs', 'Who Writes It'], [
        ['Spec compliance tests', 'Every acceptance criterion from the spec', 'CI pipeline on every PR', 'QA + AI (reviewed by QA)'],
        ['Constitution compliance tests', 'Adherence to L1/L2/L3 patterns', 'CI pipeline', 'Architect + CI config'],
        ['AI audit tests', 'AI-generated code correctness', 'PR review phase', 'QA (manual review)'],
        ['Security tests', 'Auth, input validation, secrets', 'CI + periodic scans', 'QA + security tools'],
        ['Regression tests', 'Nothing previously working broke', 'CI pipeline on every PR', 'QA (automated suite)']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Catching AI-Specific Defects'),
      createTable(['Defect Pattern', 'Description', 'Detection Method', 'Example'], [
        ['Test theater', 'Tests that always pass regardless of code behavior', 'Review assertions: do they test real behavior?', 'expect(true).toBe(true) inside a test labeled "validates input"'],
        ['Hallucinated imports', 'AI imports packages or methods that do not exist', 'Run the code; check import resolution', 'import { validateSchema } from "express-validator/schema" (non-existent)'],
        ['Shallow mocking', 'AI mocks everything, so tests never exercise real code', 'Count mock depth; flag tests that mock the SUT', 'Mocking the function under test itself'],
        ['Copy-paste patterns', 'AI copies patterns from wrong domain', 'Compare against L3 constitution patterns', 'Using REST patterns in a GraphQL service'],
        ['Missing error paths', 'AI only generates happy-path tests', 'Cross-reference spec error scenarios', 'No test for 401 or 404 responses']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Security Testing for AI-Generated Code'),
      body('AI-generated code frequently omits security controls that a human developer would include by habit. QA must explicitly check:'),
      createTable(['Security Check', 'What to Verify', 'Common AI Omission'], [
        ['Authentication', 'Every endpoint has auth middleware', 'AI generates endpoints without auth decorators'],
        ['Input validation', 'All user inputs are validated and sanitized', 'AI trusts input implicitly; no validation layer'],
        ['Authorization', 'Role-based access control enforced', 'AI grants access to all authenticated users'],
        ['Secrets management', 'No hardcoded secrets, tokens, or API keys', 'AI generates code with placeholder secrets that become real'],
        ['SQL injection', 'Parameterized queries used throughout', 'AI uses string concatenation for dynamic queries'],
        ['Rate limiting', 'Public endpoints have rate limits', 'AI omits rate limiting entirely']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Hands-On Exercises'),
      createTable(['Exercise', 'Duration', 'What You Do', 'Success Criteria'], [
        ['Derive tests from spec', '45 min', 'Create test plan from sample spec.md', 'All acceptance criteria covered; each test has expected result'],
        ['Find AI defects', '45 min', 'Review AI-generated code for 5 planted defects', 'Identify all 5 defects with correct classification'],
        ['Spec Review role-play', '30 min', 'Review 3 specs as QA and flag testability issues', 'Correctly identify all untestable criteria'],
        ['Security scan', '30 min', 'Run security tests on a sample API', 'Find all 3 planted vulnerabilities'],
        ['Test theater detection', '30 min', 'Classify 10 AI-generated tests as meaningful or trivial', 'Correctly classify at least 8 out of 10']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['Developer Training', 'B07-training-developer', 'How developers write specs and generate code'],
        ['Test Strategy Playbook', 'B04-test-strategy-playbook', 'Overall testing strategy and framework'],
        ['Security Testing Standards', 'B04-security-testing', 'Detailed security test requirements'],
        ['PR Review SOP', 'B08-sop-pr-review-ai', '4-Lens review process with security lens']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('QA is the last line of defense against AI-generated defects. Your spec-driven tests and AI-defect detection skills are what make SDD safe. Treat every AI-generated test with healthy skepticism.', 'QA Principle'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/training/B07-training-qa.docx', buffer);
  console.log('Generated: content/training/B07-training-qa.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
