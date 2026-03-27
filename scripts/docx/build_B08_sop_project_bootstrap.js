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
  title: 'Project Bootstrap SOP',
  description: 'Standard operating procedure for bootstrapping new projects under the SDD framework.',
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
            new TextRun({ text: 'B08-SOP-BOOTSTRAP', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 2 | Module 08', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B08-SOP-BOOTSTRAP | Module 08: Templates & SOPs',
        'Project Bootstrap SOP',
        'Standard operating procedure for scaffolding new projects with SDD framework compliance'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Purpose
      h2('1. Purpose'),
      body('This SOP defines the standard process for bootstrapping a new project within the SDD framework. It covers every step from repository creation through first spec exercise, ensuring that every new project starts with the correct standards wiring, governance structure, and tooling configuration. Following this SOP eliminates ad-hoc project setup and guarantees consistency across all teams.'),

      new Paragraph({ spacing: { after: 100 } }),

      // 2. Scope
      h2('2. Scope'),
      bodyBold('In scope: ', 'New application projects, new microservices, new platform components, and major refactors that require a fresh repository or significant restructuring.'),
      bodyBold('Out of scope: ', 'Minor feature branches within existing projects, hotfix branches, documentation-only repositories, and third-party vendor integrations that do not follow SDD practices.'),

      new Paragraph({ spacing: { after: 100 } }),

      // 3. Roles
      h2('3. Roles'),
      createTable(
        ['Role', 'Actor', 'Responsibility'],
        [
          ['Bootstrap Lead', 'Architect', 'Drives the bootstrap process end-to-end; makes structural decisions about repo layout and constitution level'],
          ['Project Sponsor', 'Engineering Manager', 'Approves the bootstrap request; assigns team members; ensures resource availability'],
          ['Delivery Coordinator', 'Scrum Master', 'Sets up ceremonies, boards, and sprint cadence; coordinates first sprint planning'],
          ['Standards Reviewer', 'Architect / Senior Dev', 'Validates that standards wiring and CI gates are correctly configured'],
          ['Tooling Support', 'DevOps / Platform Team', 'Provisions infrastructure, CI/CD pipelines, and environment access']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Before vs After comparison
      h2('4. Before vs. After: Manual Setup vs. SDD Bootstrap'),
      createTable(
        ['Aspect', 'Before (Manual Wiki)', 'After (SDD Bootstrap)'],
        [
          ['Repo creation', 'Clone a random existing project; delete irrelevant files manually', 'Run scaffolding template with pre-configured structure per B15-repo-structure'],
          ['Standards wiring', 'Copy-paste rules from a wiki page; often outdated or incomplete', 'Constitution files auto-linked from org-level L1 standards; CI validates compliance'],
          ['CI/CD setup', 'Manually create pipeline YAML; miss enforcement gates regularly', 'Template pipeline includes all enforcement gates from B05-ci-enforcement-gates'],
          ['Constitution', 'No constitution; governance is informal or absent', 'L1/L2/L3 constitution hierarchy established using B02 templates'],
          ['First spec', 'Developer starts coding immediately without a spec', 'Team runs a guided first-spec exercise using SpecKit within the first sprint'],
          ['Onboarding', 'New team members figure it out on their own', 'Onboarding SOP triggered automatically after bootstrap completion'],
          ['Time to first PR', '2-3 weeks of setup confusion', '2-3 days with automated scaffolding and clear checklists']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Process Steps
      h2('5. Process Steps'),

      h3('Step 1: Repository Creation'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['1.1', 'Create a new repository from the SDD project template', 'Architect', 'Empty repo with standard folder structure'],
          ['1.2', 'Configure branch protection rules (main, develop)', 'Architect', 'Protected branches with required reviews'],
          ['1.3', 'Set up CODEOWNERS file mapping directories to team members', 'Architect', 'CODEOWNERS file in repo root'],
          ['1.4', 'Initialize README with project name, description, and team roster', 'Architect', 'README.md with project metadata']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 2: Constitution Setup (L1-L3)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['2.1', 'Link L1 organization constitution (read-only reference)', 'Architect', 'Reference link in project docs/constitution/'],
          ['2.2', 'Create L2 platform constitution from B02-constitution-template-l2', 'Architect', 'docs/constitution/L2-platform.md'],
          ['2.3', 'Create L3 project constitution from B02-constitution-template-l3', 'Architect', 'docs/constitution/L3-project.md'],
          ['2.4', 'Review constitutions with Engineering Manager and get sign-off', 'Eng Manager', 'Signed-off constitution files committed']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 3: Standards Wiring'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['3.1', 'Configure linting rules aligned with B01 org-level standards', 'Architect', 'ESLint/Prettier/StyleLint config files'],
          ['3.2', 'Set up pre-commit hooks for format and lint checks', 'Architect', '.husky/ or .pre-commit-config.yaml'],
          ['3.3', 'Add API standards validation if project exposes APIs', 'Architect', 'OpenAPI linting configuration'],
          ['3.4', 'Wire security scanning tools per B01-security-standards', 'DevOps', 'Security scan config in CI pipeline']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 4: CI Pipeline Configuration'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['4.1', 'Create CI pipeline from enforcement gates template', 'DevOps', 'Pipeline YAML with all gates enabled'],
          ['4.2', 'Configure quality gates: lint, test, coverage, security scan', 'DevOps', 'Gate thresholds set per org standards'],
          ['4.3', 'Set up environment-specific deployment stages', 'DevOps', 'Dev/staging/production pipeline stages'],
          ['4.4', 'Validate pipeline runs successfully on an empty commit', 'DevOps', 'Green pipeline run on initial commit']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 5: SpecKit Initialization'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['5.1', 'Install SpecKit CLI and configure project settings', 'Architect', 'speckit.config.json in repo root'],
          ['5.2', 'Initialize the specs/ directory structure', 'Architect', 'specs/ folder with README and examples'],
          ['5.3', 'Configure AI provider settings for /specify command', 'Architect', '.speckit/ai-config.json (gitignored secrets)'],
          ['5.4', 'Run a test /specify command to validate setup', 'Architect', 'Sample spec generated successfully']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 6: First Spec Exercise'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['6.1', 'Select a small, well-understood feature for the first spec', 'Scrum Master', 'Backlog item selected for spec exercise'],
          ['6.2', 'Run /specify with the team to create the first real spec', 'Architect', 'First spec.md committed to specs/'],
          ['6.3', 'Review the spec against quality gates (B15-spec-quality-gates)', 'Team', 'Spec passes all quality gate checks'],
          ['6.4', 'Implement the spec and run the full CI pipeline', 'Developer', 'First PR merged with full compliance']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Completion Checklist
      h2('6. Completion Checklist'),
      createTable(
        ['Check', 'Criteria', 'Verified By'],
        [
          ['[ ]', 'Repository created with standard folder structure', 'Architect'],
          ['[ ]', 'Branch protection rules configured on main and develop', 'Architect'],
          ['[ ]', 'L1 constitution linked, L2 and L3 constitutions created and signed off', 'Eng Manager'],
          ['[ ]', 'Linting, formatting, and pre-commit hooks configured', 'Architect'],
          ['[ ]', 'CI pipeline runs green with all enforcement gates enabled', 'DevOps'],
          ['[ ]', 'SpecKit initialized and /specify command validated', 'Architect'],
          ['[ ]', 'First spec exercise completed and first PR merged', 'Scrum Master'],
          ['[ ]', 'Team onboarding SOP triggered for all team members', 'Scrum Master'],
          ['[ ]', 'Sprint ceremonies and board configured', 'Scrum Master'],
          ['[ ]', 'Project registered in the Engineering Excellence Portal', 'Eng Manager']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('A project is not considered bootstrapped until every item in this checklist is verified. Do not begin feature development until the checklist is complete.', 'Gate Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Related Documents
      h2('7. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relevance'],
        [
          ['L3 Project Constitution Template', 'B02-constitution-template-l3', 'Used in Step 2 to create project-level governance'],
          ['SpecKit Setup Guide', 'B09-tooling-speckit-setup', 'Referenced in Step 5 for SpecKit initialization'],
          ['Team Onboarding SOP', 'B08-sop-onboarding', 'Triggered after bootstrap completion for team ramp-up'],
          ['CI Enforcement Gates', 'B05-ci-enforcement-gates', 'Template for CI pipeline configuration in Step 4'],
          ['Repo Structure Template', 'B15-repo-structure', 'Defines the standard folder layout used in Step 1']
        ]
      ),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B08-sop-project-bootstrap.docx', buffer);
  console.log('Generated: content/sops/B08-sop-project-bootstrap.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
