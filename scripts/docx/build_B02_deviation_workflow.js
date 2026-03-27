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
  title: 'Deviation Request Workflow',
  description: 'Standard Operating Procedure for requesting and managing deviations from governance standards.',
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
            new TextRun({ text: 'B02-DEV-WF', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B02-DEV-WF | Module 02: Governance Layer',
        'Deviation Request Workflow',
        'Standard operating procedure for requesting, reviewing, and managing exceptions to governance standards'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Purpose
      h2('1. Purpose'),
      body('This SOP defines the process for requesting a deviation (exception) from any rule in the L1, L2, or L3 constitution. Deviations are not failures - they are a controlled mechanism for handling legitimate exceptions while maintaining audit trails and ensuring temporary exceptions do not become permanent drift.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Scope
      h2('2. Scope'),
      body('This workflow applies to any team or individual who needs to deviate from a published engineering standard, constitution rule, or CI enforcement gate. It covers deviations from L1 (organization), L2 (platform), and L3 (project) constitution rules.'),
      body('This workflow does not cover: changes to the constitution itself (use the amendment procedure in the constitution document), adding new standards (use the standard proposal process), or emergency production hotfixes (use the incident response SOP).'),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Roles
      h2('3. Roles'),
      createTable(
        ['Role', 'Actor', 'Responsibility'],
        [
          ['Requester', 'Any engineering team member', 'Submits the deviation request with rationale and impact analysis'],
          ['Technical Reviewer', 'Senior engineer or architect from another team', 'Reviews technical impact, assesses risk, recommends conditions'],
          ['Approver', 'Constitution owner for the relevant level (L1/L2/L3)', 'Makes the approve/reject decision, sets conditions and expiration'],
          ['Governance Auditor', 'Platform engineering or governance team member', 'Monitors active deviations, triggers expiration reviews, maintains audit log'],
          ['Implementing Team', 'The team requesting the deviation', 'Implements the deviation within approved scope, tracks remediation plan']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Process Steps
      h2('4. Process Steps'),
      createTable(
        ['Step', 'Action', 'Who', 'Output', 'SLA'],
        [
          ['1', 'Identify the specific constitution rule that needs a deviation', 'Requester', 'Rule reference (e.g., L1.API.3 - URL versioning)', 'N/A'],
          ['2', 'Complete the Deviation Request Form (Section 6)', 'Requester', 'Completed deviation request', '1 business day'],
          ['3', 'Submit request via PR to governance/deviations/ directory', 'Requester', 'PR created with deviation request file', 'Same day as Step 2'],
          ['4', 'Technical review of impact and risk', 'Technical Reviewer', 'Review comments on PR with risk assessment', '3 business days'],
          ['5', 'Approve, reject, or request changes', 'Approver', 'PR approved/rejected with conditions noted', '2 business days after review'],
          ['6', 'If approved: merge PR, configure CI exception', 'Implementing Team', 'Deviation active, CI gate bypassed for this rule', '1 business day after approval'],
          ['7', 'Implement change with deviation scope constraints', 'Implementing Team', 'Code changes merged under deviation', 'Per sprint timeline'],
          ['8', 'Expiration review at defined date', 'Governance Auditor', 'Deviation renewed, remediated, or escalated', 'On expiration date'],
          ['9', 'Close deviation: remove CI exception, verify compliance', 'Implementing Team + Auditor', 'Deviation closed, audit log updated', '1 sprint after expiration']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Every approved deviation must have an expiration date. The maximum duration is 90 days. Extensions require a new review cycle starting at Step 4.', 'Expiration Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Deviation Categories
      h2('5. Deviation Categories'),
      createTable(
        ['Category', 'Description', 'Approval Level', 'Max Duration'],
        [
          ['Technical Constraint', 'Third-party system or library prevents compliance', 'L2 Constitution Owner', '90 days'],
          ['Timeline Pressure', 'Business deadline requires temporary shortcut', 'L2 Constitution Owner + Engineering Manager', '30 days'],
          ['Experimental', 'Team wants to trial an alternative approach', 'L1 Constitution Owner', '60 days (1 sprint evaluation)'],
          ['Legacy Migration', 'Existing system being migrated cannot yet comply', 'L2 Constitution Owner', '90 days (renewable once)'],
          ['Vendor Limitation', 'SaaS or vendor tool does not support required pattern', 'L2 Constitution Owner', '180 days (with vendor escalation plan)']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createWarningCallout('Timeline Pressure deviations are the most dangerous category. They often become permanent. These require an engineering manager co-signature and a concrete remediation plan with sprint-level milestones.', 'Warning'),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Deviation Request Form
      h2('6. Deviation Request Form Template'),
      body('Use this template when submitting a deviation request. Fill in all [PLACEHOLDER] fields.'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('6.1 Request Information'),
      createTable(
        ['Field', 'Value'],
        [
          ['Request ID', '[PLACEHOLDER: Auto-generated, e.g., DEV-2026-042]'],
          ['Requester Name', '[PLACEHOLDER: Your name]'],
          ['Requester Team', '[PLACEHOLDER: Team name]'],
          ['Request Date', '[PLACEHOLDER: YYYY-MM-DD]'],
          ['Deviation Category', '[PLACEHOLDER: Technical Constraint / Timeline Pressure / Experimental / Legacy Migration / Vendor Limitation]'],
          ['Priority', '[PLACEHOLDER: Standard / Urgent]']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('6.2 Rule Reference'),
      createTable(
        ['Field', 'Value'],
        [
          ['Constitution Level', '[PLACEHOLDER: L1 / L2 / L3]'],
          ['Constitution Document', '[PLACEHOLDER: Document name and version]'],
          ['Rule ID', '[PLACEHOLDER: Specific rule reference, e.g., L1.SEC.5]'],
          ['Rule Description', '[PLACEHOLDER: Copy the exact rule text]'],
          ['CI Gate Affected', '[PLACEHOLDER: Which CI check enforces this rule, if any]']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('6.3 Deviation Details'),
      createTable(
        ['Field', 'Value'],
        [
          ['What you want to do differently', '[PLACEHOLDER: Describe the specific deviation from the rule]'],
          ['Why compliance is not possible', '[PLACEHOLDER: Explain the technical or business constraint]'],
          ['Scope of deviation', '[PLACEHOLDER: Which services, repos, or components are affected]'],
          ['Risk assessment', '[PLACEHOLDER: What could go wrong if the deviation is approved]'],
          ['Mitigation measures', '[PLACEHOLDER: What safeguards will you put in place]'],
          ['Requested duration', '[PLACEHOLDER: Number of days, max 90]'],
          ['Requested expiration date', '[PLACEHOLDER: YYYY-MM-DD]']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('6.4 Remediation Plan'),
      createTable(
        ['Milestone', 'Target Date', 'Description', 'Owner'],
        [
          ['[PLACEHOLDER: Milestone 1]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER: What will be done]', '[PLACEHOLDER: Who]'],
          ['[PLACEHOLDER: Milestone 2]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER: What will be done]', '[PLACEHOLDER: Who]'],
          ['[PLACEHOLDER: Full compliance]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER: Deviation removed, rule compliance restored]', '[PLACEHOLDER: Who]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Completion Checklist
      h2('7. Completion Checklist'),
      createTable(
        ['Check', 'Status', 'Notes'],
        [
          ['Deviation request form completed with all fields', '[ ]', 'All [PLACEHOLDER] fields replaced with actual values'],
          ['Specific constitution rule identified', '[ ]', 'Rule ID and exact text referenced'],
          ['Risk assessment completed', '[ ]', 'Impact of deviation documented'],
          ['Mitigation measures defined', '[ ]', 'Safeguards are concrete and actionable'],
          ['Remediation plan with milestones', '[ ]', 'Sprint-level milestones for returning to compliance'],
          ['Expiration date set (max 90 days)', '[ ]', 'Explicit end date, not "when we get to it"'],
          ['PR created in governance/deviations/', '[ ]', 'Request filed in version control for audit trail'],
          ['Technical reviewer assigned', '[ ]', 'Reviewer from a different team than requester'],
          ['Approver identified for correct constitution level', '[ ]', 'L1/L2/L3 owner matched to rule level']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Escalation Path
      h2('8. Escalation Path'),
      body('If a deviation request is rejected and the requester disagrees with the decision:'),
      createTable(
        ['Escalation Level', 'Who', 'When'],
        [
          ['Level 1', 'Re-submit with additional context to the same approver', 'Within 2 business days of rejection'],
          ['Level 2', 'Escalate to the next-level constitution owner', 'If Level 1 is rejected again'],
          ['Level 3', 'Architecture board review', 'If Level 2 is rejected and requester believes business impact is significant'],
          ['Level 4', 'VP Engineering / CTO decision', 'Only for organization-critical business constraints']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Related
      h2('9. Related Documents'),
      createTable(
        ['Document', 'ID', 'Relationship'],
        [
          ['L1 Organization Constitution', 'B02-constitution-template-l1', 'Contains the rules this workflow provides exceptions for'],
          ['L2 Platform Constitution', 'B02-constitution-template-l2', 'Platform-level rules subject to deviation requests'],
          ['Governance Anti-Patterns', 'B02-governance-anti-patterns', 'Shadow Processes anti-pattern - deviation workflow prevents this'],
          ['CI Enforcement Gates', 'B05-ci-enforcement-gates', 'Technical mechanism for implementing CI exceptions']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/governance/B02-deviation-workflow.docx', buffer);
  console.log('Generated: content/governance/B02-deviation-workflow.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
