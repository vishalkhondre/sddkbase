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
  title: 'Governance Anti-Patterns Guide',
  description: 'A guide to common governance anti-patterns and how to avoid them.',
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
            new TextRun({ text: 'B02-GOV-AP', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B02-GOV-AP | Module 02: Governance Layer',
        'Governance Anti-Patterns Guide',
        'Recognize, diagnose, and remediate the five most damaging governance failures in engineering organizations'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('Engineering governance exists to ensure consistency, quality, and safety across teams. But governance itself can become a problem when applied incorrectly. This guide identifies five anti-patterns that undermine governance effectiveness, explains how to detect them, and provides concrete remediation steps using the SDD framework and constitution-as-code approach.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Anti-Pattern Summary
      h2('2. Anti-Pattern Summary'),
      createTable(
        ['Anti-Pattern', 'One-Line Description', 'Severity', 'Frequency'],
        [
          ['Over-Governance', 'Too many gates slow delivery to a crawl', 'High', 'Common in large enterprises'],
          ['Under-Governance', 'No standards leads to chaos and tech debt', 'Critical', 'Common in startups scaling up'],
          ['Cargo-Cult Compliance', 'Following rules without understanding why', 'Medium', 'Common after top-down mandates'],
          ['Shadow Processes', 'Unofficial workarounds bypass governance', 'High', 'Common when governance is too rigid'],
          ['Governance Theater', 'Compliance on paper only; no real enforcement', 'Critical', 'Common in audit-driven cultures']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Anti-Pattern 1: Over-Governance
      h2('3. Anti-Pattern 1: Over-Governance'),
      createDangerCallout('Symptom: Every change requires multiple approval committees, extensive documentation, and weeks of lead time. Teams spend more time on process than on building software.', 'Over-Governance'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Description'),
      body('Over-governance occurs when an organization adds compliance gates, review boards, and approval chains faster than it removes outdated ones. Each gate was added for a legitimate reason, but their cumulative effect paralyzes delivery. Teams cannot ship a simple bug fix without three approvals and a risk assessment.'),

      h3('Before AI Scenario'),
      body('In traditional SDLC environments, governance accumulates organically. Each production incident triggers a new review step. Each audit finding adds a new checklist. Within 2-3 years, a simple feature change requires: architecture review board approval, security review, accessibility review, performance review, change advisory board approval, and release management sign-off. Average lead time from code-complete to production: 4-6 weeks.'),

      h3('With SDD Improvement'),
      body('Constitution-as-code replaces manual review boards with automated CI enforcement gates. The constitution defines what must be checked; CI pipelines enforce it automatically on every PR. Human review is reserved for judgment calls (architecture decisions, trade-offs) rather than checklist verification. Average lead time drops to hours or days.'),

      h3('Detection Signals'),
      createTable(
        ['Signal', 'Measurement', 'Threshold'],
        [
          ['Lead time (code-complete to production)', 'Track in delivery metrics', 'Over 2 weeks for standard changes'],
          ['Number of manual approval steps', 'Count per change type', 'More than 2 for standard changes'],
          ['Developer satisfaction surveys', 'Quarterly pulse survey', '"Process" cited as top impediment'],
          ['Ratio of governance docs to code', 'Repository analysis', 'More than 1 governance doc per 1000 lines of code']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Remediation'),
      bodyBold('Step 1: ', 'Audit all existing gates. List every approval step, review board, and checklist.'),
      bodyBold('Step 2: ', 'Classify each gate as automatable (can CI do this?) or judgment-required (needs human thinking).'),
      bodyBold('Step 3: ', 'Convert automatable gates to CI enforcement rules in the constitution.'),
      bodyBold('Step 4: ', 'Eliminate redundant gates (two different boards checking the same thing).'),
      bodyBold('Step 5: ', 'Set a gate budget: maximum 2 manual approvals for any standard change.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Anti-Pattern 2: Under-Governance
      h2('4. Anti-Pattern 2: Under-Governance'),
      createDangerCallout('Symptom: Every team makes its own decisions about architecture, tooling, and coding standards. There is no consistency across projects. New engineers face a completely different codebase every time they switch teams.', 'Under-Governance'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Description'),
      body('Under-governance is the opposite extreme: no shared standards, no constitution, no enforcement. Each team is a fully autonomous island. This maximizes short-term team velocity but creates long-term organizational dysfunction. Shared services are impossible because every team uses different API patterns, different auth mechanisms, and different error formats.'),

      h3('Before AI Scenario'),
      body('Without governance, teams optimize locally. Team A uses REST with camelCase, Team B uses GraphQL, Team C uses gRPC. When the organization needs to build a shared API gateway or unified monitoring, the integration cost is enormous. Knowledge transfer between teams requires weeks of ramp-up. Technical debt compounds because there is no baseline to measure against.'),

      h3('With SDD Improvement'),
      body('The three-level constitution hierarchy (L1 org, L2 platform, L3 project) provides just enough governance without over-constraining teams. L1 sets organization-wide non-negotiables (API format, security baseline, error handling). L2 adds platform-specific tech stack decisions. L3 gives projects freedom for project-specific choices. AI enforces L1 and L2 rules automatically; teams focus on L3 decisions.'),

      h3('Detection Signals'),
      createTable(
        ['Signal', 'Measurement', 'Threshold'],
        [
          ['Tech stack diversity', 'Count unique frameworks across teams', 'More than 3 frontend frameworks in use'],
          ['Onboarding time', 'Days until first PR merged', 'Over 2 weeks for experienced engineers'],
          ['Integration failures', 'Cross-team API compatibility issues', 'More than 2 per quarter'],
          ['Shared service adoption', 'Teams using standard auth/logging/monitoring', 'Less than 50% adoption']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Remediation'),
      bodyBold('Step 1: ', 'Start with L1 constitution covering only the highest-value standards (API, security, error handling).'),
      bodyBold('Step 2: ', 'Do not try to standardize everything at once. Pick 3-5 areas with the most painful inconsistency.'),
      bodyBold('Step 3: ', 'Implement CI enforcement for L1 rules so compliance is automatic, not manual.'),
      bodyBold('Step 4: ', 'Let platform teams define L2 constitutions at their own pace.'),
      bodyBold('Step 5: ', 'Measure adoption metrics monthly and celebrate teams that achieve compliance.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Anti-Pattern 3: Cargo-Cult Compliance
      h2('5. Anti-Pattern 3: Cargo-Cult Compliance'),
      createWarningCallout('Symptom: Teams follow governance rules mechanically without understanding the purpose. Checklists are filled out by rote. Architecture decision records are copy-pasted from templates with no real analysis.', 'Cargo-Cult Compliance'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Description'),
      body('Cargo-cult compliance happens when governance is imposed top-down without explanation. Teams know they must fill out a security checklist before deployment, but they do not understand what the checklist protects against. The result: every checkbox is ticked, but no actual security thinking occurred. The governance creates paperwork without protection.'),

      h3('Before AI Scenario'),
      body('Management mandates that every PR must include a "risk assessment." Teams create a template with fields for "likelihood" and "impact." Developers copy-paste "Low" into every field to satisfy the gate. The risk assessment catches nothing because nobody engages with it meaningfully. The process exists to satisfy auditors, not to reduce risk.'),

      h3('With SDD Improvement'),
      body('SDD constitutions embed the "why" directly into each rule. AI-assisted spec creation (/specify) generates contextual compliance checks based on what the change actually does. Instead of generic checklists, the AI asks targeted questions: "This PR modifies the authentication flow. Have you verified that session timeout behavior is preserved?" The compliance check is specific, contextual, and educational.'),

      h3('Detection Signals'),
      createTable(
        ['Signal', 'Measurement', 'Threshold'],
        [
          ['Identical checklist responses', 'Analyze completed checklists for variance', 'Over 80% of checklists have identical answers'],
          ['Time spent on compliance', 'Track time per checklist', 'Under 5 minutes for items designed to take 30+'],
          ['Issues found via governance', 'Count issues caught by review processes', 'Zero issues caught in last quarter'],
          ['Team understanding', 'Ask teams why each rule exists', 'Less than 50% can explain the rationale']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Remediation'),
      bodyBold('Step 1: ', 'Add rationale to every governance rule. If you cannot explain why a rule exists, remove it.'),
      bodyBold('Step 2: ', 'Replace generic checklists with contextual questions generated by AI based on the actual change.'),
      bodyBold('Step 3: ', 'Include "why this matters" training in onboarding, not just "what to do."'),
      bodyBold('Step 4: ', 'Track whether governance processes actually catch issues. Remove processes with zero catches.'),
      bodyBold('Step 5: ', 'Rotate governance reviewers so understanding spreads across the team.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Anti-Pattern 4: Shadow Processes
      h2('6. Anti-Pattern 4: Shadow Processes'),
      createWarningCallout('Symptom: Teams have unofficial workarounds for governance. Emergency deployments bypass change management. "Temporary" exceptions become permanent. Developers know the shortcuts and use them routinely.', 'Shadow Processes'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Description'),
      body('Shadow processes emerge when official governance is too slow or too rigid for legitimate business needs. A critical customer bug needs a fix deployed in hours, but the change advisory board meets weekly. So the team deploys directly to production "just this once" - which becomes every time. Shadow processes are a symptom of governance that does not match operational reality.'),

      h3('Before AI Scenario'),
      body('The official process requires a 3-day lead time for production deployments. The hotfix process exists but requires VP approval, which takes 24 hours. Teams learn that they can SSH into the production server and apply patches directly, then backfill the paperwork later. Over time, 30% of production changes happen outside the official process. Audit trails are incomplete. Rollback procedures are not followed.'),

      h3('With SDD Improvement'),
      body('Constitution-as-code creates fast-path governance for different change categories. Standard changes go through full CI gates. Hotfixes use a streamlined pipeline with reduced gates but mandatory post-deployment review. The governance adapts to the urgency of the situation rather than applying the same heavyweight process to everything. Shadow processes become unnecessary because the official process is fast enough.'),

      h3('Detection Signals'),
      createTable(
        ['Signal', 'Measurement', 'Threshold'],
        [
          ['Production changes without PR', 'Git log analysis', 'Any direct commits to production branch'],
          ['Emergency process usage', 'Track emergency deploy frequency', 'More than 10% of deployments use emergency path'],
          ['Backfilled documentation', 'Compare deploy timestamps to doc timestamps', 'Documentation created after deployment'],
          ['Team workaround knowledge', 'Ask teams about shortcuts', 'Teams describe "ways around" official process']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Remediation'),
      bodyBold('Step 1: ', 'Acknowledge that shadow processes exist because official governance is failing. Do not blame teams.'),
      bodyBold('Step 2: ', 'Create legitimate fast paths for different change categories (standard, expedited, emergency).'),
      bodyBold('Step 3: ', 'Automate gate enforcement so teams cannot bypass it even if they want to.'),
      bodyBold('Step 4: ', 'Reduce standard-path lead time until shadow processes are no longer attractive.'),
      bodyBold('Step 5: ', 'Implement post-deployment audits that catch and remediate any remaining bypasses.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Anti-Pattern 5: Governance Theater
      h2('7. Anti-Pattern 5: Governance Theater'),
      createDangerCallout('Symptom: Governance processes exist on paper and satisfy auditors, but have no real enforcement. Standards documents are published but never referenced. Review boards approve everything rubber-stamp style.', 'Governance Theater'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Description'),
      body('Governance theater is the most dangerous anti-pattern because it creates a false sense of security. The organization believes it has governance because documents exist, boards meet, and checklists are completed. But none of these mechanisms actually enforce anything. Standards are aspirational, not operational. The organization discovers its governance is theater only after a major incident reveals that nobody was actually following the rules.'),

      h3('Before AI Scenario'),
      body('The organization publishes a 200-page engineering standards document. Teams are told to "follow the standards." There is no CI enforcement, no automated checking, and no consequences for non-compliance. Architecture review boards meet monthly and approve every request because rejecting would slow delivery. After a production outage caused by a known anti-pattern, the post-mortem reveals that the standards document explicitly forbids the pattern - but nobody read it.'),

      h3('With SDD Improvement'),
      body('Constitution-as-code eliminates governance theater by making standards executable. Every rule in the constitution maps to a CI check, a linting rule, or a PR review criterion. If a standard exists, it is enforced. If it cannot be enforced, it is either removed or documented as advisory (with explicit acknowledgment that it is not enforced). The gap between "what we say we do" and "what we actually do" shrinks to zero.'),

      h3('Detection Signals'),
      createTable(
        ['Signal', 'Measurement', 'Threshold'],
        [
          ['Standards compliance rate', 'Automated code scanning against standards', 'Less than 60% compliance with published standards'],
          ['Review board rejection rate', 'Track approvals vs. rejections', 'Less than 5% rejection rate (rubber-stamping)'],
          ['Post-incident standard violations', 'Map incidents to standard violations', 'Incidents caused by known violations of existing standards'],
          ['Standards awareness', 'Quiz teams on key standards', 'Less than 30% awareness of published standards']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Remediation'),
      bodyBold('Step 1: ', 'Audit every published standard. For each, answer: "Is this actually enforced?"'),
      bodyBold('Step 2: ', 'For unenforced standards, either implement CI enforcement or explicitly demote to advisory.'),
      bodyBold('Step 3: ', 'Build a compliance dashboard that shows real-time adherence to enforced standards.'),
      bodyBold('Step 4: ', 'Reduce the standards document to only enforceable rules. Quality over quantity.'),
      bodyBold('Step 5: ', 'Replace rubber-stamp review boards with automated enforcement + targeted human review.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Quick Reference
      h2('8. Quick Reference: Anti-Pattern Detection Checklist'),
      createTable(
        ['Question', 'Yes Indicates', 'Action'],
        [
          ['Does a standard change take more than 2 weeks to reach production?', 'Over-Governance', 'Audit and reduce manual gates'],
          ['Do different teams use fundamentally different tech stacks?', 'Under-Governance', 'Implement L1 constitution'],
          ['Can teams explain WHY each governance rule exists?', 'Cargo-Cult (if No)', 'Add rationale to all rules'],
          ['Do teams have "shortcuts" around official process?', 'Shadow Processes', 'Create legitimate fast paths'],
          ['Are published standards actually enforced in CI?', 'Theater (if No)', 'Implement automated enforcement']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Related
      h2('9. Related Documents'),
      createTable(
        ['Document', 'ID', 'Relationship'],
        [
          ['L1 Organization Constitution', 'B02-constitution-template-l1', 'Template for implementing proper governance'],
          ['Deviation Workflow', 'B02-deviation-workflow', 'Formal process for governance exceptions'],
          ['CI Enforcement Gates', 'B05-ci-enforcement-gates', 'Technical implementation of automated enforcement']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/governance/B02-governance-anti-patterns.docx', buffer);
  console.log('Generated: content/governance/B02-governance-anti-patterns.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
