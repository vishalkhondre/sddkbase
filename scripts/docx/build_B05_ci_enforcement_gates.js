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
const RED = 'DC2626';
const RED_LIGHT = 'FEE2E2';

// Constants
const PAGE_WIDTH = 9360; // Content width in DXA (8.5" - 2*0.75" margins)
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

// Helper: Warning callout (amber)
function createWarningCallout(text, title) {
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

// Helper: Danger callout (red)
function createDangerCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: RED })],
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
        shading: { fill: RED_LIGHT, type: ShadingType.CLEAR, color: RED_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: RED },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: RED },
          left: { style: BorderStyle.SINGLE, size: 20, color: RED },
          right: { style: BorderStyle.SINGLE, size: 4, color: RED }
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

// Helper: Section heading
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
  title: 'CI/CD Enforcement Gates Guide',
  description: 'Comprehensive guide to CI/CD enforcement gates for automated quality, security, and compliance validation across all pipeline stages.',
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
            new TextRun({ text: 'B05-CI-GATES', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 1 | Module 05', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B05-CI-GATES | Module 05: Automated Enforcement (CI)',
        'CI/CD Enforcement Gates Guide',
        'Automated quality, security, and compliance gates across all pipeline stages'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the CI/CD enforcement gates that protect code quality, security, and compliance across all pipeline stages. Every code change must pass through these automated gates before reaching production. Gates are non-negotiable checkpoints that replace manual review bottlenecks with deterministic, repeatable validation.'),
      body('CI enforcement gates are the automated backbone of the SDD framework. They verify that every commit, pull request, and deployment adheres to organizational standards defined in L1-L3 constitutions. When a gate fails, the pipeline stops. There is no manual override without a formal deviation request.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Traditional vs AI-Accelerated SDD
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Gate definition', 'Ad-hoc per project; CI config varies across repos', 'Standardized gate catalog enforced via shared pipeline templates'],
          ['Quality checks', 'Manual code review catches issues after development', 'Automated gates catch issues at commit time; AI-assisted review adds depth'],
          ['Security scanning', 'Periodic security audits; SAST run quarterly', 'SAST/DAST/SCA run on every PR; blocking gates prevent insecure merges'],
          ['Spec validation', 'No formal spec; requirements live in tickets', 'spec.md completeness validated by CI; incomplete specs block implementation'],
          ['Constitution compliance', 'Standards documented in wikis; compliance is honor-system', 'L1-L3 constitution rules encoded as CI checks; violations block merge'],
          ['Bypass process', 'Developers disable checks locally; no audit trail', 'Formal deviation workflow with approval chain and time-boxed exceptions']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Automate All Gates: ', 'Every quality, security, and compliance check must be automated and run without human intervention. Manual gates create bottlenecks and are prone to human error. If a check cannot be automated today, create a ticket to automate it and use a temporary manual gate with an expiration date.'),
      bodyBold('P2 — Fail Fast: ', 'Run the cheapest and fastest checks first. Lint and format checks run in seconds; place them in pre-commit hooks. Unit tests run in minutes; place them in the PR pipeline. Integration tests and security scans take longer; run them in parallel after fast checks pass. A developer should know within 60 seconds if their commit has obvious issues.'),
      bodyBold('P3 — Constitution Compliance: ', 'Every gate traces back to a rule in the L1 (organization), L2 (platform), or L3 (project) constitution. Gates without constitutional authority must not exist. This prevents gate sprawl and ensures every check has a documented rationale and an accountable owner.'),
      bodyBold('P4 — Spec Validation: ', 'In the SDD workflow, code is generated from specifications. The CI pipeline must validate that spec.md files are complete, well-formed, and approved before implementation begins. Code PRs must reference an approved spec. This gate prevents "code-first" drift.'),
      bodyBold('P5 — Zero Manual Bypasses: ', 'No developer, tech lead, or manager can bypass a gate without a formal deviation request. Deviation requests are logged, time-boxed, and reviewed. Bypassed gates without deviation requests trigger an audit alert. The system assumes all bypasses are unauthorized unless proven otherwise.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Lint and Format Gates'),
      body('Lint and format gates verify that code follows syntactic and stylistic standards before any functional validation occurs.'),
      createTable(
        ['Check', 'Tool Examples', 'Threshold', 'Stage'],
        [
          ['Code linting', 'ESLint, Pylint, RuboCop, golangci-lint', 'Zero errors; warnings allowed with justification', 'Pre-commit'],
          ['Code formatting', 'Prettier, Black, gofmt, rustfmt', 'All files must match formatter output', 'Pre-commit'],
          ['Import ordering', 'isort, eslint-plugin-import', 'Imports sorted per project config', 'Pre-commit'],
          ['Type checking', 'TypeScript tsc, mypy, Pyright', 'Zero type errors', 'PR pipeline'],
          ['Commit message format', 'commitlint, Conventional Commits', 'Must match conventional commit pattern', 'Pre-commit hook']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Unit Test Gates'),
      body('Unit tests validate individual functions and components in isolation. They must run fast and provide immediate feedback.'),
      createTable(
        ['Check', 'Threshold', 'Stage', 'Blocking'],
        [
          ['Unit test pass rate', '100% of existing tests must pass', 'PR pipeline', 'Yes — merge blocked'],
          ['New code test coverage', 'New files must have minimum 80% line coverage', 'PR pipeline', 'Yes — merge blocked'],
          ['Test execution time', 'Unit test suite must complete in under 5 minutes', 'PR pipeline', 'Warning only'],
          ['Snapshot tests', 'Updated snapshots must be committed with the PR', 'PR pipeline', 'Yes — merge blocked']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Integration Test Gates'),
      body('Integration tests validate that components work together correctly. They run after unit tests pass.'),
      createTable(
        ['Check', 'Threshold', 'Stage', 'Blocking'],
        [
          ['API contract tests', 'All contract tests must pass', 'PR pipeline', 'Yes — merge blocked'],
          ['Database migration tests', 'Migrations must apply and rollback cleanly', 'PR pipeline', 'Yes — merge blocked'],
          ['Service integration tests', 'All inter-service tests must pass', 'Merge pipeline', 'Yes — deploy blocked'],
          ['E2E smoke tests', 'Critical path tests must pass', 'Deploy pipeline', 'Yes — deploy blocked']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Code Coverage Thresholds'),
      body('Coverage gates ensure that test coverage does not regress over time. Coverage is measured at the project level and the diff level.'),
      createTable(
        ['Metric', 'Minimum Threshold', 'Measurement', 'Blocking'],
        [
          ['Overall line coverage', '70% (target 80%)', 'Entire codebase', 'Yes if below 70%'],
          ['Overall branch coverage', '60% (target 70%)', 'Entire codebase', 'Yes if below 60%'],
          ['Diff line coverage', '80%', 'Changed lines only', 'Yes — merge blocked'],
          ['Diff branch coverage', '70%', 'Changed branches only', 'Yes — merge blocked'],
          ['Coverage trend', 'Must not decrease by more than 1%', 'Compared to main branch', 'Warning at 0.5%, block at 1%']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Security Scanning'),
      body('Security gates identify vulnerabilities before they reach production. Three categories of security scanning run on every PR.'),

      bodyBold('SAST (Static Application Security Testing): ', 'Analyzes source code for security vulnerabilities without executing the application. Tools: Semgrep, SonarQube, CodeQL, Snyk Code. Runs on every PR. Blocks merge on High or Critical findings.'),
      bodyBold('DAST (Dynamic Application Security Testing): ', 'Tests running applications for vulnerabilities by simulating attacks. Tools: OWASP ZAP, Burp Suite. Runs on staging deployments. Blocks production deploy on High or Critical findings.'),
      bodyBold('SCA (Software Composition Analysis): ', 'Scans dependencies for known vulnerabilities. Tools: Snyk, Dependabot, Trivy. Runs on every PR. Blocks merge if any dependency has a Critical CVE with no available patch.'),

      createTable(
        ['Scan Type', 'Tool Examples', 'When', 'Block Threshold'],
        [
          ['SAST', 'Semgrep, SonarQube, CodeQL', 'Every PR', 'High or Critical findings'],
          ['DAST', 'OWASP ZAP, Burp Suite', 'Staging deploy', 'High or Critical findings'],
          ['SCA', 'Snyk, Dependabot, Trivy', 'Every PR', 'Critical CVE with no patch'],
          ['Secret detection', 'GitLeaks, TruffleHog', 'Pre-commit + PR', 'Any detected secret'],
          ['License compliance', 'FOSSA, license-checker', 'Every PR', 'Copyleft license detected']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Spec Validation'),
      body('Spec validation gates ensure that SDD specifications are complete and well-formed before implementation begins. These gates are unique to the SDD workflow and have no equivalent in traditional CI/CD.'),
      createTable(
        ['Check', 'What It Validates', 'When', 'Blocking'],
        [
          ['Spec completeness', 'All required sections present in spec.md (purpose, scope, requirements, acceptance criteria)', 'PR for spec files', 'Yes — spec PR blocked'],
          ['Spec approval', 'spec.md has been reviewed and approved by product owner and architect', 'PR for implementation code', 'Yes — code PR blocked'],
          ['Spec-code linkage', 'Implementation PR references an approved spec via commit message or PR description', 'PR for implementation code', 'Yes — code PR blocked'],
          ['Acceptance criteria format', 'Each acceptance criterion is testable and follows Given/When/Then format', 'PR for spec files', 'Warning only'],
          ['Spec freshness', 'spec.md was updated within the last 30 days if implementation is ongoing', 'Weekly scheduled check', 'Warning only']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 Constitution Compliance'),
      body('Constitution compliance gates verify that code changes adhere to the rules defined in L1 (organization), L2 (platform), and L3 (project) constitutions.'),
      createTable(
        ['Level', 'What It Checks', 'Examples', 'Blocking'],
        [
          ['L1 — Organization', 'Cross-cutting standards that apply to all teams', 'API naming conventions, error envelope format, auth patterns', 'Yes — merge blocked'],
          ['L2 — Platform', 'Platform-specific standards for a product area', 'Database naming, shared library usage, event schema format', 'Yes — merge blocked'],
          ['L3 — Project', 'Project-specific conventions and patterns', 'File structure, component naming, state management approach', 'Yes — merge blocked']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Constitution compliance checks are implemented as custom linting rules or CI scripts that parse code against the constitution YAML/JSON definitions. Each rule must reference its constitution clause ID for traceability.', 'Implementation Note'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Breaking Change Detection'),
      body('Breaking change gates prevent unintentional backward-incompatible changes to APIs, database schemas, and shared contracts.'),
      createTable(
        ['Check', 'What It Detects', 'Tool Examples', 'Blocking'],
        [
          ['API breaking changes', 'Removed endpoints, changed response types, removed fields', 'openapi-diff, Optic', 'Yes — merge blocked'],
          ['Database schema breaking', 'Dropped columns, changed types without migration', 'Atlas, Flyway validate', 'Yes — merge blocked'],
          ['Event schema breaking', 'Changed event payload structure, removed fields', 'Schema registry validation', 'Yes — merge blocked'],
          ['Shared library API', 'Removed or changed public method signatures', 'API extractor, Semver checks', 'Yes — merge blocked']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 Performance Budget'),
      body('Performance budget gates ensure that changes do not degrade application performance beyond acceptable thresholds.'),
      createTable(
        ['Metric', 'Budget', 'Measurement Tool', 'Blocking'],
        [
          ['Bundle size', 'Must not increase by more than 5% without justification', 'Webpack Bundle Analyzer, size-limit', 'Yes — merge blocked'],
          ['Lighthouse score', 'Performance score must remain above 85', 'Lighthouse CI', 'Warning at 85, block at 75'],
          ['API response time', 'P95 latency must not increase by more than 10%', 'k6, Artillery', 'Yes — deploy blocked'],
          ['Core Web Vitals', 'LCP < 2.5s, FID < 100ms, CLS < 0.1', 'web-vitals, Lighthouse', 'Warning only (trending)'],
          ['Memory usage', 'Must not increase by more than 15%', 'Clinic.js, heapdump analysis', 'Warning only']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 Documentation Checks'),
      body('Documentation gates ensure that code changes are accompanied by appropriate documentation updates.'),
      createTable(
        ['Check', 'What It Validates', 'When', 'Blocking'],
        [
          ['README update', 'README updated when public API changes', 'PR pipeline', 'Warning only'],
          ['CHANGELOG entry', 'CHANGELOG updated for user-facing changes', 'PR pipeline', 'Yes — merge blocked'],
          ['API docs generation', 'OpenAPI spec regenerated and committed', 'PR pipeline', 'Yes if API changed'],
          ['JSDoc / docstring coverage', 'Public functions must have documentation', 'PR pipeline', 'Warning only'],
          ['Migration guide', 'Breaking changes must include migration instructions', 'PR pipeline', 'Yes if breaking change']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Gate Configuration per Pipeline Stage
      h2('5. Gate Configuration per Pipeline Stage'),
      body('Gates are distributed across four pipeline stages. Each stage runs sequentially; a failure at any stage stops the pipeline.'),

      h3('5.1 Pre-Commit (Local Developer Machine)'),
      body('Pre-commit hooks run on the developer machine before a commit is created. They catch the cheapest issues first.'),
      createTable(
        ['Gate', 'Tool', 'Max Duration'],
        [
          ['Code formatting', 'Prettier / Black / gofmt', '< 5 seconds'],
          ['Code linting (staged files only)', 'lint-staged + ESLint / Pylint', '< 15 seconds'],
          ['Commit message format', 'commitlint', '< 1 second'],
          ['Secret detection', 'GitLeaks pre-commit hook', '< 5 seconds'],
          ['Import ordering', 'isort / eslint-plugin-import', '< 3 seconds']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 PR Pipeline (Triggered on Pull Request)'),
      body('The PR pipeline runs the full quality validation suite. All gates must pass before the PR can be merged.'),
      createTable(
        ['Gate', 'Tool', 'Max Duration', 'Blocking'],
        [
          ['Lint (full codebase)', 'ESLint / Pylint', '< 2 minutes', 'Yes'],
          ['Type checking', 'tsc / mypy', '< 3 minutes', 'Yes'],
          ['Unit tests + coverage', 'Jest / pytest + Istanbul / coverage.py', '< 5 minutes', 'Yes'],
          ['Integration tests', 'Jest / pytest with test containers', '< 10 minutes', 'Yes'],
          ['SAST security scan', 'Semgrep / SonarQube', '< 5 minutes', 'Yes (High/Critical)'],
          ['SCA dependency scan', 'Snyk / Dependabot', '< 3 minutes', 'Yes (Critical CVE)'],
          ['Spec validation', 'Custom CI script', '< 1 minute', 'Yes'],
          ['Constitution compliance', 'Custom linting rules', '< 2 minutes', 'Yes'],
          ['Breaking change detection', 'openapi-diff / API extractor', '< 2 minutes', 'Yes'],
          ['Bundle size check', 'size-limit / bundlewatch', '< 2 minutes', 'Yes'],
          ['Documentation check', 'Custom CI script', '< 1 minute', 'Warning']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('5.3 Merge Pipeline (Triggered on Merge to Main)'),
      body('The merge pipeline runs after a PR is approved and merged. It validates the integrated state of the main branch.'),
      createTable(
        ['Gate', 'Tool', 'Max Duration', 'Blocking'],
        [
          ['Full test suite', 'Jest / pytest (all tests)', '< 15 minutes', 'Yes — deploy blocked'],
          ['Service integration tests', 'Docker Compose test environment', '< 10 minutes', 'Yes — deploy blocked'],
          ['DAST security scan', 'OWASP ZAP against staging', '< 15 minutes', 'Yes (High/Critical)'],
          ['Performance regression', 'k6 / Artillery benchmark', '< 10 minutes', 'Yes (> 10% regression)'],
          ['Lighthouse CI', 'Lighthouse CI (if frontend)', '< 5 minutes', 'Warning at 85']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('5.4 Deploy Pipeline (Triggered on Release)'),
      body('The deploy pipeline runs final validation before production deployment. These are the last line of defense.'),
      createTable(
        ['Gate', 'Tool', 'Max Duration', 'Blocking'],
        [
          ['E2E smoke tests', 'Playwright / Cypress', '< 10 minutes', 'Yes — deploy blocked'],
          ['Infrastructure validation', 'Terraform plan / CloudFormation validate', '< 5 minutes', 'Yes — deploy blocked'],
          ['Container image scan', 'Trivy / Snyk Container', '< 3 minutes', 'Yes (Critical CVE)'],
          ['Deployment approval', 'GitHub Environment protection rule', 'Manual', 'Yes — requires approval'],
          ['Canary health check', 'Custom health endpoint monitor', '< 15 minutes', 'Yes — rollback triggered']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Bypass/Override Process
      h2('6. Bypass and Override Process'),
      body('Gates must not be bypassed without authorization. The deviation workflow provides a formal process for temporary exemptions.'),

      createDangerCallout('Disabling CI gates, force-merging past failing checks, or pushing directly to protected branches without a deviation request is a compliance violation. All bypass events are logged and reviewed.', 'Zero Tolerance Policy'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('6.1 Deviation Workflow Integration'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['1', 'Developer identifies a gate failure that cannot be resolved immediately', 'Developer', 'Deviation request submitted'],
          ['2', 'Deviation request includes: gate name, reason, risk assessment, remediation plan, requested duration', 'Developer', 'Deviation form (B08-tpl-deviation)'],
          ['3', 'Tech lead reviews risk assessment and remediation plan', 'Tech Lead', 'Approval or rejection'],
          ['4', 'If approved, CI pipeline is configured with a time-boxed exception for the specific gate', 'DevOps / Release Manager', 'Pipeline updated with expiry date'],
          ['5', 'Exception is logged in the deviation registry with auto-expiry', 'Automated', 'Audit trail entry'],
          ['6', 'Remediation plan is tracked as a ticket with a due date', 'Developer', 'Ticket created'],
          ['7', 'Exception auto-expires; gate is re-enabled. If fix is not complete, a new deviation is required', 'Automated', 'Gate re-enabled']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createWarningCallout('Deviation requests are time-boxed to a maximum of 14 days. Extensions require re-approval. No deviation can be permanent. If a gate is consistently causing deviations, the gate itself must be reviewed for feasibility.', 'Time-Boxing Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. SDD Workflow Integration
      h2('7. SDD Workflow Integration'),
      body('CI enforcement gates integrate deeply with the SDD workflow. The /specify and /implement commands interact with the pipeline at multiple points.'),

      h3('7.1 /specify Phase'),
      body('When a developer runs /specify to create a specification, the following gates activate:'),
      createTable(
        ['Gate', 'What It Checks', 'Result'],
        [
          ['Spec template validation', 'spec.md follows the correct template for the spec type (feature, bugfix, refactor, API, UI, migration)', 'Blocks spec PR if template is wrong'],
          ['Required sections check', 'All mandatory sections are present and non-empty: Purpose, Scope, Requirements, Acceptance Criteria, Test Strategy', 'Blocks spec PR if sections missing'],
          ['Constitution reference check', 'spec.md references applicable L1/L2/L3 constitution rules that the implementation must follow', 'Warning if no constitution references'],
          ['Acceptance criteria format', 'Each acceptance criterion follows the Given/When/Then pattern and is testable', 'Warning if format is incorrect'],
          ['Reviewer assignment', 'spec.md PR is auto-assigned to the correct reviewers based on affected domains', 'Auto-assigns reviewers']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('7.2 /implement Phase'),
      body('When a developer runs /implement to generate code from an approved spec, the following gates activate:'),
      createTable(
        ['Gate', 'What It Checks', 'Result'],
        [
          ['Spec approval verification', 'The referenced spec.md PR has been approved and merged', 'Blocks code PR if spec not approved'],
          ['Spec-to-code traceability', 'Code PR description or commit messages reference the spec slug', 'Blocks code PR if no reference'],
          ['Implementation completeness', 'All requirements listed in spec.md have corresponding code and tests', 'Warning if coverage is incomplete'],
          ['Generated test validation', 'Tests generated from acceptance criteria all pass', 'Blocks code PR if tests fail'],
          ['Constitution compliance scan', 'Generated code follows all constitution rules referenced in the spec', 'Blocks code PR on violations']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('The SDD workflow creates a traceable chain: Spec -> Code -> Tests -> Deploy. CI gates validate every link in this chain. A code PR without a spec reference is treated as unauthorized implementation and is blocked by default.', 'Traceability Chain'),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Good and Bad Examples
      h2('8. Good and Bad Examples'),

      h3('8.1 Pipeline Configuration'),
      createTable(
        ['Scenario', 'Good Practice', 'Bad Practice', 'Why'],
        [
          ['Gate ordering', 'Lint -> Unit Tests -> Integration -> Security -> Deploy', 'All checks in parallel with no ordering', 'Fast checks should fail first to save compute and developer time'],
          ['Coverage thresholds', 'Set diff coverage at 80% and overall at 70%', 'Set overall coverage at 95% or 0%', '95% causes gate fatigue; 0% means no protection'],
          ['Security scan results', 'Block on High/Critical; track Medium as tech debt', 'Block on all severities or ignore all findings', 'Blocking on Low creates noise; ignoring all creates risk'],
          ['Gate timeout', 'Set explicit timeouts (5 min for unit tests)', 'No timeout — let gates run indefinitely', 'Hung pipelines block the team and waste CI resources'],
          ['Branch protection', 'Require status checks + 1 approval + no force push', 'Allow force push and self-approval', 'Undermines the entire gate system']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('8.2 Deviation Handling'),
      createTable(
        ['Scenario', 'Good Practice', 'Bad Practice', 'Why'],
        [
          ['Flaky test', 'Submit deviation with quarantine plan; fix within 7 days', 'Add retry: 3 to the test and forget about it', 'Retries mask real failures; flaky tests erode trust in the pipeline'],
          ['Security finding', 'Assess risk, file deviation if false positive, add to allowlist with comment', 'Add a blanket ignore rule for the scanner', 'Blanket ignores suppress real vulnerabilities'],
          ['Coverage drop', 'Write missing tests before merging or file deviation with plan', 'Reduce the coverage threshold in CI config', 'Threshold reduction is permanent gate weakening'],
          ['Urgent hotfix', 'Use emergency deviation with 24-hour expiry and post-mortem', 'Push to main directly, bypassing all checks', 'Direct pushes leave no audit trail and skip security scans']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Quick Reference
      h2('9. Quick Reference'),
      createTable(
        ['Stage', 'Gates', 'Max Total Duration', 'Key Rule'],
        [
          ['Pre-commit', 'Format, Lint (staged), Commit msg, Secrets', '< 30 seconds', 'Must be instant; developers skip slow hooks'],
          ['PR Pipeline', 'Lint, Types, Unit Tests, Coverage, SAST, SCA, Spec, Constitution, Breaking Changes, Bundle Size', '< 20 minutes', 'All must pass to merge; no exceptions without deviation'],
          ['Merge Pipeline', 'Full tests, Integration, DAST, Performance, Lighthouse', '< 30 minutes', 'Validates integrated state; blocks deploy on failure'],
          ['Deploy Pipeline', 'E2E Smoke, Container Scan, Infra Validate, Approval, Canary', '< 30 minutes', 'Last defense; includes manual approval gate']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      createCallout('Total pipeline duration from PR creation to production deploy should not exceed 60 minutes for standard changes. Optimize the slowest gates first. If a gate consistently takes longer than its budget, escalate to the platform engineering team.', 'Pipeline SLA'),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. Enforcement
      h2('10. Enforcement'),
      body('CI enforcement gates are themselves enforced through multiple mechanisms to prevent erosion:'),
      createTable(
        ['Mechanism', 'What It Enforces', 'When'],
        [
          ['Branch protection rules', 'All required status checks must pass before merge; no force push to main', 'Always active'],
          ['Pipeline-as-code', 'CI configuration is version-controlled; changes to pipeline config require review', 'Every PR touching CI config'],
          ['Gate drift detection', 'Scheduled job compares active gates against the canonical gate catalog', 'Daily scheduled run'],
          ['Deviation registry audit', 'Reviews all active deviations; flags expired exceptions still in effect', 'Weekly automated audit'],
          ['Gate effectiveness metrics', 'Tracks gate pass/fail rates, false positive rates, and time-to-fix', 'Monthly platform review'],
          ['Bypass alert', 'Detects force-merges, direct pushes, or disabled branch protection', 'Real-time alert']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createDangerCallout('Modifying the CI pipeline configuration to weaken or remove gates without going through the governance change process (B02-deviation-workflow) is treated as a compliance violation and is subject to audit review.', 'Compliance Warning'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B05-ci-enforcement-gates.docx', buffer);
  console.log('Generated: content/standards/B05-ci-enforcement-gates.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
