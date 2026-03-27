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

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Design Briefs Folder Structure How-To Guide',
  description: 'Step-by-step guide for organizing design artifacts in the DesignBriefs folder before /specify.',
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
            new TextRun({ text: 'B-UX-04', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 0 | Module UX', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B-UX-04 | Module UX: UX & Pre-SDD Design Process',
        'Design Briefs Folder Structure Guide',
        'Organize all design artifacts for seamless handoff to /specify'
      ),
      new Paragraph({ spacing: { after: 200 } }),

      // 1. What You'll Produce
      h2('1. What You Will Produce'),
      body('By completing this guide, you will produce a structured DesignBriefs/ folder containing four organized subdirectories: /research (personas, journey maps, research briefs), /ux (sitemaps, user flows, wireframes), /design-system (hi-fi mockups, tokens, component docs), and /requirements (business rules, constraints, acceptance criteria). This folder becomes the single source of truth that SpecKit reads during /specify.'),
      createCallout('Output artifact: A complete DesignBriefs/ folder structure with all design artifacts organized, cross-referenced, and validated for spec generation. This is the bridge between design and specification.', 'Deliverable'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. When To Do This
      h2('2. When To Do This'),
      body('The DesignBriefs folder is assembled after UI design is complete and before running /specify. This is the final step in the pre-SDD design process. All upstream artifacts (research, wireframes, mockups) must be finalized before organizing them into this structure.'),
      createTable(
        ['Prerequisite', 'Status Required', 'Source Guide'],
        [
          ['Research brief', 'Complete and approved', 'B-UX-01-ux-research-guide'],
          ['Wireframes', 'Usability tested and iterated', 'B-UX-02-ia-wireframing-guide'],
          ['Hi-fi mockups', 'Design reviewed and approved', 'B-UX-03-ai-ui-design-guide'],
          ['Business requirements', 'Documented and prioritized', 'Product Owner / BA deliverable']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Who Does This
      h2('3. Who Does This'),
      createTable(
        ['Role', 'Responsibility'],
        [
          ['UX Designer', 'Organizes research and design artifacts into the correct subdirectories. Validates completeness of UX deliverables.'],
          ['Business Analyst', 'Places business requirements, acceptance criteria, and constraint documents into /requirements. Validates traceability from requirements to design artifacts.'],
          ['Product Owner', 'Reviews the complete DesignBriefs/ folder for strategic alignment. Signs off that the folder is ready for /specify.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Steps
      h2('4. Steps'),

      h3('Step 1: Create the Folder Structure'),
      body('Create the DesignBriefs/ folder at the root of your project repository. Create four subdirectories: /research, /ux, /design-system, and /requirements. Each subdirectory has a specific purpose and expected contents.'),
      createCallout('AI-Assist Tip: Ask AI to generate a shell script or project scaffolding command that creates the full folder structure with README templates in each subdirectory. AI can produce consistent folder structures quickly. Verify the structure matches your project\'s conventions before running.', 'AI-Assist'),
      new Paragraph({ spacing: { after: 100 } }),

      createTable(
        ['Subdirectory', 'Purpose', 'Expected Contents'],
        [
          ['/research', 'User research artifacts', 'Research brief, personas, journey maps, interview summaries, competitive analysis'],
          ['/ux', 'Information architecture and wireframes', 'Sitemap, user flow diagrams, lo-fi wireframes, usability test reports'],
          ['/design-system', 'Visual design and components', 'Hi-fi mockups, design tokens, component inventory, interaction specs, accessibility audit'],
          ['/requirements', 'Business and technical requirements', 'Business rules, acceptance criteria, constraints, non-functional requirements, data models']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 2: Place Artifacts in Correct Locations'),
      body('Move or copy all design artifacts from their working locations into the appropriate DesignBriefs/ subdirectory. Use consistent file naming: [type]-[feature]-[version].[ext] (e.g., persona-admin-user-v1.pdf, wireframe-dashboard-v2.png). Ensure no artifacts are duplicated across subdirectories.'),
      createCallout('AI-Assist Tip: Provide AI with your list of artifact files and ask it to generate a mapping table showing which file goes in which subdirectory. AI can also suggest consistent naming conventions based on your file list. Always verify that the mapped locations make logical sense for your project.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 3: Create Spec Linkage'),
      body('Add a MANIFEST.md file at the DesignBriefs/ root that indexes every artifact with its path, type, status, and relationship to other artifacts. This manifest is what SpecKit reads to understand what design context is available when generating specifications. Include cross-references between related artifacts (e.g., link each wireframe to its source persona and journey map).'),
      createCallout('AI-Assist Tip: Feed your complete file list to AI and ask it to generate the MANIFEST.md with cross-references. AI excels at creating structured index documents. Verify that every cross-reference points to an actual file and that no artifacts are missing from the manifest.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 4: Validate Completeness'),
      body('Run a completeness check against the handoff checklist below. Every required artifact must be present, correctly named, and properly cross-referenced in the manifest. Missing artifacts create gaps in specification generation. Flag any gaps and resolve them before declaring the folder ready for /specify.'),
      createCallout('AI-Assist Tip: Ask AI to analyze your MANIFEST.md against a completeness template and identify gaps. AI can compare your manifest against the expected artifact list and highlight missing items. Always perform a manual review of the AI-identified gaps to confirm they are real omissions.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. AI Pitfalls
      h2('5. AI Pitfalls'),
      createWarningCallout('These mistakes during DesignBriefs assembly can cause spec generation to produce incomplete or incorrect specifications.', 'Warning'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Pitfall', 'Why It Happens', 'Mitigation'],
        [
          ['Orphaned artifacts', 'AI-generated manifests may list files that were renamed or moved, creating broken references', 'Run a script to verify every manifest entry points to an actual file. Automate this check in CI.'],
          ['Missing context for spec generation', 'Teams skip requirements or research artifacts, assuming mockups alone are sufficient for /specify', 'Use the completeness checklist. SpecKit produces better specs when research context (personas, journey maps) is included.'],
          ['Inconsistent naming', 'Different team members use different naming conventions, making the folder hard to navigate', 'Establish naming conventions before artifact creation begins. Use AI to batch-rename files to match the convention.'],
          ['Stale artifacts', 'Earlier versions of wireframes or mockups remain in the folder alongside updated versions, confusing /specify', 'Version artifacts explicitly (v1, v2). Remove or archive superseded versions. The manifest should reference only current versions.'],
          ['Over-structured folders', 'AI suggests deeply nested folder hierarchies that add navigation overhead without organizational value', 'Keep the structure flat within each subdirectory. Two levels maximum. If you need more, your project may need to be split.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Handoff Checklist
      h2('6. Handoff Checklist'),
      body('Before running /specify, confirm all of the following:'),
      createTable(
        ['Check', 'Criteria', 'Evidence'],
        [
          ['Folder structure created', 'DesignBriefs/ with /research, /ux, /design-system, /requirements subdirs', 'Folder exists in project root'],
          ['Research artifacts filed', 'Research brief, personas, journey maps in /research', 'Files present and named consistently'],
          ['UX artifacts filed', 'Sitemap, flows, wireframes in /ux', 'Files present and named consistently'],
          ['Design artifacts filed', 'Mockups, tokens, component docs in /design-system', 'Files present and named consistently'],
          ['Requirements documented', 'Business rules, acceptance criteria in /requirements', 'Files present and named consistently'],
          ['MANIFEST.md complete', 'Every artifact indexed with cross-references', 'Manifest at DesignBriefs/MANIFEST.md'],
          ['No stale versions', 'Only current artifact versions present; old versions archived', 'Manifest references verified against files'],
          ['Product Owner sign-off', 'PO has reviewed folder completeness and approved for /specify', 'Sign-off recorded in MANIFEST.md or ticket']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Related Documents
      h2('7. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relationship'],
        [
          ['AI-Assisted UI Design Guide', 'B-UX-03-ai-ui-design-guide', 'Prerequisite: design must be complete before assembling briefs'],
          ['UX Research Guide', 'B-UX-01-ux-research-guide', 'Source of research artifacts placed in /research'],
          ['SpecKit Workflow Guide', 'B15-speckit-workflow', 'SpecKit reads DesignBriefs/ during /specify to generate specifications']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/ux/B-UX-04-design-briefs-guide.docx', buffer);
  console.log('Generated: content/ux/B-UX-04-design-briefs-guide.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
