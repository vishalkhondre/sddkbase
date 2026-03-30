const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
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
const AMBER = 'D97706';
const AMBER_LIGHT = 'FEF3C7';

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
  children.push(new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: TEAL },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL },
          left: { style: BorderStyle.SINGLE, size: 20, color: TEAL },
          right: { style: BorderStyle.SINGLE, size: 4, color: TEAL }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

function createAmberCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: AMBER })],
      spacing: { after: 60 }
    }));
  }
  children.push(new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: AMBER_LIGHT, type: ShadingType.CLEAR, color: AMBER_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          left: { style: BorderStyle.SINGLE, size: 20, color: AMBER },
          right: { style: BorderStyle.SINGLE, size: 4, color: AMBER }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const colWidths = headers.map(() => colWidth);
  const headerRow = new TableRow({
    children: headers.map(h => new TableCell({
      shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  });
  const dataRows = rows.map((row, idx) => new TableRow({
    children: row.map(cell => new TableCell({
      shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
      borders: {
        top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 },
        right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }
      },
      margins: CELL_MARGINS,
      width: { size: colWidth, type: WidthType.DXA },
      children: [new Paragraph({
        children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })]
      })]
    }))
  }));
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: colWidths,
    rows: [headerRow, ...dataRows]
  });
}

function createCoverBlock(docId, title, subtitle) {
  return new Table({
    width: { size: PAGE_WIDTH, type: WidthType.DXA },
    columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [
      new TableCell({
        shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
        borders: {
          top: { style: BorderStyle.NONE },
          bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL },
          left: { style: BorderStyle.NONE },
          right: { style: BorderStyle.NONE }
        },
        margins: { top: 400, bottom: 400, left: 300, right: 300 },
        children: [
          new Paragraph({
            children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })],
            spacing: { after: 80 }
          }),
          new Paragraph({
            children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })],
            spacing: { after: 80 }
          }),
          new Paragraph({
            children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })]
          })
        ]
      })
    ]})]
  });
}

function h2(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })],
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 360, after: 200 }
  });
}

function h3(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })],
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 240, after: 120 }
  });
}

function body(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })],
    spacing: { after: 120 },
    alignment: AlignmentType.JUSTIFIED
  });
}

function bodyBold(label, text) {
  return new Paragraph({
    children: [
      new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }),
      new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })
    ],
    spacing: { after: 120 }
  });
}

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Functional Testing Standards',
  description: 'Standards for functional testing including naming conventions, AAA pattern, assertion patterns, test data management, and AI-generated test validation.',
  styles: {
    default: {
      document: {
        run: { font: 'Calibri', size: 22, color: SLATE_800 }
      }
    }
  },
  sections: [{
    properties: {
      page: {
        size: { width: 12240, height: 15840 },
        margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 }
      }
    },
    headers: {
      default: new Header({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'B04-FUNC-TEST', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    footers: {
      default: new Footer({
        children: [new Paragraph({
          children: [
            new TextRun({ text: 'v1.0 | Phase 2 | Module 04', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B04-FUNC-TEST | Module 04: Test Automation Layer',
        'Functional Testing Standards',
        'Test naming, AAA pattern, assertion strategies, test data management, mocking, BDD, and AI-generated test validation'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the standards for functional testing across all product teams. Functional tests verify that software behaves correctly according to specifications. They encompass unit tests, integration tests, and behavior-driven scenarios. These standards establish consistent patterns for test naming, structure, data management, mocking, and validation of AI-generated tests.'),
      body('Every developer and QA engineer must follow these standards when writing, reviewing, or maintaining functional tests. Consistent test code is as important as consistent production code.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Traditional vs SDD
      h2('2. Traditional SDLC vs. SDD Testing'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Test authoring', 'Developer writes tests manually from requirements', 'AI generates test scaffolding from spec.md; developer validates and refines'],
          ['Test naming', 'Inconsistent across teams; no enforced convention', 'Standardized naming pattern enforced by linting rules'],
          ['Test data', 'Shared fixtures, manual setup, brittle', 'Isolated factories per test; AI generates edge case data'],
          ['Mocking strategy', 'Over-mocking or under-mocking; no guidelines', 'Mock boundaries defined in spec; AI generates mock implementations'],
          ['BDD scenarios', 'Written after code; often abandoned', 'Scenarios defined in spec before code; AI generates step definitions'],
          ['Test review', 'Tests skimmed during PR review', 'AI-assisted review validates test quality (4-Lens framework)']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Tests Are Documentation: ', 'A well-named test tells the reader what the system does without reading production code. Test names must describe the expected behavior, not the implementation.'),
      bodyBold('P2 — Isolation Is Non-Negotiable: ', 'Tests must not depend on other tests, shared state, or execution order. Every test sets up its own preconditions and cleans up after itself.'),
      bodyBold('P3 — Deterministic Always: ', 'A test must produce the same result every time it runs. No random data, no time-dependent logic, no network calls to live services.'),
      bodyBold('P4 — Fast Feedback: ', 'Unit tests must run in milliseconds. Slow tests get skipped, and skipped tests provide zero value. Optimize for speed at every level.'),
      bodyBold('P5 — Test the Behavior, Not the Implementation: ', 'Tests that break when you refactor (without changing behavior) are testing implementation details. Test what the code does, not how it does it.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Test Naming Standards
      h2('4. Test Naming Standards'),
      body('All functional tests must follow a consistent naming convention that communicates the scenario being tested.'),

      createTable(
        ['Pattern', 'Format', 'Example'],
        [
          ['describe block', 'describe("ClassName" or "moduleName")', 'describe("UserService")'],
          ['it block', 'it("should [behavior] when [condition]")', 'it("should return 404 when user does not exist")'],
          ['Test file', '{source-file}.test.{ext} or {source-file}.spec.{ext}', 'user-service.test.ts'],
          ['Test directory', '__tests__/ adjacent to source, or tests/ at project root', 'src/services/__tests__/'],
          ['Grouping', 'Nested describe blocks for method or scenario grouping', 'describe("create") > describe("with valid input")']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Test names must read as sentences. "should return 404 when user does not exist" is clear. "test404" is not. Linting rules enforce the "should...when" pattern.', 'Naming Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. AAA Pattern
      h2('5. Arrange-Act-Assert (AAA) Pattern'),
      body('Every test must follow the AAA pattern. This pattern makes tests readable, maintainable, and debuggable by clearly separating setup, execution, and verification.'),

      createTable(
        ['Phase', 'Purpose', 'Guidelines'],
        [
          ['Arrange', 'Set up preconditions, test data, and mocks', 'Keep setup minimal; use factories for complex objects; no shared state'],
          ['Act', 'Execute the single action under test', 'One action per test; if you need multiple acts, split into multiple tests'],
          ['Assert', 'Verify the expected outcome', 'One logical assertion per test; multiple assertions are OK if they verify the same behavior']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('// Arrange\nconst user = UserFactory.create({ role: "admin" });\nconst service = new UserService(mockRepo);\n\n// Act\nconst result = await service.findById(user.id);\n\n// Assert\nexpect(result).toEqual(user);\nexpect(mockRepo.findById).toHaveBeenCalledWith(user.id);', 'AAA Example'),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Assertion Patterns
      h2('6. Assertion Patterns'),
      createTable(
        ['Pattern', 'When to Use', 'Example'],
        [
          ['Equality', 'Exact value match', 'expect(result).toEqual(expected)'],
          ['Truthiness', 'Boolean conditions', 'expect(isValid).toBe(true)'],
          ['Exception', 'Error throwing', 'expect(() => fn()).toThrow(ErrorType)'],
          ['Collection', 'Array contents', 'expect(items).toContainEqual(expected)'],
          ['Shape', 'Object structure', 'expect(result).toMatchObject({ id: expect.any(String) })'],
          ['Snapshot', 'UI component output (use sparingly)', 'expect(component).toMatchSnapshot()'],
          ['Async', 'Promise resolution/rejection', 'await expect(fn()).resolves.toEqual(value)']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createAmberCallout('Avoid snapshot tests for business logic. Snapshots are appropriate only for UI component rendering where visual regression matters. For business logic, use explicit assertions that describe the expected behavior.', 'Snapshot Warning'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Test Data Management
      h2('7. Test Data Management'),
      body('Poor test data management is the leading cause of flaky tests. These standards eliminate shared state and ensure deterministic test execution.'),

      createTable(
        ['Strategy', 'Standard', 'Anti-Pattern'],
        [
          ['Factories', 'Use factory functions to create test data with sensible defaults', 'Hardcoded JSON objects copied between tests'],
          ['Isolation', 'Each test creates its own data; no shared database state', 'Shared seed data that multiple tests depend on'],
          ['Cleanup', 'Use beforeEach/afterEach for setup/teardown; database transactions for rollback', 'Manual cleanup that fails silently'],
          ['Randomization', 'Use deterministic random seeds (faker with fixed seed) for generated data', 'Math.random() producing non-reproducible failures'],
          ['External data', 'Record HTTP fixtures (VCR pattern) for external API calls', 'Live API calls in tests that fail when service is down'],
          ['Time', 'Mock Date/time functions; never depend on current time', 'Tests that fail at midnight or on weekends']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Mocking Strategy
      h2('8. Mocking Strategy'),
      body('Mocking is essential for test isolation, but over-mocking creates tests that pass even when the system is broken. Follow these guidelines to mock at the right boundaries.'),

      createTable(
        ['Boundary', 'Mock Strategy', 'Rationale'],
        [
          ['Database', 'Use test containers or in-memory DB for integration tests; mock repository interface for unit tests', 'Unit tests must be fast; integration tests must verify real queries'],
          ['External APIs', 'Record and replay (VCR) for integration tests; mock HTTP client for unit tests', 'Eliminates network dependency while verifying contract compliance'],
          ['File system', 'Use in-memory file system (memfs) or temporary directories', 'Tests must not modify the real file system'],
          ['Time/Date', 'Use jest.useFakeTimers() or sinon.useFakeTimers()', 'Eliminates time-dependent failures'],
          ['Environment', 'Set environment variables in test setup; reset in teardown', 'Tests must not depend on developer machine configuration'],
          ['Internal modules', 'Prefer dependency injection over module mocking', 'Module mocking is fragile; DI makes dependencies explicit']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('The "mock boundary" rule: mock at the system boundary (database, network, file system), not at internal class boundaries. If you are mocking three internal classes to test one function, your code has a design problem, not a testing problem.', 'Mock Boundary Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. BDD Scenarios
      h2('9. BDD Scenarios'),
      body('Behavior-Driven Development (BDD) scenarios bridge the gap between business requirements and test code. They serve as living documentation that both technical and non-technical stakeholders can read.'),

      createTable(
        ['Element', 'Standard', 'Example'],
        [
          ['Feature file', 'One feature file per user story or capability', 'features/user-registration.feature'],
          ['Scenario naming', 'Describe the business outcome, not the technical action', 'Scenario: New user receives welcome email after registration'],
          ['Given steps', 'Describe preconditions using domain language', 'Given a new user with a valid email address'],
          ['When steps', 'Describe the single action being tested', 'When the user submits the registration form'],
          ['Then steps', 'Describe the expected outcome in business terms', 'Then a welcome email is sent to the user'],
          ['Step definitions', 'Reusable step implementations; no logic duplication', 'Step definitions call service layer, not UI layer']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. AI-Generated Test Validation
      h2('10. AI-Generated Test Validation'),
      body('AI tools can generate test code rapidly, but AI-generated tests carry specific risks. They may test the implementation rather than the behavior, use incorrect assertions, or miss critical edge cases.'),

      createAmberCallout('Every AI-generated test must pass human review before merge. The reviewer must verify: (1) the test name describes real behavior, (2) the AAA pattern is followed, (3) assertions are meaningful, and (4) edge cases are covered.', 'AI Test Review Required'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['AI Test Risk', 'Detection Method', 'Remediation'],
        [
          ['Tests that always pass', 'Mutation testing: if mutating code does not fail the test, the test is weak', 'Add meaningful assertions that verify specific values'],
          ['Implementation coupling', 'Refactor production code without changing behavior; if tests break, they are coupled', 'Rewrite tests to assert on outputs, not on internal calls'],
          ['Missing edge cases', 'Review boundary conditions: null, empty, max, negative, unicode', 'Add explicit edge case tests for each boundary'],
          ['Incorrect assertions', 'Manual review: does the assertion actually verify the requirement?', 'Replace generic toBeDefined() with specific value assertions'],
          ['Copy-paste duplication', 'Review for repeated setup code that should be a factory', 'Extract to shared factories and helper functions'],
          ['Hallucinated APIs', 'Test fails to compile or throws "not a function"', 'Verify all mocked APIs exist in the actual codebase']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 11. Quick Reference
      h2('11. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Naming', 'describe("Class") > it("should X when Y")', 'Names must read as sentences'],
          ['Structure', 'Arrange-Act-Assert in every test', 'One action per test'],
          ['Assertions', 'Specific value checks; avoid toBeDefined()', 'One logical assertion per test'],
          ['Data', 'Factory functions; no shared state', 'Each test creates its own data'],
          ['Mocking', 'Mock at system boundaries only', 'Prefer DI over module mocking'],
          ['BDD', 'Feature files for user stories', 'Business language, not tech jargon'],
          ['AI tests', 'Human review required; mutation testing', 'Never trust AI tests without validation']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 12. Enforcement
      h2('12. Enforcement'),
      body('Functional testing standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['ESLint Plugin', 'Test naming conventions, AAA pattern, assertion best practices', 'Pre-commit hook and CI pipeline'],
          ['Coverage Gate', 'Line and branch coverage thresholds', 'Every PR merge gate'],
          ['PR Review SOP', 'Test quality, edge case coverage, mock appropriateness', 'Every PR touching test files'],
          ['Mutation Testing', 'Test effectiveness (kill rate above 60%)', 'Weekly CI job'],
          ['Spec Validation', 'Test plan section in spec.md references these standards', 'During /specify']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with functional testing standards blocks merge via CI enforcement gates. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/testing/B04-functional-testing.docx', buffer);
  console.log('Generated: content/testing/B04-functional-testing.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
