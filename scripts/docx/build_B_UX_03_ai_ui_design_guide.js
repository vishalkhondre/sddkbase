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
  title: 'AI-Assisted UI Design How-To Guide',
  description: 'Step-by-step guide for creating high-fidelity mockups using AI-assisted design tools.',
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
            new TextRun({ text: 'B-UX-03', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B-UX-03 | Module UX: UX & Pre-SDD Design Process',
        'AI-Assisted UI Design Guide',
        'Create high-fidelity mockups and design system documentation with AI assistance'
      ),
      new Paragraph({ spacing: { after: 200 } }),

      // 1. What You'll Produce
      h2('1. What You Will Produce'),
      body('By completing this guide, you will produce high-fidelity mockups for all screens identified in your wireframes, design system usage documentation that maps your mockups to component libraries, and interaction pattern specifications that define animations, transitions, and micro-interactions. These artifacts are the final design deliverables before specification work begins.'),
      createCallout('Output artifacts: Hi-fi mockups (Figma, Sketch, or equivalent), design system usage documentation, and interaction specifications stored in your project\'s DesignBriefs/design-system/ folder.', 'Deliverable'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. When To Do This
      h2('2. When To Do This'),
      body('AI-assisted UI design begins after wireframes have been approved through usability testing. This phase transforms validated lo-fi wireframes into production-ready visual designs. Do not start hi-fi design without approved wireframes, as changes at the hi-fi level are significantly more expensive.'),
      createTable(
        ['Prerequisite', 'Status Required', 'Where to Find It'],
        [
          ['Lo-fi wireframes', 'Usability tested and approved', 'DesignBriefs/ux/'],
          ['Sitemap', 'Finalized with all screens identified', 'DesignBriefs/ux/'],
          ['User flows', 'All primary and error flows documented', 'DesignBriefs/ux/'],
          ['Design system', 'Selected or defined (new project) or existing (existing product)', 'DesignBriefs/design-system/ or org design system repo']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Who Does This
      h2('3. Who Does This'),
      createTable(
        ['Role', 'Responsibility'],
        [
          ['UX Designer', 'Creates hi-fi mockups, defines interaction patterns, documents design system usage, conducts design reviews'],
          ['Developer', 'Reviews mockups for implementation feasibility, validates component availability in the chosen framework, flags performance concerns with complex animations']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Steps
      h2('4. Steps'),

      h3('Step 1: Select or Define the Design System'),
      body('If your organization has an existing design system, map its components to your wireframe elements. If starting fresh, define foundational tokens: color palette, typography scale, spacing grid, border radii, and shadow levels. Document component variants needed for your screens.'),
      createCallout('AI-Assist Tip: Provide your brand guidelines and wireframes to AI and ask it to suggest a design token set (colors, typography, spacing). AI is strong at generating consistent token scales. Verify contrast ratios meet WCAG AA (4.5:1 for normal text, 3:1 for large text) as AI rarely checks this.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 2: Generate AI-Assisted Layouts'),
      body('Use AI design tools to generate initial hi-fi layouts from your wireframes. Provide the wireframe structure, design tokens, and content examples. Review each generated layout against your wireframe annotations to verify content hierarchy and interaction patterns are preserved.'),
      createCallout('AI-Assist Tip: Feed wireframes and design tokens to AI layout generators. These tools can rapidly produce multiple layout variations. Evaluate each variation against your user research findings. The layout that scores highest on task completion (from your user flows) wins, not the one that looks most polished.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 3: Design Components'),
      body('Build or customize each component needed for your screens. For each component, define all states: default, hover, active, focus, disabled, loading, error, and empty. Ensure every interactive component has a visible focus indicator for keyboard navigation. Document component props and variants.'),
      createCallout('AI-Assist Tip: Ask AI to generate component state matrices showing all required states for each component type. AI can quickly produce comprehensive state lists. Verify that every state has a distinct visual treatment and that state transitions are clearly defined.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 4: Define Interaction Patterns'),
      body('Specify all animations, transitions, and micro-interactions. Define timing functions, durations, and triggers. Keep animations under 300ms for UI feedback and under 500ms for content transitions. Document reduced-motion alternatives for every animation.'),
      createCallout('AI-Assist Tip: Use AI to generate CSS/animation specifications from your interaction descriptions. AI produces syntactically correct animation code. Always test animations on lower-powered devices and verify that prefers-reduced-motion media queries are included.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 5: Conduct Design Review'),
      body('Present hi-fi mockups to the development team and stakeholders. Walk through each screen using the user flows from wireframing. Verify that the visual design preserves the content hierarchy and interaction patterns validated during usability testing. Collect feedback and iterate.'),
      createCallout('AI-Assist Tip: AI can help prepare design review presentations by generating comparison views (wireframe vs. hi-fi) and accessibility audit summaries. Use these as supporting materials. The actual design critique must involve human judgment about brand alignment and user experience quality.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. AI Pitfalls
      h2('5. AI Pitfalls'),
      createWarningCallout('These are the most dangerous mistakes when using AI for UI design. Each one can result in designs that look polished but fail users.', 'Warning'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Pitfall', 'Why It Happens', 'Mitigation'],
        [
          ['Hallucinated components', 'AI generates UI components that do not exist in your chosen design system or framework, creating implementation gaps', 'Cross-reference every AI-suggested component against your actual design system inventory. If it does not exist, build it or substitute.'],
          ['Inconsistent spacing', 'AI-generated layouts use arbitrary spacing values rather than your defined spacing scale, breaking visual rhythm', 'Lock your spacing scale (e.g., 4px base unit) before generating layouts. Audit every AI output against the scale grid.'],
          ['Accessibility violations', 'AI prioritizes visual aesthetics over contrast ratios, touch targets, focus indicators, and screen reader compatibility', 'Run automated accessibility checks (axe, Lighthouse) on every mockup. Test with keyboard-only navigation. Check all text against WCAG AA contrast requirements.'],
          ['Brand deviation', 'AI generates designs that look generically modern but drift from your brand guidelines in subtle ways (wrong tonal palette, mismatched typography feel)', 'Create a brand compliance checklist: logo usage, color fidelity, typography matching, tone of imagery. Review every AI output against this checklist.'],
          ['Over-designed states', 'AI creates visually elaborate loading spinners, skeleton screens, and error states that add development complexity without proportional UX value', 'Apply the 80/20 rule: simple states (loading, empty, error) should use minimal design. Reserve design complexity for primary interaction states.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Handoff Checklist
      h2('6. Handoff Checklist'),
      body('Before moving to the Design Briefs phase, confirm all of the following:'),
      createTable(
        ['Check', 'Criteria', 'Evidence'],
        [
          ['Hi-fi mockups complete', 'All screens from wireframes have hi-fi versions with all states', 'Mockup files in DesignBriefs/design-system/'],
          ['Design system documented', 'All tokens, components, and variants are documented', 'Design system docs in DesignBriefs/design-system/'],
          ['Interaction specs defined', 'Animations, transitions, and micro-interactions specified with timing', 'Interaction spec document'],
          ['Accessibility verified', 'All mockups pass WCAG AA contrast and touch target checks', 'Accessibility audit report'],
          ['Responsive designs', 'Key screens designed for mobile, tablet, and desktop breakpoints', 'Responsive mockup variants'],
          ['Developer review passed', 'Developer has confirmed implementation feasibility for all designs', 'Review sign-off documented'],
          ['Reduced motion alternatives', 'Every animation has a prefers-reduced-motion alternative defined', 'Documented in interaction specs']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Related Documents
      h2('7. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relationship'],
        [
          ['IA & Wireframing Guide', 'B-UX-02-ia-wireframing-guide', 'Prerequisite: wireframes must be approved before hi-fi design'],
          ['UI/UX Standards', 'B01-ui-ux-standards', 'Standards that govern all UI design decisions'],
          ['Design Briefs Guide', 'B-UX-04-design-briefs-guide', 'Next step: organizing all design artifacts for spec handoff']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/ux/B-UX-03-ai-ui-design-guide.docx', buffer);
  console.log('Generated: content/ux/B-UX-03-ai-ui-design-guide.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
