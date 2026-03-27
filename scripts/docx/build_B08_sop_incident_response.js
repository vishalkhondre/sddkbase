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
const RED = 'DC2626';
const RED_LIGHT = 'FEE2E2';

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

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Incident Response SOP',
  description: 'Standard operating procedure for detecting, triaging, mitigating, and resolving production incidents.',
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
            new TextRun({ text: 'B08-SOP-INCIDENT', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B08-SOP-INCIDENT | Module 08: Templates & SOPs',
        'Incident Response SOP',
        'Standard operating procedure for production incident detection, triage, mitigation, and postmortem'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Purpose
      h2('1. Purpose'),
      body('This SOP defines the standard process for responding to production incidents. It establishes severity classifications, role assignments, escalation paths, and communication protocols. It also addresses special considerations for incidents caused by AI-generated code, which require additional traceability and root-cause analysis steps. Following this SOP ensures consistent, rapid incident response across all teams.'),

      new Paragraph({ spacing: { after: 100 } }),

      // 2. Scope
      h2('2. Scope'),
      bodyBold('In scope: ', 'All production incidents affecting user-facing services, data integrity, security posture, or system availability. Includes incidents in staging environments that indicate imminent production risk.'),
      bodyBold('Out of scope: ', 'Development environment issues, feature requests, planned maintenance windows, and non-production performance degradation that does not affect users.'),

      new Paragraph({ spacing: { after: 100 } }),

      // 3. Severity Levels
      h2('3. Severity Levels'),
      createTable(
        ['Severity', 'Definition', 'Response Time', 'Update Cadence', 'Examples'],
        [
          ['P1 — Critical', 'Complete service outage or data loss affecting all users', '15 minutes', 'Every 30 minutes', 'Site down, database corruption, security breach'],
          ['P2 — High', 'Major feature degraded or unavailable; significant user impact', '30 minutes', 'Every 1 hour', 'Payment processing failure, auth service degraded'],
          ['P3 — Medium', 'Minor feature degraded; workaround available; limited user impact', '2 hours', 'Every 4 hours', 'Search results slow, non-critical API errors'],
          ['P4 — Low', 'Cosmetic issue or minor inconvenience; no business impact', 'Next business day', 'Daily', 'UI alignment bug, non-critical log errors']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      createDangerCallout('P1 incidents require immediate all-hands response. The incident commander must be designated within 15 minutes. All other work stops until the incident is mitigated.', 'P1 Protocol'),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Roles
      h2('4. Roles'),
      createTable(
        ['Role', 'Actor', 'Responsibility'],
        [
          ['Incident Commander (IC)', 'Engineering Manager or Senior Dev', 'Coordinates the response; makes decisions; owns the incident until resolution'],
          ['Technical Responders', 'Developers / DevOps', 'Investigate root cause; implement fixes; deploy mitigations'],
          ['Communications Lead', 'Engineering Manager or Support Lead', 'Sends status updates to stakeholders; manages customer communication'],
          ['Scribe', 'Any team member', 'Documents the timeline, actions taken, and decisions made in real-time'],
          ['Subject Matter Expert (SME)', 'Varies by incident domain', 'Provides domain expertise when the incident crosses service boundaries']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Process Steps
      h2('5. Process Steps'),

      h3('Phase 1: Detection'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['1.1', 'Automated alert fires from monitoring system (per B01-observability-standards)', 'Monitoring System', 'Alert notification in incident channel'],
          ['1.2', 'On-call engineer acknowledges the alert within SLA window', 'On-Call Engineer', 'Alert acknowledged; initial assessment started'],
          ['1.3', 'Determine severity level using the classification table above', 'On-Call Engineer', 'Severity assigned (P1-P4)'],
          ['1.4', 'Create incident ticket with severity, description, and affected services', 'On-Call Engineer', 'Incident ticket created in tracking system']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Phase 2: Triage'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['2.1', 'Designate Incident Commander (IC) based on severity and domain', 'Eng Manager', 'IC assigned and announced in incident channel'],
          ['2.2', 'IC assembles the response team (responders, comms lead, scribe)', 'IC', 'Response team assembled in war room or video call'],
          ['2.3', 'Review recent deployments, config changes, and AI-generated code merges', 'Responders', 'Change log reviewed; potential causes identified'],
          ['2.4', 'Identify blast radius: which services, users, and data are affected', 'Responders', 'Impact assessment documented']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Phase 3: Mitigate'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['3.1', 'Implement immediate mitigation (rollback, feature flag, traffic reroute)', 'Responders', 'Mitigation deployed; user impact reduced'],
          ['3.2', 'Verify mitigation effectiveness via monitoring dashboards', 'Responders', 'Metrics confirm improvement'],
          ['3.3', 'Communicate mitigation status to stakeholders', 'Comms Lead', 'Status update sent (email, Slack, status page)'],
          ['3.4', 'If mitigation fails, escalate to next severity level and expand team', 'IC', 'Escalation executed if needed']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Phase 4: Resolve'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['4.1', 'Implement permanent fix (code change, config update, infrastructure fix)', 'Responders', 'Fix implemented and tested'],
          ['4.2', 'Deploy fix through standard CI/CD pipeline with all gates enabled', 'Responders', 'Fix deployed to production'],
          ['4.3', 'Verify resolution via monitoring; confirm metrics return to baseline', 'Responders', 'All metrics at baseline; incident resolved'],
          ['4.4', 'IC declares incident resolved and closes the war room', 'IC', 'Incident status set to Resolved']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Phase 5: Postmortem'),
      createTable(
        ['Step', 'Action', 'Who', 'Output'],
        [
          ['5.1', 'Schedule postmortem within 48 hours of resolution (72 hours max)', 'IC', 'Postmortem meeting scheduled'],
          ['5.2', 'IC prepares postmortem document: timeline, root cause, impact, lessons', 'IC', 'Draft postmortem document'],
          ['5.3', 'Conduct blameless postmortem meeting with all responders', 'All Responders', 'Postmortem meeting completed'],
          ['5.4', 'Identify action items with owners and deadlines; track to completion', 'IC', 'Action items logged in tracking system'],
          ['5.5', 'Share postmortem summary with broader engineering organization', 'Comms Lead', 'Postmortem shared in engineering newsletter/channel']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. AI-Generated Code Incident Handling
      h2('6. AI-Generated Code: Special Considerations'),
      body('Incidents involving AI-generated code require additional investigation steps because AI-produced code can introduce subtle bugs that are difficult to trace through standard debugging approaches.'),

      new Paragraph({ spacing: { after: 100 } }),

      createWarningCallout('When an incident is traced to AI-generated code, the postmortem must include the additional checks listed below. These are mandatory for all P1 and P2 incidents and recommended for P3.', 'AI Code Incident Protocol'),

      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['Check', 'Question to Answer', 'Action if Yes'],
        [
          ['Spec compliance', 'Did the AI-generated code match the approved spec?', 'Review spec-to-code alignment; update spec quality gates'],
          ['Hallucination', 'Did the AI hallucinate APIs, libraries, or patterns that do not exist?', 'Add hallucination check to PR review SOP; flag AI tool'],
          ['Test coverage', 'Were AI-generated code paths covered by tests?', 'Add missing test cases; review test generation prompts'],
          ['Review gap', 'Did the PR review process catch the issue?', 'Update 4-Lens PR review checklist; add specific check'],
          ['Spec gap', 'Was the spec missing edge cases or error handling?', 'Update spec template to include the missing section'],
          ['CI gate miss', 'Did CI enforcement gates miss the defect?', 'Add new gate or rule to catch similar defects']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Completion Checklist
      h2('7. Completion Checklist'),
      createTable(
        ['Check', 'Criteria', 'Verified By'],
        [
          ['[ ]', 'Incident detected and alert acknowledged within SLA', 'IC'],
          ['[ ]', 'Severity level assigned correctly', 'IC'],
          ['[ ]', 'Incident Commander designated and response team assembled', 'Eng Manager'],
          ['[ ]', 'Stakeholders notified per communication protocol', 'Comms Lead'],
          ['[ ]', 'Mitigation deployed and verified effective', 'Responders'],
          ['[ ]', 'Permanent fix deployed through standard CI/CD pipeline', 'Responders'],
          ['[ ]', 'Monitoring confirms all metrics at baseline', 'Responders'],
          ['[ ]', 'Postmortem conducted within 48-72 hours', 'IC'],
          ['[ ]', 'Action items logged with owners and deadlines', 'IC'],
          ['[ ]', 'AI-generated code checks completed (if applicable)', 'IC']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Related Documents
      h2('8. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relevance'],
        [
          ['Observability Standards', 'B01-observability-standards', 'Defines alerting and monitoring standards used in detection phase'],
          ['Risk Register & Mitigation', 'B11-risk-register', 'Maps known risks that may cause incidents; feeds prevention'],
          ['Project Bootstrap SOP', 'B08-sop-project-bootstrap', 'Sets up monitoring and alerting during project initialization'],
          ['PR Review SOP', 'B08-sop-pr-review-ai', 'Review process that should catch defects before they reach production'],
          ['Error Handling Standards', 'B01-error-handling-standards', 'Standard error patterns that aid incident debugging']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/sops/B08-sop-incident-response.docx', buffer);
  console.log('Generated: content/sops/B08-sop-incident-response.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
