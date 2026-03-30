const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF';
const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCoverBlock(docId, title, subtitle) {
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      margins: { top: 400, bottom: 400, left: 300, right: 300 },
      children: [
        new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
      ]
    })] })]
  });
}

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
      margins: { top: 100, bottom: 100, left: 200, right: 200 }, children
    })] })]
  });
}

function createTable(headers, rows, colWidths) {
  const cw = colWidths || headers.map(() => Math.floor(PAGE_WIDTH / headers.length));
  const headerRow = new TableRow({ children: headers.map((h, i) => new TableCell({
    shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: cw[i], type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) });
  const dataRows = rows.map((row, idx) => new TableRow({ children: row.map((cell, i) => new TableCell({
    shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
    borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: cw[i], type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: String(cell), font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: cw, rows: [headerRow, ...dataRows] });
}

function h2(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function instruction(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 20, color: SLATE_600, italics: true })], spacing: { after: 100 } }); }
function placeholder(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: TEAL, bold: true })], spacing: { after: 80 } }); }
function spacer() { return new Paragraph({ spacing: { after: 200 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'UI Screen Spec Template',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B03-TPL-UI', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B03-TPL-UI | Module 03: Spec Templates', 'UI Screen Spec Template', 'Comprehensive template for specifying UI screens with user flows, components, state, and accessibility'),
      spacer(),
      createCallout('This is a reusable template. Fill in all [PLACEHOLDER] sections. Remove grey italic instructions before finalizing. Pair with B01-ui-ux-standards for design consistency.', 'Usage Instructions'),
      spacer(),

      h2('1. Document Metadata'),
      createTable(['Field', 'Value'], [
        ['Spec Title', '[PLACEHOLDER: Screen/page name]'],
        ['Spec ID', '[PLACEHOLDER: e.g., UI-001]'],
        ['Author', '[PLACEHOLDER: Name and role]'],
        ['Date Created', '[PLACEHOLDER: YYYY-MM-DD]'],
        ['Status', '[PLACEHOLDER: Draft / In Review / Approved]'],
        ['Design File', '[PLACEHOLDER: Figma/Sketch link]'],
        ['Parent Feature Spec', '[PLACEHOLDER: Link to feature spec this screen belongs to]']
      ], [4680, 4680]),
      spacer(),

      h2('2. Screen Purpose'),
      instruction('Describe what this screen does, who uses it, and what user goal it supports. 2-4 sentences.'),
      placeholder('[PLACEHOLDER: Screen purpose and user goal]'),
      spacer(),

      h2('3. User Flow'),
      instruction('Define the user journey that includes this screen. Where does the user come from? Where do they go next?'),
      h3('3.1 Entry Points'),
      createTable(['Entry Point', 'Trigger', 'Context/Data Passed'], [
        ['[PLACEHOLDER: e.g., Dashboard]', '[PLACEHOLDER: Click "Create New"]', '[PLACEHOLDER: e.g., user role, draft ID]'],
        ['[PLACEHOLDER: e.g., Email link]', '[PLACEHOLDER: Deep link]', '[PLACEHOLDER: e.g., token, item ID]']
      ], [2500, 3430, 3430]),
      spacer(),
      h3('3.2 Exit Points'),
      createTable(['Action', 'Destination', 'Data Passed', 'Success/Error'], [
        ['[PLACEHOLDER: e.g., Submit form]', '[PLACEHOLDER: Confirmation page]', '[PLACEHOLDER]', '[Success]'],
        ['[PLACEHOLDER: e.g., Cancel]', '[PLACEHOLDER: Previous page]', '[None]', '[N/A]'],
        ['[PLACEHOLDER: e.g., Validation fails]', '[PLACEHOLDER: Same page with errors]', '[Error details]', '[Error]']
      ], [2200, 2400, 2400, 2360]),
      spacer(),

      h2('4. Components'),
      instruction('List every UI component on this screen. Include component type, data source, and interaction behavior.'),
      createTable(['Component', 'Type', 'Data Source', 'Interactions', 'Validation'], [
        ['[PLACEHOLDER: e.g., User Name Field]', '[Input/Select/Button/Card/Table/Modal]', '[PLACEHOLDER: API / Local state / Props]', '[PLACEHOLDER: onChange, onBlur]', '[PLACEHOLDER: Required, max 100 chars]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [1800, 1600, 1800, 2000, 2160]),
      spacer(),

      h2('5. State Management'),
      instruction('Define the state this screen manages: local component state, form state, and global/shared state.'),
      h3('5.1 Local State'),
      createTable(['State Variable', 'Type', 'Initial Value', 'Updated By'], [
        ['[PLACEHOLDER: e.g., isLoading]', '[boolean]', '[false]', '[API call start/complete]'],
        ['[PLACEHOLDER: e.g., formData]', '[object]', '[{}]', '[User input]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2200, 1600, 2000, 3560]),
      spacer(),
      h3('5.2 API Dependencies'),
      createTable(['API Endpoint', 'Method', 'When Called', 'Response Handling'], [
        ['[PLACEHOLDER: e.g., /api/v1/users]', '[GET/POST/PUT]', '[On mount / On submit]', '[PLACEHOLDER: Update state, show toast]'],
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2600, 1200, 2000, 3560]),
      spacer(),

      h2('6. Accessibility'),
      instruction('Define accessibility requirements per WCAG 2.1 AA. This section is mandatory for all UI specs.'),
      createTable(['Requirement', 'Implementation', 'Test Method'], [
        ['Keyboard navigation', '[PLACEHOLDER: Tab order, focus management]', '[PLACEHOLDER: Manual keyboard test]'],
        ['Screen reader', '[PLACEHOLDER: ARIA labels, roles, live regions]', '[PLACEHOLDER: NVDA/VoiceOver test]'],
        ['Color contrast', '[PLACEHOLDER: Minimum 4.5:1 for text, 3:1 for large text]', '[PLACEHOLDER: axe-core audit]'],
        ['Focus indicators', '[PLACEHOLDER: Visible focus ring on all interactive elements]', '[PLACEHOLDER: Manual test]'],
        ['Error announcements', '[PLACEHOLDER: aria-live for form errors]', '[PLACEHOLDER: Screen reader test]']
      ], [2500, 3860, 3000]),
      spacer(),

      h2('7. Responsive Behavior'),
      instruction('Define how this screen adapts across breakpoints.'),
      createTable(['Breakpoint', 'Layout Changes', 'Hidden/Shown Elements', 'Notes'], [
        ['Mobile (<640px)', '[PLACEHOLDER: Stack layout, full-width cards]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['Tablet (640-1024px)', '[PLACEHOLDER: 2-column grid]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['Desktop (>1024px)', '[PLACEHOLDER: 3-column grid, sidebar visible]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2000, 3000, 2400, 1960]),
      spacer(),

      h2('8. Error and Loading States'),
      instruction('Define what the user sees during loading, empty states, and error conditions.'),
      createTable(['State', 'Visual Treatment', 'User Action Available'], [
        ['Loading', '[PLACEHOLDER: Skeleton/spinner]', '[PLACEHOLDER: None / Cancel]'],
        ['Empty', '[PLACEHOLDER: Empty state illustration + CTA]', '[PLACEHOLDER: Create first item]'],
        ['Error (network)', '[PLACEHOLDER: Error banner with retry]', '[PLACEHOLDER: Retry button]'],
        ['Error (validation)', '[PLACEHOLDER: Inline field errors]', '[PLACEHOLDER: Fix and resubmit]'],
        ['Partial load failure', '[PLACEHOLDER: Show available data + error for failed section]', '[PLACEHOLDER: Retry section]']
      ], [2500, 3860, 3000]),
      spacer(),

      h2('9. Related Documents'),
      createTable(['Document', 'Relationship', 'Link'], [
        ['B01-ui-ux-standards', 'Must comply with', 'UI/UX Standards in Portal'],
        ['B15-spec-anatomy', 'Reference', 'Spec Anatomy Guide in Portal'],
        ['[PLACEHOLDER: Feature spec]', 'Parent spec', '[PLACEHOLDER]'],
        ['[PLACEHOLDER: Design file]', 'Design reference', '[PLACEHOLDER: Figma link]']
      ], [3120, 3120, 3120]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/templates/B03-tpl-ui-spec.docx', buffer);
  console.log('Generated: content/templates/B03-tpl-ui-spec.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
