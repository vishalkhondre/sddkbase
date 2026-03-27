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

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Team Onboarding SOP',
  description: 'Standard operating procedure for onboarding new team members into an SDD-based project.',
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
            new TextRun({ text: 'B08-SOP-ONBOARDING', font: 'Calibri', size: 16, color: SLATE_600 }),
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
      createCoverBlock(
        'B08-SOP-ONBOARDING | Module 08: Templates & SOPs',
        'Team Onboarding SOP',
        'Standard operating procedure for ramping up new team members in SDD-based projects'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Purpose
      h2('1. Purpose'),
      body('This SOP defines the standard process for onboarding new team members into a project that follows the Spec-Driven Development (SDD) framework. It covers environment setup, tool access provisioning, standards review, training path assignment, first spec exercise, and buddy pairing. Following this SOP reduces ramp-up time from weeks to days and ensures every team member understands the standards and tooling from day one.'),

      new Paragraph({ spacing: { after: 100 } }),

      // 2. Scope
      h2('2. Scope'),
      bodyBold('In scope: ', 'All new hires, internal transfers, and contractors joining an SDD-based project team. Applies to all roles: developers, QA engineers, business analysts, architects, and scrum masters.'),
      bodyBold('Out of scope: ', 'Organizational-level HR onboarding (payroll, benefits, badge access). This SOP covers technical and process onboarding only.'),

      new Paragraph({ spacing: { after: 100 } }),

      // 3. Roles
      h2('3. Roles'),
      createTable(
        ['Role', 'Actor', 'Responsibility'],
        [
          ['Onboarding Lead', 'Engineering Manager', 'Initiates the onboarding process; assigns buddy; tracks milestone completion'],
          ['Buddy', 'Senior Team Member', 'Provides day-to-day guidance; answers questions; pair-programs on first spec'],
          ['Delivery Coordinator', 'Scrum Master', 'Schedules onboarding ceremonies; ensures new member joins sprint events'],
          ['New Team Member', 'New Hire / Transfer', 'Completes all onboarding steps; asks questions proactively; delivers first spec'],
          ['Tooling Support', 'DevOps / Platform Team', 'Provisions accounts, repo access, CI/CD permissions, and environment access']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Process Steps
      h2('4. Process Steps'),

      h3('Step 1: Environment Setup (Day 1)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['1.1', 'Provision development machine with standard toolchain', 'DevOps', 'Machine ready with IDE, Node.js, Git, Docker'],
          ['1.2', 'Grant repository access (read/write to project repos)', 'Eng Manager', 'GitHub/GitLab access confirmed'],
          ['1.3', 'Set up local development environment following B09-tooling-cursor-setup', 'New Member', 'IDE configured with project extensions and settings'],
          ['1.4', 'Verify the project builds and tests pass locally', 'New Member', 'Successful local build and test run']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 2: Tool Access Provisioning (Day 1-2)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['2.1', 'Grant access to project management tools (Jira/Azure DevOps)', 'Scrum Master', 'Board access confirmed'],
          ['2.2', 'Provision CI/CD pipeline access (view + trigger permissions)', 'DevOps', 'Pipeline dashboard accessible'],
          ['2.3', 'Set up SpecKit CLI and validate /specify command works', 'New Member', 'SpecKit configured and tested'],
          ['2.4', 'Grant access to monitoring and observability dashboards', 'DevOps', 'Grafana/DataDog access confirmed']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 3: Standards Review (Day 2-3)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['3.1', 'Read the project L3 constitution and understand governance rules', 'New Member', 'Constitution review completed'],
          ['3.2', 'Review relevant B01 org-level standards for your role', 'New Member', 'Standards review completed'],
          ['3.3', 'Walk through the CI enforcement gates and understand what they check', 'Buddy', 'CI gates walkthrough completed'],
          ['3.4', 'Review the PR review SOP (B08-sop-pr-review-ai)', 'New Member', 'PR review process understood']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 4: Training Path Assignment (Day 3-4)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['4.1', 'Assign role-specific training path from the Engineering Excellence Portal', 'Eng Manager', 'Training path assigned in portal'],
          ['4.2', 'Complete the SDD Overview module (B15-sdd-overview)', 'New Member', 'SDD fundamentals understood'],
          ['4.3', 'Complete the Spec Anatomy guide (B15-spec-anatomy)', 'New Member', 'Spec structure understood'],
          ['4.4', 'Review the SpecKit Workflow guide (B15-speckit-workflow)', 'New Member', 'SpecKit workflow understood']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 5: First Spec Exercise (Day 4-5)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['5.1', 'Buddy selects a small, well-scoped task from the backlog', 'Buddy', 'Task selected for first spec'],
          ['5.2', 'New member runs /specify with buddy guidance', 'New Member + Buddy', 'First spec.md created'],
          ['5.3', 'Review spec against quality gates (B15-spec-quality-gates)', 'Buddy', 'Spec passes quality checks'],
          ['5.4', 'Implement the spec and submit first PR', 'New Member', 'First PR submitted for review']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 6: Buddy Pairing (Ongoing)'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['6.1', 'Schedule daily 15-minute check-ins for the first two weeks', 'Buddy', 'Daily sync calendar events created'],
          ['6.2', 'Pair-program on at least 2 spec-to-code cycles', 'Buddy + New Member', 'Two specs completed collaboratively'],
          ['6.3', 'Buddy reviews all PRs from new member for first 30 days', 'Buddy', 'PR feedback provided consistently'],
          ['6.4', 'Transition to standard review process after buddy sign-off', 'Eng Manager', 'Buddy period formally concluded']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. 30/60/90 Day Milestones
      h2('5. Milestone Targets: 30 / 60 / 90 Days'),

      h3('30-Day Milestones'),
      createTable(
        ['Milestone', 'Success Criteria', 'Measured By'],
        [
          ['Environment mastery', 'Can build, test, and deploy independently', 'Buddy verification'],
          ['Standards awareness', 'Understands all relevant org-level standards', 'Standards quiz score >= 80%'],
          ['First specs delivered', 'Completed at least 3 spec-to-code cycles', 'PR merge count'],
          ['CI compliance', 'Zero CI gate failures on last 5 PRs', 'CI dashboard'],
          ['Ceremony participation', 'Attended all sprint ceremonies', 'Scrum Master confirmation']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('60-Day Milestones'),
      createTable(
        ['Milestone', 'Success Criteria', 'Measured By'],
        [
          ['Independent specs', 'Creates specs without buddy assistance', 'Buddy sign-off'],
          ['PR reviewer', 'Added as a secondary reviewer on team PRs', 'CODEOWNERS update'],
          ['Standards contributor', 'Identified at least 1 improvement to project standards', 'Deviation request or suggestion'],
          ['Velocity alignment', 'Sprint velocity within 80% of team average', 'Sprint metrics']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('90-Day Milestones'),
      createTable(
        ['Milestone', 'Success Criteria', 'Measured By'],
        [
          ['Full autonomy', 'Operates independently across all SDD processes', 'Eng Manager assessment'],
          ['Buddy eligible', 'Capable of being a buddy for the next new member', 'Team consensus'],
          ['Knowledge sharing', 'Delivered at least 1 knowledge-sharing session', 'Session completed'],
          ['Spec quality', 'Spec quality gate pass rate >= 95%', 'Quality gate metrics']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Completion Checklist
      h2('6. Completion Checklist'),
      createTable(
        ['Check', 'Criteria', 'Verified By'],
        [
          ['[ ]', 'Development environment set up and project builds locally', 'New Member'],
          ['[ ]', 'All tool access provisioned (repo, CI, board, monitoring)', 'DevOps'],
          ['[ ]', 'Project constitution and relevant standards reviewed', 'Buddy'],
          ['[ ]', 'Role-specific training path assigned and started', 'Eng Manager'],
          ['[ ]', 'First spec exercise completed with buddy', 'Buddy'],
          ['[ ]', 'First PR submitted and merged', 'Buddy'],
          ['[ ]', 'Daily check-in schedule established with buddy', 'Scrum Master'],
          ['[ ]', '30-day milestone review scheduled', 'Eng Manager']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Onboarding is not complete until the 30-day milestone review confirms the new member meets all criteria. The Engineering Manager must formally close the onboarding ticket.', 'Completion Gate'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Related Documents
      h2('7. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relevance'],
        [
          ['Project Bootstrap SOP', 'B08-sop-project-bootstrap', 'Precedes onboarding; sets up the project the new member joins'],
          ['Developer Training Module', 'B07-training-developer', 'Role-specific training for developer onboarding'],
          ['Cursor IDE Setup Guide', 'B09-tooling-cursor-setup', 'Step-by-step IDE configuration for new members'],
          ['SDD Overview Guide', 'B15-sdd-overview', 'Required reading during training path assignment'],
          ['PR Review SOP', 'B08-sop-pr-review-ai', 'PR review process new members must understand']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B08-sop-onboarding.docx', buffer);
  console.log('Generated: content/sops/B08-sop-onboarding.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
