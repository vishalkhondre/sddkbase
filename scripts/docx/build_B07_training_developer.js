const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488';
const TEAL_LIGHT = 'CCFBF1';
const TEAL_MID = '99F6E4';
const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC';
const SLATE_100 = 'F1F5F9';
const SLATE_200 = 'E2E8F0';
const SLATE_600 = '475569';
const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF';

const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })],
      spacing: { after: 60 }
    }));
  }
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
      margins: { top: 100, bottom: 100, left: 200, right: 200 }, children
    })] })]
  });
}

function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const colWidths = headers.map(() => colWidth);
  const headerRow = new TableRow({
    children: headers.map(h => new TableCell({
      shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } },
      margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })]
    }))
  });
  const dataRows = rows.map((row, idx) => new TableRow({
    children: row.map(cell => new TableCell({
      shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
      borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } },
      margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({ children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })] })]
    }))
  }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: colWidths, rows: [headerRow, ...dataRows] });
}

function createCoverBlock(docId, title, subtitle) {
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      margins: { top: 400, bottom: 400, left: 300, right: 300 },
      children: [
        new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
      ]
    })] })]
  });
}

function h2(text) {
  return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } });
}
function h3(text) {
  return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } });
}
function body(text) {
  return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED });
}
function bodyBold(label, text) {
  return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } });
}

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'SDD Training Module — Developer',
  description: 'Training module for developers adopting Specification-Driven Development with AI-assisted coding.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: {
      page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        children: [new TextRun({ text: 'B07-TRAIN-DEV', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 07', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
      })] })
    },
    children: [
      createCoverBlock('B07-TRAIN-DEV | Module 07: Training & Enablement', 'SDD Training Module — Developer', 'Everything a developer needs to write specs, use AI-assisted coding, and deliver under the SDD framework'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Training Overview'),
      body('This training module prepares developers to work effectively within Specification-Driven Development (SDD). You will learn to write specifications that AI can consume, use AI-assisted coding tools responsibly, conduct 4-Lens PR reviews, and navigate the quality gates that protect your codebase. Estimated completion time: 4 hours (self-paced) or 1-day instructor-led workshop.'),

      h2('2. Learning Objectives'),
      createTable(['#', 'Objective', 'Assessment'], [
        ['L1', 'Write a complete spec.md file from a user story', 'Hands-on exercise: write a spec for a sample feature'],
        ['L2', 'Use AI tools (Cursor, Copilot) to generate code from a spec', 'Guided lab: generate and review AI output'],
        ['L3', 'Conduct a 4-Lens PR review on AI-generated code', 'Peer review exercise using the PR Review SOP'],
        ['L4', 'Understand constitution hierarchy (L1/L2/L3) and compliance', 'Quiz: identify violations in sample specs'],
        ['L5', 'Navigate CI quality gates and fix gate failures', 'Lab: trigger and resolve common gate failures'],
        ['L6', 'Estimate work using spec points instead of story points', 'Team exercise: estimate 3 sample specs']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Module 1: The SDD Mindset'),
      h3('3.1 What Changes for Developers'),
      body('In traditional development, you receive a user story and start coding. In SDD, you receive a user story and write a specification first. The spec becomes the contract between you and the AI. Better specs produce better AI output, which means less rework.'),
      createTable(['Traditional Workflow', 'SDD Workflow'], [
        ['Read user story', 'Read user story'],
        ['Ask PO clarifying questions', 'Draft spec.md with problem statement and acceptance criteria'],
        ['Start coding immediately', 'Submit spec for Spec Review ceremony'],
        ['Discover edge cases during coding', 'Edge cases captured in spec before coding starts'],
        ['Write tests after code', 'AI generates tests from spec; you review and augment'],
        ['Submit PR for review', 'Submit PR for 4-Lens review (spec compliance, security, quality, AI audit)'],
        ['Address review comments', 'Address review comments with spec as reference'],
        ['Mark story Done', 'Mark spec Done after DoD checklist passes']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 The Spec-First Principle'),
      createCallout('You are no longer a coder who writes code. You are a specifier who validates AI-generated code. Your primary artifact is the spec, not the code. Code is a byproduct of a good spec.', 'Mindset Shift'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Module 2: Writing Specifications'),
      h3('4.1 Spec Structure'),
      createTable(['Section', 'Purpose', 'Example Content'], [
        ['Problem Statement', 'What problem does this solve?', '"Users cannot reset their password without contacting support"'],
        ['Acceptance Criteria', 'Testable conditions for Done', '"User receives reset email within 30 seconds of request"'],
        ['Technical Approach', 'How will this be implemented?', '"Add /api/v1/auth/reset-password endpoint; send email via SendGrid"'],
        ['Components Affected', 'What code areas change?', '"auth-service, email-service, user-profile-page"'],
        ['Data Model Changes', 'Database schema changes', '"Add password_reset_token column to users table"'],
        ['Constitution References', 'Which rules apply?', '"L1: Security Standards (B01-security-standards), L2: Auth patterns"'],
        ['Dependencies', 'External services or teams', '"SendGrid API, DevOps for DNS (MX records)"'],
        ['Out of Scope', 'What this spec does NOT cover', '"Password strength policy changes (separate spec)"']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Common Spec Mistakes'),
      createTable(['Mistake', 'Why It Matters', 'Fix'], [
        ['Vague acceptance criteria', 'AI cannot generate tests for "it should work correctly"', 'Use specific, measurable conditions with expected values'],
        ['Missing constitution reference', 'Code may violate org standards; caught at CI gate', 'Always reference L1/L2/L3 constitutions that apply'],
        ['No out-of-scope section', 'Scope creep during implementation', 'Explicitly state what is NOT included in this spec'],
        ['Skipping data model section', 'AI generates wrong schema; migration fails', 'Always document schema changes, even if minor'],
        ['Too much implementation detail', 'Constrains AI; prevents better solutions', 'Describe WHAT, not HOW (unless architecture-critical)']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Module 3: AI-Assisted Coding'),
      h3('5.1 Working with AI Tools'),
      body('SDD uses AI tools (Cursor, GitHub Copilot, Claude) to generate code from specifications. Your job is to provide context (spec + constitution) and validate output (review + test).'),
      createTable(['Step', 'Action', 'Tool', 'Output'], [
        ['1', 'Load the spec.md and relevant constitution files into AI context', 'Cursor / Claude', 'AI has full context'],
        ['2', 'Use /specify or equivalent command to generate implementation plan', 'SpecKit CLI', 'Implementation plan with file list'],
        ['3', 'Generate code file by file, reviewing each before proceeding', 'Cursor / Copilot', 'Generated source code'],
        ['4', 'Generate unit tests from spec acceptance criteria', 'Cursor / Copilot', 'Test files'],
        ['5', 'Run tests locally; fix failures before submitting PR', 'Terminal', 'Green test suite'],
        ['6', 'Submit PR with spec reference in description', 'Git / GitHub', 'PR ready for 4-Lens review']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 AI Pitfalls for Developers'),
      createTable(['Pitfall', 'What Happens', 'How to Catch It'], [
        ['Hallucinated APIs', 'AI invents methods or libraries that do not exist', 'Verify every import and method call against actual docs'],
        ['Pattern drift', 'AI uses patterns from its training data, not your constitution', 'Compare generated code against L3 constitution patterns'],
        ['Test theater', 'AI generates tests that always pass (trivial assertions)', 'Review each assertion: does it test real behavior?'],
        ['Security blind spots', 'AI omits auth checks, input validation, or rate limiting', 'Apply security lens from 4-Lens review framework'],
        ['Over-engineering', 'AI adds unnecessary abstractions or design patterns', 'If the spec does not require it, remove it']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Module 4: 4-Lens PR Review'),
      body('Every PR for AI-generated code goes through the 4-Lens review framework. As a developer, you will both submit and review PRs using these lenses:'),
      createTable(['Lens', 'Focus', 'Time', 'Key Questions'], [
        ['Spec Compliance', 'Does the code match the spec?', '10-15 min', 'Every acceptance criterion implemented? No extra scope?'],
        ['Security', 'Is the code secure?', '10-15 min', 'Auth checks present? Input validated? Secrets handled correctly?'],
        ['Quality', 'Is the code maintainable?', '10-15 min', 'Follows constitution patterns? Tests meaningful? No dead code?'],
        ['AI Audit', 'Is the AI output trustworthy?', '10-15 min', 'No hallucinated APIs? No placeholder logic? No copied snippets?']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Hands-On Exercises'),
      createTable(['Exercise', 'Duration', 'What You Do', 'Success Criteria'], [
        ['Write a spec', '45 min', 'Given a user story, write a complete spec.md', 'Spec passes DoR checklist (10/10 criteria)'],
        ['Generate code from spec', '60 min', 'Use AI tools to generate implementation from your spec', 'Code compiles, tests pass, matches spec'],
        ['4-Lens PR review', '30 min', 'Review a pre-prepared PR using the 4-Lens framework', 'Identify all 5 planted issues across 4 lenses'],
        ['Fix a gate failure', '30 min', 'Given a failing CI pipeline, diagnose and fix the issue', 'Pipeline turns green; root cause documented'],
        ['Estimate specs', '30 min', 'Assign spec points to 3 sample specs using the rubric', 'Estimates within 1 point of reference answer']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Quick Reference'),
      createCallout('Spec -> AI -> Review -> Test -> Done. You are a specifier first, a coder second. The spec is your contract with AI. Better specs = less rework. Always review AI output through the 4-Lens framework. Never skip the AI Audit lens.', 'Developer Mantra'),

      new Paragraph({ spacing: { after: 200 } }),
      h2('9. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['QA Training Module', 'B07-training-qa', 'How QA validates AI-generated code'],
        ['Cursor Setup Guide', 'B09-tooling-cursor-setup', 'Setting up your AI-assisted IDE'],
        ['SDD Overview', 'B15-sdd-overview', 'The complete SDD framework reference'],
        ['PR Review SOP', 'B08-sop-pr-review-ai', 'Detailed 4-Lens review process']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Complete all 5 hands-on exercises before considering this module done. Reading is not enough; you must practice the spec-first workflow to internalize it.', 'Completion Requirement'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/training/B07-training-developer.docx', buffer);
  console.log('Generated: content/training/B07-training-developer.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
