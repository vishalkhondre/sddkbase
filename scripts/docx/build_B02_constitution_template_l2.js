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
  title: 'L2 Platform Constitution Template',
  description: 'L2 Platform Constitution Template for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B02-CONST-L2', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B02-CONST-L2 | Module 02: Governance Layer',
        'L2 Platform Constitution Template',
        'Reusable template for defining platform-specific standards, tech stack constraints, and shared service contracts'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h2('How to Use This Template'),
      createCallout('This template extends the L1 Organization Constitution. All L1 rules are inherited automatically. This template adds platform-specific constraints. Replace all [PLACEHOLDER] markers with your platform values. Grey italic text provides instructions.', 'Template Instructions'),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Document Control
      h2('1. Document Control'),
      createTable(
        ['Field', 'Value'],
        [
          ['Document Title', '[PLATFORM NAME] Platform Constitution'],
          ['Constitution Level', 'L2 - Platform'],
          ['Parent Constitution', '[PLACEHOLDER: Reference to L1 constitution, e.g., "Org Engineering Constitution v2.1"]'],
          ['Platform Owner', '[PLACEHOLDER: Platform architect or engineering manager name]'],
          ['Effective Date', '[PLACEHOLDER: YYYY-MM-DD]'],
          ['Review Cycle', '[PLACEHOLDER: Quarterly / Semi-annual]'],
          ['Version', '1.0']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Platform Identity
      h2('2. Platform Identity'),
      h3('2.1 Platform Name'),
      placeholder('[PLACEHOLDER: Enter your platform name, e.g., "Customer Experience Platform", "Data Analytics Platform"]'),
      h3('2.2 Platform Mission'),
      placeholder('[PLACEHOLDER: Define the platform\'s purpose in 2-3 sentences. What business capabilities does this platform provide?]'),
      h3('2.3 Platform Scope'),
      placeholder('[PLACEHOLDER: List the services, applications, and shared libraries that belong to this platform]'),
      h3('2.4 Team Boundaries'),
      createTable(
        ['Team', 'Ownership Area', 'Lead', 'Size'],
        [
          ['[PLACEHOLDER: Team name]', '[PLACEHOLDER: Services/domains owned]', '[PLACEHOLDER: Tech lead]', '[PLACEHOLDER: # engineers]'],
          ['[PLACEHOLDER: Team name]', '[PLACEHOLDER: Services/domains owned]', '[PLACEHOLDER: Tech lead]', '[PLACEHOLDER: # engineers]'],
          ['[PLACEHOLDER: Team name]', '[PLACEHOLDER: Services/domains owned]', '[PLACEHOLDER: Tech lead]', '[PLACEHOLDER: # engineers]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Tech Stack Constraints
      h2('3. Tech Stack Constraints'),
      body('The platform mandates the following technology choices. All project teams within this platform must use these unless a deviation is approved.'),
      createTable(
        ['Layer', 'Technology', 'Version', 'Rationale'],
        [
          ['Frontend Framework', '[PLACEHOLDER: e.g., React 18, Next.js 14]', '[PLACEHOLDER: Min version]', '[PLACEHOLDER: Why this choice]'],
          ['Backend Framework', '[PLACEHOLDER: e.g., Node.js + Express, .NET 8]', '[PLACEHOLDER: Min version]', '[PLACEHOLDER: Why this choice]'],
          ['Database', '[PLACEHOLDER: e.g., PostgreSQL 15, MongoDB 7]', '[PLACEHOLDER: Min version]', '[PLACEHOLDER: Why this choice]'],
          ['Cache', '[PLACEHOLDER: e.g., Redis 7]', '[PLACEHOLDER: Min version]', '[PLACEHOLDER: Why this choice]'],
          ['Message Queue', '[PLACEHOLDER: e.g., RabbitMQ, Kafka]', '[PLACEHOLDER: Min version]', '[PLACEHOLDER: Why this choice]'],
          ['CI/CD', '[PLACEHOLDER: e.g., GitHub Actions, Azure DevOps]', '[PLACEHOLDER: Version]', '[PLACEHOLDER: Why this choice]'],
          ['Container Runtime', '[PLACEHOLDER: e.g., Docker, Kubernetes]', '[PLACEHOLDER: Version]', '[PLACEHOLDER: Why this choice]'],
          ['Monitoring', '[PLACEHOLDER: e.g., Datadog, Grafana + Prometheus]', '[PLACEHOLDER: Version]', '[PLACEHOLDER: Why this choice]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Shared Services
      h2('4. Shared Services and Libraries'),
      body('Platform-level shared services and libraries that all project teams must consume rather than building their own.'),
      createTable(
        ['Service / Library', 'Purpose', 'Owner Team', 'Contract Location'],
        [
          ['[PLACEHOLDER: e.g., Auth Service]', '[PLACEHOLDER: What it provides]', '[PLACEHOLDER: Team name]', '[PLACEHOLDER: API spec URL or repo path]'],
          ['[PLACEHOLDER: e.g., Notification Hub]', '[PLACEHOLDER: What it provides]', '[PLACEHOLDER: Team name]', '[PLACEHOLDER: API spec URL or repo path]'],
          ['[PLACEHOLDER: e.g., Common UI Library]', '[PLACEHOLDER: What it provides]', '[PLACEHOLDER: Team name]', '[PLACEHOLDER: NPM package or repo path]'],
          ['[PLACEHOLDER: e.g., Logging Library]', '[PLACEHOLDER: What it provides]', '[PLACEHOLDER: Team name]', '[PLACEHOLDER: NPM package or repo path]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. API Contracts
      h2('5. API Contract Standards'),
      body('All inter-service APIs within this platform must follow these contract standards in addition to the L1 API standards.'),
      h3('5.1 Internal API Requirements'),
      createTable(
        ['Requirement', 'Standard', 'Enforcement'],
        [
          ['API Spec Format', '[PLACEHOLDER: e.g., OpenAPI 3.1]', 'CI gate - spec must exist before implementation PR'],
          ['Versioning', '[PLACEHOLDER: e.g., URL path versioning /v1/]', 'CI gate - version in URL path required'],
          ['Contract Testing', '[PLACEHOLDER: e.g., Pact or contract tests required]', 'CI gate - contract tests must pass'],
          ['Breaking Change Policy', '[PLACEHOLDER: e.g., 90-day deprecation window]', 'Manual review - architecture board approval required'],
          ['Documentation', '[PLACEHOLDER: e.g., Auto-generated from spec + examples required]', 'CI gate - doc generation in pipeline']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 Event Contracts'),
      placeholder('[PLACEHOLDER: Define standards for async communication - event schemas, naming conventions, event catalog requirements. Example: "All domain events must use CloudEvents 1.0 envelope format with JSON Schema validation."]'),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Platform-Specific Standards
      h2('6. Platform-Specific Standards'),
      body('These standards extend the L1 organization standards with platform-specific requirements.'),
      createTable(
        ['Area', 'L1 Baseline', 'L2 Platform Addition', 'Rationale'],
        [
          ['[PLACEHOLDER: e.g., Testing]', '[PLACEHOLDER: L1 rule reference]', '[PLACEHOLDER: Stricter or additional platform rule]', '[PLACEHOLDER: Why this platform needs more]'],
          ['[PLACEHOLDER: e.g., Security]', '[PLACEHOLDER: L1 rule reference]', '[PLACEHOLDER: Stricter or additional platform rule]', '[PLACEHOLDER: Why this platform needs more]'],
          ['[PLACEHOLDER: e.g., Performance]', '[PLACEHOLDER: L1 rule reference]', '[PLACEHOLDER: Stricter or additional platform rule]', '[PLACEHOLDER: Why this platform needs more]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('L2 constitutions can only add stricter rules on top of L1. They cannot relax or remove any L1 requirement. If a platform needs an exception, use the deviation workflow (B02-deviation-workflow).', 'Inheritance Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Deployment and Environment Standards
      h2('7. Deployment and Environment Standards'),
      createTable(
        ['Environment', 'Purpose', 'Access', 'Deploy Frequency'],
        [
          ['Development', '[PLACEHOLDER: Developer testing]', '[PLACEHOLDER: All platform engineers]', '[PLACEHOLDER: On every push]'],
          ['Staging', '[PLACEHOLDER: Integration testing]', '[PLACEHOLDER: Platform teams + QA]', '[PLACEHOLDER: Daily / on merge to main]'],
          ['Production', '[PLACEHOLDER: Live traffic]', '[PLACEHOLDER: Restricted - deploy pipeline only]', '[PLACEHOLDER: On release tag]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Governance
      h2('8. Platform Governance'),
      h3('8.1 Decision Authority'),
      createTable(
        ['Decision Type', 'Decision Maker', 'Escalation Path'],
        [
          ['New service creation', '[PLACEHOLDER: Platform architect]', '[PLACEHOLDER: VP Engineering]'],
          ['Tech stack deviation', '[PLACEHOLDER: Platform architect + Architecture board]', '[PLACEHOLDER: CTO]'],
          ['Breaking API change', '[PLACEHOLDER: Platform architect + affected team leads]', '[PLACEHOLDER: VP Engineering]'],
          ['New shared service', '[PLACEHOLDER: Platform architect]', '[PLACEHOLDER: Architecture board]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('8.2 Review Cadence'),
      placeholder('[PLACEHOLDER: Define how often the platform constitution is reviewed. Example: "Quarterly review by platform architect and team leads. Annual review by architecture board."]'),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. Approval
      h2('9. Approval and Signatures'),
      createTable(
        ['Role', 'Name', 'Date', 'Signature'],
        [
          ['Platform Architect', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['Engineering Manager', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]'],
          ['L1 Constitution Owner', '[PLACEHOLDER]', '[PLACEHOLDER: YYYY-MM-DD]', '[PLACEHOLDER]']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. Related
      h2('10. Related Documents'),
      createTable(
        ['Document', 'ID', 'Relationship'],
        [
          ['L1 Organization Constitution', 'B02-constitution-template-l1', 'Parent - all L1 rules inherited'],
          ['L3 Project Constitution Template', 'B02-constitution-template-l3', 'Child template - extends this L2 constitution'],
          ['Deviation Workflow', 'B02-deviation-workflow', 'Process for requesting exceptions'],
          ['Governance Anti-Patterns', 'B02-governance-anti-patterns', 'Common pitfalls to avoid']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/governance/B02-constitution-template-l2.docx', buffer);
  console.log('Generated: content/governance/B02-constitution-template-l2.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
