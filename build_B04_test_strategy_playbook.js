const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
} = docx;

// Design system colors (NO # prefix per CLAUDE.md)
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

// Constants
const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

// Helper: Create a callout box with left teal border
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

// Helper: Standard data table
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

// Helper: Cover block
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

// Build the document
const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Test Strategy Playbook',
  description: 'Strategic playbook for test automation covering the test pyramid, test types, coverage targets, tool selection, and CI integration.',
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
            new TextRun({ text: 'B04-TEST-STRATEGY', font: 'Calibri', size: 16, color: SLATE_600 }),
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
      // Cover block
      createCoverBlock(
        'B04-TEST-STRATEGY | Module 04: Test Automation Layer',
        'Test Strategy Playbook',
        'Comprehensive test automation strategy covering the test pyramid, AI-generated code testing, coverage targets, and CI integration'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Executive Summary
      h2('1. Executive Summary'),
      body('This playbook defines the test automation strategy for all product teams. It establishes the test pyramid as the foundational model, defines coverage targets per layer, specifies tooling choices, and outlines how testing integrates into the CI/CD pipeline. Special attention is given to testing AI-generated code, which introduces new risks around hallucinated logic and subtly incorrect implementations.'),
      body('Testing is not optional. Every feature, bugfix, and refactor spec must include a test plan. The test pyramid ensures that teams invest testing effort where it delivers the most value: fast, isolated unit tests at the base, targeted integration tests in the middle, and selective end-to-end tests at the top.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Before AI vs With SDD
      h2('2. Before AI vs. With SDD Testing'),
      createTable(
        ['Aspect', 'Before AI (Traditional)', 'With SDD (AI-Accelerated)'],
        [
          ['Test planning', 'Tests written after code, often as afterthought', 'Test plan defined in spec.md before any code is generated'],
          ['Unit tests', 'Developer writes tests manually; coverage varies', 'AI generates tests from spec; developer validates correctness'],
          ['Integration tests', 'Written ad-hoc when bugs surface', 'Contract tests generated from API specs; run on every PR'],
          ['E2E tests', 'Large, fragile suites maintained by QA', 'Targeted E2E for critical paths; AI helps generate page objects'],
          ['Coverage enforcement', 'Optional, often ignored', 'CI gates block merge below threshold; tracked per module'],
          ['Test data', 'Shared databases, flaky state', 'Isolated fixtures generated per test; deterministic setup'],
          ['AI code validation', 'Not applicable', 'Mutation testing and property-based tests catch AI hallucinations']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Test Pyramid
      h2('3. The Test Pyramid'),
      body('The test pyramid is the organizing principle for all test automation. It prioritizes fast, cheap, reliable tests at the bottom and reserves slow, expensive tests for scenarios that cannot be covered at lower levels.'),

      createTable(
        ['Layer', 'Scope', 'Speed', 'Cost', 'Target Coverage'],
        [
          ['Unit Tests (Base)', 'Single function or class in isolation', 'Milliseconds', 'Very Low', '80%+ line coverage'],
          ['Integration Tests (Middle)', 'Component interactions, API contracts, DB queries', 'Seconds', 'Low', 'All API endpoints, all DB operations'],
          ['E2E Tests (Top)', 'Full user workflows through the UI or API', 'Minutes', 'High', 'Top 10 critical user journeys'],
          ['Contract Tests', 'API provider-consumer compatibility', 'Seconds', 'Low', 'All inter-service boundaries'],
          ['Performance Tests', 'Load, stress, and benchmark validation', 'Minutes', 'Medium', 'All user-facing endpoints']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('The ratio should be approximately 70% unit, 20% integration, 10% E2E. Teams that invert this pyramid (heavy E2E, light unit) will experience slow pipelines, flaky tests, and poor developer experience.', 'Pyramid Ratio'),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Test Types
      h2('4. Test Types'),

      h3('4.1 Unit Tests'),
      body('Unit tests validate individual functions, methods, or classes in complete isolation. All external dependencies (databases, APIs, file systems) must be mocked or stubbed.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Naming convention', 'describe("ComponentName") > it("should [expected behavior] when [condition]")'],
          ['Pattern', 'Arrange-Act-Assert (AAA) — three distinct sections per test'],
          ['Isolation', 'No shared state between tests; each test sets up and tears down independently'],
          ['Speed target', 'Full unit suite completes in under 60 seconds'],
          ['Coverage gate', '80% line coverage minimum; 90% for critical business logic modules']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Integration Tests'),
      body('Integration tests validate that components work correctly together. They test real database queries, API endpoint handlers, message queue consumers, and third-party service interactions.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Database tests', 'Use test containers or in-memory databases; never share with other tests'],
          ['API tests', 'Test the full request-response cycle through the HTTP layer'],
          ['External services', 'Use recorded fixtures (VCR pattern) or contract stubs'],
          ['Speed target', 'Full integration suite completes in under 5 minutes'],
          ['Parallelism', 'Tests must be parallelizable; no ordering dependencies']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 End-to-End Tests'),
      body('E2E tests validate complete user journeys through the entire application stack. They are expensive to write and maintain, so they must be reserved for the highest-value scenarios.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Scope', 'Top 10 critical user journeys only; do not attempt full UI coverage'],
          ['Tooling', 'Playwright or Cypress for web; Appium for mobile'],
          ['Data setup', 'API-based setup (not UI clicks); deterministic test data'],
          ['Retry policy', 'Automatic retry on infrastructure flakes; max 2 retries'],
          ['Speed target', 'Full E2E suite completes in under 15 minutes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Contract Tests'),
      body('Contract tests validate that API providers and consumers agree on the shape of requests and responses. They prevent integration failures when services evolve independently.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Framework', 'Pact or similar consumer-driven contract testing tool'],
          ['Scope', 'Every inter-service API boundary must have contract tests'],
          ['Provider verification', 'Run on every PR to the provider service'],
          ['Consumer generation', 'Consumer generates contracts; provider verifies them'],
          ['Breaking changes', 'Contract test failure blocks merge; no exceptions']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. AI-Generated Code Testing
      h2('5. Testing AI-Generated Code'),
      body('AI-generated code introduces specific risks that traditional testing does not address. AI models can produce code that looks correct, passes basic tests, but contains subtle logic errors, security vulnerabilities, or performance issues.'),

      createAmberCallout('AI-generated code requires additional test scrutiny. Do not trust AI-generated tests to validate AI-generated code without human review of both the test logic and the implementation.', 'Warning: AI Code Risk'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['Risk', 'Mitigation Strategy', 'Test Type'],
        [
          ['Hallucinated logic', 'Property-based testing to validate invariants', 'Unit + Property'],
          ['Incorrect edge cases', 'Boundary value analysis with explicit edge case tests', 'Unit'],
          ['Security gaps', 'SAST scanning + OWASP test suite on all AI-generated endpoints', 'Security'],
          ['Performance regression', 'Benchmark tests comparing AI output to baseline', 'Performance'],
          ['Subtle type errors', 'Strict TypeScript checks + runtime validation', 'Static Analysis'],
          ['Over-engineered solutions', 'Mutation testing to verify tests catch meaningful changes', 'Mutation']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Coverage Targets
      h2('6. Coverage Targets'),
      body('Coverage targets are enforced via CI gates. Teams must meet minimum thresholds to merge code. Coverage is measured per module, not per repository.'),

      createTable(
        ['Module Type', 'Line Coverage', 'Branch Coverage', 'Critical Path Coverage'],
        [
          ['Business logic', '80%', '75%', '100%'],
          ['API controllers', '75%', '70%', '100%'],
          ['UI components', '70%', '65%', '90%'],
          ['Utility libraries', '90%', '85%', '100%'],
          ['Infrastructure/config', '60%', '50%', 'N/A'],
          ['AI-generated modules', '85%', '80%', '100%']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('AI-generated modules require higher coverage thresholds (85%+ line, 80%+ branch) because the code was not written with human intent. Higher coverage compensates for the lack of deep understanding during authoring.', 'Why Higher Coverage for AI Code'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Tool Selection
      h2('7. Tool Selection'),
      createTable(
        ['Category', 'Recommended Tool', 'Alternative', 'Notes'],
        [
          ['Unit testing', 'Jest / Vitest', 'Mocha + Chai', 'Vitest preferred for Vite-based projects'],
          ['Integration testing', 'Jest + Supertest', 'Mocha + Supertest', 'Supertest for HTTP endpoint testing'],
          ['E2E testing', 'Playwright', 'Cypress', 'Playwright for cross-browser; Cypress for component testing'],
          ['Contract testing', 'Pact', 'Spring Cloud Contract', 'Pact for polyglot; Spring CC for Java-only'],
          ['Performance testing', 'k6', 'Artillery / JMeter', 'k6 for developer-friendly scripting'],
          ['Security testing', 'Snyk + OWASP ZAP', 'SonarQube', 'See B04-security-testing for full details'],
          ['Mutation testing', 'Stryker', 'PIT (Java)', 'Validates test effectiveness'],
          ['Coverage reporting', 'Istanbul / c8', 'JaCoCo (Java)', 'Integrated with CI dashboard']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. CI Integration
      h2('8. CI Integration'),
      body('All test types must run as part of the CI/CD pipeline. The pipeline enforces quality gates that block merges when tests fail or coverage drops below thresholds.'),

      createTable(
        ['Pipeline Stage', 'Tests Run', 'Timeout', 'Failure Action'],
        [
          ['Pre-commit', 'Lint + affected unit tests', '30 seconds', 'Block commit'],
          ['PR Build', 'Full unit + integration + contract tests', '10 minutes', 'Block merge'],
          ['Nightly Build', 'Full E2E + performance + security scans', '30 minutes', 'Alert team; create issue'],
          ['Release Gate', 'Smoke tests + regression suite', '15 minutes', 'Block release'],
          ['Post-Deploy', 'Health checks + synthetic monitoring', '5 minutes', 'Auto-rollback on failure']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Tests that flake more than 3 times in a 30-day window must be quarantined, fixed, or removed. Flaky tests erode trust in the test suite and train developers to ignore failures.', 'Flaky Test Policy'),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Quick Reference
      h2('9. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Pyramid ratio', '70% unit / 20% integration / 10% E2E', 'Never invert the pyramid'],
          ['Unit coverage', '80% minimum (85% for AI-generated)', 'CI gate blocks below threshold'],
          ['Integration scope', 'All API endpoints, all DB operations', 'Use test containers for isolation'],
          ['E2E scope', 'Top 10 critical journeys', 'API-based setup, not UI clicks'],
          ['AI code testing', 'Property-based + mutation testing', 'Never trust AI tests alone'],
          ['CI integration', 'Unit+integration on PR, E2E nightly', 'Flaky tests quarantined after 3 failures'],
          ['Tool chain', 'Jest/Vitest + Playwright + Pact + k6', 'Standardized across all teams']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. Enforcement
      h2('10. Enforcement'),
      body('Test strategy compliance is enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['CI Coverage Gate', 'Line and branch coverage meet thresholds', 'Every PR'],
          ['PR Review SOP', 'Test plan exists, test quality reviewed', 'Every PR'],
          ['Quarterly Audit', 'Test pyramid health, flaky test ratio, coverage trends', 'Quarterly'],
          ['Spec Validation', 'Test plan section present in spec.md', 'During /specify'],
          ['Mutation Score', 'Test effectiveness above 60% mutation kill rate', 'Weekly CI job']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with test strategy blocks merge via CI enforcement gates. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/testing/B04-test-strategy-playbook.docx', buffer);
  console.log('Generated: content/testing/B04-test-strategy-playbook.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
