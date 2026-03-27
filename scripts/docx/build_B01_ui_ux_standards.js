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
const PAGE_WIDTH = 9360; // Content width in DXA (8.5" - 2*0.75" margins)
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
  title: 'UI/UX Standards',
  description: 'Organization-level UI/UX design standards covering design systems, accessibility, responsive design, and component architecture.',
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
            new TextRun({ text: 'B01-UIUX-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 1 | Module 01', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-UIUX-STD | Module 01: Organization-Level Standards',
        'UI/UX Standards',
        'Design system governance, accessibility, responsive design, and component architecture standards for the enterprise'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for user interface and user experience design. It establishes mandatory patterns for design tokens, typography, color palette governance, component architecture, accessibility compliance, responsive breakpoints, iconography, and motion design. All teams building user-facing applications must follow these standards to deliver a consistent, accessible, and performant experience across the product portfolio.'),

      // 2. Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Design Handoff', 'Static mockups in Figma thrown over the wall; developers reinterpret designs', 'UI spec templates capture design tokens, states, and variants; AI generates component scaffolds from specs'],
          ['Component Library', 'Built ad-hoc per project; duplicated across teams', 'Shared component library defined in constitution; AI validates usage during /specify'],
          ['Accessibility', 'Audited manually after launch; remediation is costly', 'WCAG 2.1 AA rules codified in linting; AI checks contrast, ARIA, and keyboard nav during spec review'],
          ['Responsive Design', 'Breakpoints chosen per project; inconsistent behavior', 'Standard breakpoints enforced via design tokens; spec templates require responsive states'],
          ['Design Consistency', 'Style guide PDF that teams forget to follow', 'Design tokens in code; CI gates reject non-token color and spacing values'],
          ['Usability Testing', 'Conducted late in cycle or skipped entirely', 'UX research integrated into Phase 0; spec includes usability criteria for AI validation']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Design System First: ', 'All UI work must start from the shared design system. Custom one-off styles are prohibited unless approved through the deviation workflow. The design system is the single source of truth for visual and interaction patterns.'),
      bodyBold('P2 — Component-Based Architecture: ', 'Interfaces must be composed from reusable, self-contained components. Each component owns its markup, styles, and behavior. Components must be documented in the component library with props, states, and usage examples.'),
      bodyBold('P3 — Accessibility Non-Negotiable: ', 'Every interface must meet WCAG 2.1 Level AA compliance. Accessibility is not a phase-two concern or a nice-to-have. It is a hard gate for production release. All interactive elements must be keyboard-navigable and screen-reader compatible.'),
      bodyBold('P4 — Responsive by Default: ', 'Every screen must render correctly across all standard breakpoints (mobile, tablet, desktop, wide). Responsive behavior must be defined at spec time, not discovered during QA. Mobile-first CSS is the required approach.'),
      bodyBold('P5 — User-Centered Design: ', 'Design decisions must be grounded in user research, not assumptions. Every feature spec must reference the target user persona and include at least one measurable usability success criterion.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Design Tokens'),
      body('Design tokens are the atomic values that define the visual language. All spacing, color, typography, border-radius, shadow, and z-index values must come from the token set. Hardcoded values are rejected by CI linting.'),
      createTable(
        ['Token Category', 'Format', 'Example', 'Usage'],
        [
          ['Color', 'color-{semantic}-{shade}', 'color-primary-500', 'Backgrounds, text, borders'],
          ['Spacing', 'space-{size}', 'space-4 (16px)', 'Margin, padding, gap'],
          ['Font Size', 'text-{size}', 'text-base (16px)', 'All typography sizing'],
          ['Font Weight', 'font-{weight}', 'font-semibold (600)', 'Heading and body weight'],
          ['Border Radius', 'radius-{size}', 'radius-md (8px)', 'Cards, buttons, inputs'],
          ['Shadow', 'shadow-{level}', 'shadow-md', 'Elevation layers'],
          ['Z-Index', 'z-{layer}', 'z-modal (1000)', 'Stacking context'],
          ['Breakpoint', 'screen-{size}', 'screen-md (768px)', 'Responsive media queries']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Typography Scale'),
      body('A consistent type scale creates visual hierarchy and readability. All font sizes, weights, and line heights must use token values.'),
      createTable(
        ['Level', 'Token', 'Size', 'Weight', 'Line Height', 'Usage'],
        [
          ['Display', 'text-4xl', '36px', '800', '1.2', 'Hero sections, landing pages'],
          ['H1', 'text-3xl', '30px', '700', '1.25', 'Page titles'],
          ['H2', 'text-2xl', '24px', '700', '1.3', 'Section headings'],
          ['H3', 'text-xl', '20px', '600', '1.35', 'Subsection headings'],
          ['H4', 'text-lg', '18px', '600', '1.4', 'Card titles, labels'],
          ['Body', 'text-base', '16px', '400', '1.6', 'Primary body text'],
          ['Small', 'text-sm', '14px', '400', '1.5', 'Secondary text, captions'],
          ['Caption', 'text-xs', '12px', '400', '1.4', 'Labels, metadata, timestamps']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Spacing System'),
      body('The spacing system uses a 4px base unit. All margin, padding, and gap values must use these tokens. Arbitrary pixel values are not permitted.'),
      createTable(
        ['Token', 'Value', 'Common Usage'],
        [
          ['space-0', '0px', 'Reset spacing'],
          ['space-1', '4px', 'Tight inline spacing, icon gaps'],
          ['space-2', '8px', 'Compact element spacing'],
          ['space-3', '12px', 'Input padding, small gaps'],
          ['space-4', '16px', 'Standard element spacing'],
          ['space-6', '24px', 'Section padding, card padding'],
          ['space-8', '32px', 'Section gaps'],
          ['space-12', '48px', 'Page section separation'],
          ['space-16', '64px', 'Major layout divisions']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Color Palette Governance'),
      body('The color palette is organized by semantic role, not by hue name. Teams must never introduce new colors without a governance review and design system update.'),
      createTable(
        ['Semantic Role', 'Token Prefix', 'Usage', 'Governance Rule'],
        [
          ['Primary', 'color-primary-*', 'Brand actions, primary buttons, links', 'Locked: changes require design system review'],
          ['Secondary', 'color-secondary-*', 'Supporting actions, secondary buttons', 'Locked: changes require design system review'],
          ['Neutral', 'color-neutral-*', 'Text, backgrounds, borders, dividers', 'Locked: 10-shade scale, no custom grays'],
          ['Success', 'color-success-*', 'Success states, confirmation, positive', 'Must pass 4.5:1 contrast on backgrounds'],
          ['Warning', 'color-warning-*', 'Warnings, caution states, alerts', 'Must pass 4.5:1 contrast on backgrounds'],
          ['Error', 'color-error-*', 'Error states, destructive actions, validation', 'Must pass 4.5:1 contrast on backgrounds'],
          ['Info', 'color-info-*', 'Informational states, tooltips, hints', 'Must pass 4.5:1 contrast on backgrounds']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),
      createCallout('Never reference colors by hex value in application code. Always use semantic tokens. Hardcoded hex values are rejected by the design-token linter in CI.', 'Color Governance Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Component Library Requirements'),
      body('Every component in the shared library must meet these requirements before release:'),
      createTable(
        ['Requirement', 'Standard', 'Enforcement'],
        [
          ['Props Documentation', 'TypeScript interface with JSDoc descriptions for every prop', 'CI: type-check and doc coverage gate'],
          ['Visual States', 'Default, hover, focus, active, disabled, loading, error states documented', 'Storybook story required for each state'],
          ['Accessibility', 'ARIA attributes, keyboard navigation, screen reader announcement', 'axe-core automated test in CI'],
          ['Responsive Behavior', 'Renders correctly at all breakpoints; documented responsive rules', 'Visual regression test at each breakpoint'],
          ['Theme Support', 'Uses design tokens only; supports light and dark themes', 'Token linter rejects hardcoded values'],
          ['Test Coverage', 'Unit tests for logic; interaction tests for user flows', 'Minimum 80% coverage gate'],
          ['Changelog', 'Semver versioning with documented breaking changes', 'Changeset file required in PR']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Accessibility (WCAG 2.1 AA)'),
      body('Accessibility compliance is a hard gate for production deployment. These rules apply to all user-facing interfaces:'),
      createTable(
        ['Area', 'Requirement', 'Test Method'],
        [
          ['Color Contrast', 'Text must meet 4.5:1 ratio (normal) or 3:1 (large text) against background', 'Automated: axe-core contrast checker'],
          ['Keyboard Navigation', 'All interactive elements reachable and operable via keyboard alone', 'Manual + automated: tab-order audit'],
          ['Focus Indicators', 'Visible focus ring on all focusable elements; never remove outline without replacement', 'Visual regression test'],
          ['ARIA Labels', 'All non-text content has aria-label or aria-labelledby; form inputs have associated labels', 'Automated: axe-core ARIA audit'],
          ['Alt Text', 'All informational images have descriptive alt text; decorative images use alt=""', 'Automated: img alt audit'],
          ['Heading Hierarchy', 'Headings follow sequential order (h1, h2, h3); no skipped levels', 'Automated: heading-order rule'],
          ['Form Validation', 'Errors announced to screen readers; error messages associated with fields via aria-describedby', 'Manual + automated'],
          ['Motion', 'Respect prefers-reduced-motion; no auto-playing animations longer than 5 seconds', 'CSS audit + manual test'],
          ['Touch Targets', 'Minimum 44x44px touch target size for mobile interactive elements', 'Automated: target-size audit']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 Responsive Breakpoints'),
      body('All applications must use these standard breakpoints. Custom breakpoints are not permitted without a deviation request.'),
      createTable(
        ['Breakpoint', 'Token', 'Min Width', 'Target Devices', 'Layout Strategy'],
        [
          ['Mobile', 'screen-sm', '0px', 'Phones (portrait)', 'Single column, stacked navigation'],
          ['Tablet', 'screen-md', '768px', 'Tablets, small laptops', 'Two-column where appropriate, collapsible sidebar'],
          ['Desktop', 'screen-lg', '1024px', 'Laptops, desktops', 'Full layout, persistent navigation'],
          ['Wide', 'screen-xl', '1280px', 'Large monitors', 'Max content width, centered layout'],
          ['Ultra-wide', 'screen-2xl', '1536px', 'Ultra-wide displays', 'Content max-width capped at 1400px']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),
      createCallout('Use mobile-first CSS: start with the smallest breakpoint styles as the default, then add min-width media queries for larger screens. Never use max-width queries as the primary approach.', 'Mobile-First Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Icon System'),
      body('The icon system provides consistent, accessible iconography across all interfaces:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Icon Library', 'Use the approved icon set (Lucide or equivalent); no mixing icon families', 'Visual consistency across products'],
          ['Size Scale', 'Icons use fixed sizes: 16px, 20px, 24px, 32px via tokens', 'Aligns with spacing system and type scale'],
          ['Color', 'Icons inherit text color via currentColor; no hardcoded fills', 'Supports theming and dark mode'],
          ['Accessibility', 'Decorative icons: aria-hidden="true"; meaningful icons: aria-label with description', 'Screen reader compatibility'],
          ['Format', 'SVG inline or as React components; no icon fonts, no raster images', 'Scalability, accessibility, tree-shaking'],
          ['Custom Icons', 'Must follow the icon grid template and pass design review', 'Maintains visual harmony']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 Motion and Animation'),
      body('Motion design must be purposeful, subtle, and respectful of user preferences:'),
      createTable(
        ['Rule', 'Standard', 'Example'],
        [
          ['Duration Tokens', 'Use duration tokens: fast (150ms), normal (250ms), slow (400ms)', 'Button hover: duration-fast; modal open: duration-normal'],
          ['Easing', 'Use easing tokens: ease-in-out for transitions, ease-out for entries, ease-in for exits', 'Menu slide-in: ease-out; menu slide-out: ease-in'],
          ['Reduced Motion', 'Wrap all animations in @media (prefers-reduced-motion: no-preference)', 'Users with motion sensitivity see instant state changes'],
          ['Purpose', 'Animation must communicate state change, guide attention, or provide feedback', 'Loading spinner = feedback; decorative parallax = not permitted'],
          ['Performance', 'Animate only transform and opacity; never animate layout properties (width, height, top)', 'GPU-accelerated properties avoid layout thrashing'],
          ['Auto-play', 'No auto-playing animations longer than 5 seconds without pause control', 'Carousels must have pause button and respect prefers-reduced-motion']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Good and Bad Examples
      h2('5. Good and Bad Examples'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Color usage', 'color: var(--color-primary-600)', 'color: #0D9488', 'Tokens enable theming and consistency'],
          ['Spacing', 'padding: var(--space-4)', 'padding: 15px', 'Token values align to the 4px grid'],
          ['Typography', 'font-size: var(--text-base)', 'font-size: 16px', 'Token ensures scale consistency'],
          ['Accessibility', '<button aria-label="Close dialog">X</button>', '<div onclick="close()">X</div>', 'Semantic HTML + ARIA for screen readers'],
          ['Responsive', '@media (min-width: 768px) { ... }', '@media (max-width: 767px) { ... }', 'Mobile-first uses min-width queries'],
          ['Component', '<Button variant="primary" size="md">', '<button class="blue-btn big-btn">', 'Component API with design tokens, not utility classes'],
          ['Icons', '<Icon name="search" aria-label="Search" />', '<img src="search.png" />', 'SVG components scale; raster images do not'],
          ['Animation', 'transition: transform 250ms ease-out', 'transition: all 1s linear', 'Specific property, purposeful duration, natural easing']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Design Tokens', 'All visual values from token set', 'No hardcoded hex, px, or font values'],
          ['Typography', '8-level type scale from Display to Caption', 'Always use text-* tokens'],
          ['Spacing', '4px base unit, token-only values', 'space-1 through space-16'],
          ['Color', 'Semantic roles: primary, secondary, neutral, status', 'Never reference by hex in code'],
          ['Components', 'Shared library, documented props and states', 'All states: default through error'],
          ['Accessibility', 'WCAG 2.1 AA mandatory', '4.5:1 contrast, keyboard nav, ARIA'],
          ['Responsive', '5 breakpoints, mobile-first CSS', 'screen-sm through screen-2xl'],
          ['Icons', 'SVG components from approved set', 'currentColor, aria-label for meaningful'],
          ['Motion', 'Purposeful, token-based duration and easing', 'Respect prefers-reduced-motion']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('UI/UX standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Design Token Linter', 'Rejects hardcoded color, spacing, and typography values in CSS/JSX', 'Pre-commit hook and CI pipeline'],
          ['axe-core Accessibility', 'WCAG 2.1 AA violations: contrast, ARIA, heading order, alt text', 'CI pipeline on every PR'],
          ['Visual Regression', 'Component screenshots compared against baselines at all breakpoints', 'CI pipeline on component PRs'],
          ['Storybook Coverage', 'All components have stories for every documented state', 'CI gate: story coverage check'],
          ['PR Review SOP', 'Design system compliance, responsive behavior, accessibility', 'Every PR touching UI components'],
          ['Spec Validation', '/specify validates UI spec against design system tokens and patterns', 'During spec creation']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these standards blocks merge via CI enforcement gates. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-ui-ux-standards.docx', buffer);
  console.log('Generated: content/standards/B01-ui-ux-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
