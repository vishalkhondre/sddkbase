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

function placeholder(text) {
  return new Paragraph({
    children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_600, italics: true })],
    spacing: { after: 120 }
  });
}

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'L3 Project Constitution Template',
  description: 'L3 Project Constitution Template for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B02-CONST-L3', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 1 | Module 02', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B02-CONST-L3 | Module 02: Governance Layer',
        'L3 Project Constitution Template',
        'Reusable template for project-specific decisions: branching, testing, deployment, and team roster'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('How to Use This Template'),
      createCallout('This template extends both L1 (organization) and L2 (platform) constitutions. All parent rules are inherited automatically. This template captures project-specific decisions that do not belong at the platform level. Replace all [PLACEHOLDER] markers. Remove grey italic instructions before finalizing.', 'Template Instructions'),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Document Control
      h2('1. Document Control'),
      createTable(
        ['Field', 'Value'],
        [
          ['Document Title', '[PROJECT NAME] Project Constitution'],
          ['Constitution Level', 'L3 - Project'],
          ['Parent L2 Constitution', '[PLACEHOLDER: Reference to parent L2 platform constitution]'],
          ['Parent L1 Constitution', '[PLACEHOLDER: Reference to L1 organization constitution]'],
          ['Project Lead', '[PLACEHOLDER: Tech lead or project owner name]'],
          ['Effective Date', '[PLACEHOLDER: YYYY-MM-DD]'],
          ['Sprint Review Cycle', '[PLACEHOLDER: Every N sprints]'],
          ['Version', '1.0']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Project Identity
      h2('2. Project Identity'),
      h3('2.1 Project Name'),
      placeholder('[PLACEHOLDER: Enter your project name]'),
      h3('2.2 Project Purpose'),
      placeholder('[PLACEHOLDER: What does this project deliver? 2-3 sentences describing the business value.]'),
      h3('2.3 Project Scope'),
      placeholder('[PLACEHOLDER: What services, features, or components does this project own? What is explicitly out of scope?]'),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Team Roster
      h2('3. Team Roster'),
      createTable(
        ['Role', 'Name', 'Responsibility', 'Availability'],
        [
          ['Tech Lead', '[PLACEHOLDER]', 'Architecture decisions, code reviews, spec quality', '[PLACEHOLDER: Full-time / Part-time]'],
          ['Product Owner', '[PLACEHOLDER]', 'Requirements, prioritization, acceptance criteria', '[PLACEHOLDER]'],
          ['Developer', '[PLACEHOLDER]', 'Implementation, unit tests, PR creation', '[PLACEHOLDER]'],
          ['Developer', '[PLACEHOLDER]', 'Implementation, unit tests, PR creation', '[PLACEHOLDER]'],
          ['QA Engineer', '[PLACEHOLDER]', 'Test strategy, test automation, quality gates', '[PLACEHOLDER]'],
          ['Scrum Master', '[PLACEHOLDER]', 'Ceremonies, impediment removal, process coaching', '[PLACEHOLDER]'],
          ['Business Analyst', '[PLACEHOLDER]', 'Requirements analysis, spec drafting', '[PLACEHOLDER]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Branching Strategy
      h2('4. Branching Strategy'),
      h3('4.1 Branch Model'),
      placeholder('[PLACEHOLDER: Define your branching strategy. Example: "Git Flow", "GitHub Flow", "Trunk-Based Development"]'),
      createTable(
        ['Branch Type', 'Naming Convention', 'Lifetime', 'Merge Target'],
        [
          ['Main / Production', '[PLACEHOLDER: e.g., main]', 'Permanent', 'N/A - deployment source'],
          ['Development', '[PLACEHOLDER: e.g., develop]', 'Permanent', 'main (via release)'],
          ['Feature', '[PLACEHOLDER: e.g., feature/JIRA-123-description]', 'Sprint duration', '[PLACEHOLDER: develop or main]'],
          ['Bugfix', '[PLACEHOLDER: e.g., bugfix/JIRA-456-description]', 'Days', '[PLACEHOLDER: develop or main]'],
          ['Hotfix', '[PLACEHOLDER: e.g., hotfix/JIRA-789-description]', 'Hours', 'main + develop'],
          ['Release', '[PLACEHOLDER: e.g., release/v1.2.0]', 'Days (stabilization)', 'main + develop']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Merge Rules'),
      createTable(
        ['Rule', 'Setting', 'Rationale'],
        [
          ['PR Required', '[PLACEHOLDER: Yes / No]', '[PLACEHOLDER: Why]'],
          ['Minimum Reviewers', '[PLACEHOLDER: e.g., 2]', '[PLACEHOLDER: Why this number]'],
          ['CI Must Pass', '[PLACEHOLDER: Yes / No]', '[PLACEHOLDER: Which checks]'],
          ['Squash Merge', '[PLACEHOLDER: Required / Optional / Forbidden]', '[PLACEHOLDER: Clean history vs. audit trail]'],
          ['Branch Protection', '[PLACEHOLDER: Which branches are protected]', '[PLACEHOLDER: Why]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Testing Requirements
      h2('5. Testing Requirements'),
      body('These testing requirements extend the L2 platform standards with project-specific thresholds and strategies.'),
      createTable(
        ['Test Type', 'Coverage Target', 'Run When', 'Owner'],
        [
          ['Unit Tests', '[PLACEHOLDER: e.g., 80% line coverage]', '[PLACEHOLDER: Pre-commit / CI]', '[PLACEHOLDER: Developers]'],
          ['Integration Tests', '[PLACEHOLDER: e.g., All API endpoints covered]', '[PLACEHOLDER: CI on PR]', '[PLACEHOLDER: Developers + QA]'],
          ['E2E Tests', '[PLACEHOLDER: e.g., Critical user journeys]', '[PLACEHOLDER: Nightly / Pre-release]', '[PLACEHOLDER: QA]'],
          ['Performance Tests', '[PLACEHOLDER: e.g., P95 latency < 200ms]', '[PLACEHOLDER: Pre-release]', '[PLACEHOLDER: QA + DevOps]'],
          ['Security Scan', '[PLACEHOLDER: e.g., No critical/high findings]', '[PLACEHOLDER: CI on every PR]', '[PLACEHOLDER: Automated]'],
          ['Accessibility Tests', '[PLACEHOLDER: e.g., WCAG 2.1 AA]', '[PLACEHOLDER: PR for UI changes]', '[PLACEHOLDER: Frontend devs]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Deployment Configuration
      h2('6. Deployment Configuration'),
      createTable(
        ['Setting', 'Value', 'Notes'],
        [
          ['Deployment Method', '[PLACEHOLDER: e.g., Container-based, Serverless, VM]', '[PLACEHOLDER]'],
          ['Container Registry', '[PLACEHOLDER: e.g., ECR, ACR, Docker Hub]', '[PLACEHOLDER]'],
          ['Orchestration', '[PLACEHOLDER: e.g., Kubernetes, ECS, Azure App Service]', '[PLACEHOLDER]'],
          ['Deploy Pipeline', '[PLACEHOLDER: e.g., GitHub Actions workflow name]', '[PLACEHOLDER]'],
          ['Rollback Strategy', '[PLACEHOLDER: e.g., Blue-green, Canary, Instant rollback]', '[PLACEHOLDER]'],
          ['Feature Flags', '[PLACEHOLDER: e.g., LaunchDarkly, custom, none]', '[PLACEHOLDER]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('6.1 Environment-Specific Config'),
      createTable(
        ['Environment', 'URL', 'Database', 'Feature Flags'],
        [
          ['Development', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: All flags on]'],
          ['Staging', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: Mirrors production]'],
          ['Production', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER: Controlled rollout]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Project-Specific Standards
      h2('7. Project-Specific Standards'),
      body('These standards add to L1 and L2 rules. They cannot relax parent requirements.'),
      createTable(
        ['Area', 'Project Standard', 'Rationale'],
        [
          ['Code Style', '[PLACEHOLDER: e.g., Prettier + ESLint config reference]', '[PLACEHOLDER]'],
          ['Commit Messages', '[PLACEHOLDER: e.g., Conventional Commits format]', '[PLACEHOLDER]'],
          ['PR Size', '[PLACEHOLDER: e.g., Max 400 lines changed]', '[PLACEHOLDER]'],
          ['Documentation', '[PLACEHOLDER: e.g., JSDoc on all public functions]', '[PLACEHOLDER]'],
          ['Spec Completeness', '[PLACEHOLDER: e.g., All features require spec.md before coding]', '[PLACEHOLDER]'],
          ['Dependency Updates', '[PLACEHOLDER: e.g., Dependabot weekly, merge within 1 sprint]', '[PLACEHOLDER]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('L3 constitutions inherit all L1 and L2 rules. They can add project-specific constraints but cannot weaken parent requirements. Use the deviation workflow (B02-deviation-workflow) for exceptions.', 'Inheritance Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Communication and Ceremonies
      h2('8. Communication and Ceremonies'),
      createTable(
        ['Ceremony', 'Frequency', 'Duration', 'Attendees', 'Output'],
        [
          ['Daily Standup', '[PLACEHOLDER: Daily]', '[PLACEHOLDER: 15 min]', '[PLACEHOLDER: All team]', '[PLACEHOLDER: Blockers identified]'],
          ['Sprint Planning', '[PLACEHOLDER: Bi-weekly]', '[PLACEHOLDER: 2 hours]', '[PLACEHOLDER: All team]', '[PLACEHOLDER: Sprint backlog]'],
          ['Sprint Review', '[PLACEHOLDER: Bi-weekly]', '[PLACEHOLDER: 1 hour]', '[PLACEHOLDER: Team + stakeholders]', '[PLACEHOLDER: Demo + feedback]'],
          ['Retrospective', '[PLACEHOLDER: Bi-weekly]', '[PLACEHOLDER: 1 hour]', '[PLACEHOLDER: Team only]', '[PLACEHOLDER: Action items]'],
          ['Backlog Refinement', '[PLACEHOLDER: Weekly]', '[PLACEHOLDER: 1 hour]', '[PLACEHOLDER: PO + Tech Lead + BA]', '[PLACEHOLDER: Refined stories]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Approval
      h2('9. Approval and Signatures'),
      createTable(
        ['Role', 'Name', 'Date', 'Signature'],
        [
          ['Tech Lead', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['Product Owner', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['Scrum Master', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['Platform Architect', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. Related
      h2('10. Related Documents'),
      createTable(
        ['Document', 'ID', 'Relationship'],
        [
          ['L1 Organization Constitution', 'B02-constitution-template-l1', 'Grandparent - top-level rules'],
          ['L2 Platform Constitution', 'B02-constitution-template-l2', 'Parent - platform-level rules'],
          ['Governance Anti-Patterns', 'B02-governance-anti-patterns', 'Common pitfalls to avoid'],
          ['Deviation Workflow', 'B02-deviation-workflow', 'Process for requesting exceptions']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/governance/B02-constitution-template-l3.docx', buffer);
  console.log('Generated: content/governance/B02-constitution-template-l3.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
