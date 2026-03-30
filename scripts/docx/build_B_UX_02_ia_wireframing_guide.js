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
  title: 'Information Architecture & Wireframing How-To Guide',
  description: 'Step-by-step guide for building IA, user flows, and lo-fi wireframes after research.',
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
            new TextRun({ text: 'B-UX-02', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B-UX-02 | Module UX: UX & Pre-SDD Design Process',
        'Information Architecture & Wireframing Guide',
        'Build sitemaps, user flows, and lo-fi wireframes from validated research'
      ),
      new Paragraph({ spacing: { after: 200 } }),

      // 1. What You'll Produce
      h2('1. What You Will Produce'),
      body('By completing this guide, you will produce three key artifacts: a sitemap that defines the structural hierarchy of your application, user flow diagrams that map how users navigate through key tasks, and lo-fi wireframes that establish layout and content priority for each screen. These artifacts translate research insights into a concrete, testable structure.'),
      createCallout('Output artifacts: A sitemap document, user flow diagrams, and lo-fi wireframes stored in your project\'s DesignBriefs/ux/ folder. These feed directly into high-fidelity UI design and spec template creation.', 'Deliverable'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. When To Do This
      h2('2. When To Do This'),
      body('Information architecture and wireframing happen after UX research is complete and before high-fidelity UI design. The research brief with validated personas and journey maps must be approved before starting this phase.'),
      createTable(
        ['Prerequisite', 'Status Required', 'Where to Find It'],
        [
          ['Research brief', 'Approved by Product Owner', 'DesignBriefs/research/'],
          ['Personas', 'Validated with real user data', 'Research brief'],
          ['Journey maps', 'Complete with edge cases', 'Research brief'],
          ['Problem statement', 'Signed off by stakeholders', 'Research brief']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Who Does This
      h2('3. Who Does This'),
      createTable(
        ['Role', 'Responsibility'],
        [
          ['UX Designer', 'Creates sitemap, user flows, and wireframes. Conducts usability testing on wireframes.'],
          ['Developer', 'Reviews IA for technical feasibility. Flags navigation patterns that conflict with framework constraints. Validates data flow assumptions in user flows.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Steps
      h2('4. Steps'),

      h3('Step 1: Build the Information Architecture'),
      body('Start by listing every content type, feature, and function your application needs based on the research brief. Group related items using card sorting results or affinity mapping. Organize groups into a hierarchical sitemap with a maximum depth of 3 levels. Label each node with clear, user-facing terminology.'),
      createCallout('AI-Assist Tip: Provide your personas, journey maps, and feature list to AI and ask it to suggest an initial IA grouping. AI is effective at identifying logical clusters. Validate the grouping against actual user mental models from your research, not just logical categories.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 2: Map User Flows'),
      body('For each primary task identified in your journey maps, create a user flow diagram. Start with the entry point, map every decision point, and show all possible paths including error states, empty states, and edge cases. Use standard flow notation: rectangles for screens, diamonds for decisions, circles for start/end.'),
      createCallout('AI-Assist Tip: Describe the user task to AI and ask for a flow diagram in text notation. AI handles happy-path flows well. You must add error branches, permission checks, loading states, and offline scenarios manually, as AI consistently omits these.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 3: Create Lo-Fi Wireframes'),
      body('Translate your sitemap and flows into low-fidelity wireframes for each unique screen. Use grayscale only, no branding or color. Focus on content hierarchy, layout structure, and interaction patterns. Include annotations explaining the purpose of each element and how it connects to user needs from research.'),
      createCallout('AI-Assist Tip: Use AI to generate wireframe descriptions or basic layouts from your IA. AI can suggest component placement based on common UI patterns. Always cross-reference against your specific user needs, as AI defaults to generic layouts that may not match your users\' priorities.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 4: Conduct Usability Testing'),
      body('Test wireframes with 3-5 representative users using paper prototyping or clickable wireframe tools. Give participants realistic tasks based on your user flows. Observe where they hesitate, make errors, or express confusion. Document findings and iterate on the wireframes before moving to high-fidelity design.'),
      createCallout('AI-Assist Tip: AI can help draft usability test scripts and task scenarios from your user flows. It can also help analyze test session notes to identify patterns. The actual observation of users must be done by a human researcher.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. AI Pitfalls
      h2('5. AI Pitfalls'),
      createWarningCallout('Common mistakes when using AI for IA and wireframing. Each pitfall includes a concrete mitigation strategy.', 'Warning'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Pitfall', 'Why It Happens', 'Mitigation'],
        [
          ['Generic information architecture', 'AI defaults to standard patterns (dashboard, settings, profile) without considering your specific users\' mental models', 'Run card sorting with real users to validate groupings. Your IA must reflect how your users think, not industry conventions.'],
          ['Missing error and empty states', 'AI models the happy path and rarely considers what happens when data is missing, permissions are denied, or networks fail', 'Create an explicit checklist of states for every screen: loading, empty, error, permission denied, offline. Review each wireframe against this list.'],
          ['Over-complex navigation', 'AI suggests feature-rich navigation with many levels, which can overwhelm users and increase cognitive load', 'Apply the 3-click rule: users should reach any primary content within 3 navigations. Flatten deep hierarchies.'],
          ['Ignoring responsive considerations', 'AI-generated wireframes often assume desktop-only layouts without considering mobile or tablet breakpoints', 'Wireframe mobile-first. Create separate wireframes for mobile, tablet, and desktop for key screens.'],
          ['Skipping accessibility patterns', 'AI rarely includes keyboard navigation paths, screen reader annotations, or focus order in wireframe suggestions', 'Add tab order annotations, landmark region labels, and alt text notes to every wireframe. Reference WCAG 2.1 AA requirements.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Handoff Checklist
      h2('6. Handoff Checklist'),
      body('Before moving to high-fidelity UI design, confirm all of the following:'),
      createTable(
        ['Check', 'Criteria', 'Evidence'],
        [
          ['Sitemap complete', 'All content areas and features mapped with max 3 levels of depth', 'Sitemap document in DesignBriefs/ux/'],
          ['User flows documented', 'Flows for all primary tasks including error and edge-case paths', 'Flow diagrams in DesignBriefs/ux/'],
          ['Wireframes created', 'Lo-fi wireframes for every unique screen with annotations', 'Wireframe files in DesignBriefs/ux/'],
          ['Responsive considered', 'Key screens wireframed for mobile, tablet, and desktop', 'Responsive wireframes in set'],
          ['Usability tested', 'Wireframes tested with 3-5 users; findings documented and applied', 'Test report in DesignBriefs/ux/'],
          ['Developer feasibility', 'Developer has reviewed IA and flows for technical constraints', 'Review sign-off documented'],
          ['Artifacts filed', 'All deliverables stored in DesignBriefs/ux/ with clear naming', 'Files exist in correct location']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Related Documents
      h2('7. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relationship'],
        [
          ['UX Research Guide', 'B-UX-01-ux-research-guide', 'Prerequisite: research must be complete before IA work'],
          ['AI-Assisted UI Design Guide', 'B-UX-03-ai-ui-design-guide', 'Next step: hi-fi design follows wireframe approval'],
          ['UI Spec Template', 'B03-tpl-ui-spec', 'Wireframes feed into UI spec template creation']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/ux/B-UX-02-ia-wireframing-guide.docx', buffer);
  console.log('Generated: content/ux/B-UX-02-ia-wireframing-guide.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
