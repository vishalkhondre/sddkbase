const docx = require('docx');
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell, WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType, Header, Footer, TabStopPosition, TabStopType, PageNumber } = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B'; const WHITE = 'FFFFFF';
const PAGE_WIDTH = 9360; const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({ shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
      margins: { top: 100, bottom: 100, left: 200, right: 200 }, children })] })] });
}
function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const headerRow = new TableRow({ children: headers.map(h => new TableCell({ shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 }, borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } }, margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })] })) });
  const dataRows = rows.map((row, idx) => new TableRow({ children: row.map(cell => new TableCell({ shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 }, borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } }, margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })] })] })) }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: headers.map(() => colWidth), rows: [headerRow, ...dataRows] });
}
function createCoverBlock(docId, title, subtitle) {
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({ shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
      borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
      margins: { top: 400, bottom: 400, left: 300, right: 300 },
      children: [
        new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
        new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
      ] })] })] });
}
function h2(t) { return new Paragraph({ children: [new TextRun({ text: t, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(t) { return new Paragraph({ children: [new TextRun({ text: t, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(t) { return new Paragraph({ children: [new TextRun({ text: t, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function bodyBold(l, t) { return new Paragraph({ children: [new TextRun({ text: l, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text: t, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'Cursor IDE Setup Guide',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B09-TOOL-CURSOR', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 3 | Module 09', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B09-TOOL-CURSOR | Module 09: Tooling & Infrastructure', 'Cursor IDE Setup Guide', 'Step-by-step setup and configuration of Cursor for AI-assisted Specification-Driven Development'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('Cursor is the primary AI-assisted IDE for SDD teams. It integrates large language model capabilities directly into the code editor, enabling developers to generate code from specifications, review AI output inline, and interact with AI using project context. This guide covers installation, configuration, SDD-specific setup, and best practices.'),

      h2('2. Prerequisites'),
      createTable(['Requirement', 'Minimum', 'Recommended'], [
        ['Operating System', 'Windows 10, macOS 12, Ubuntu 20.04', 'Latest stable version'],
        ['RAM', '8 GB', '16 GB (AI features use significant memory)'],
        ['Disk Space', '2 GB for install', '5 GB (includes model cache)'],
        ['Internet', 'Required for AI features', 'Stable broadband connection'],
        ['Git', 'Git 2.30+', 'Git 2.40+ with SSH keys configured'],
        ['Node.js', 'Node 18 LTS', 'Node 20 LTS (for SpecKit CLI)'],
        ['Account', 'Cursor account (free or Pro)', 'Pro account for advanced models']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Installation'),
      h3('3.1 Download and Install'),
      createTable(['Step', 'Action', 'Notes'], [
        ['1', 'Download Cursor from cursor.com', 'Choose your OS version'],
        ['2', 'Run the installer', 'Accept default settings; Cursor installs alongside VS Code'],
        ['3', 'Launch Cursor and sign in', 'Use your team Cursor account or create one'],
        ['4', 'Import VS Code settings (optional)', 'Cursor offers to import extensions and settings from VS Code'],
        ['5', 'Verify AI features work', 'Open any file, press Ctrl+K, type a prompt, confirm response appears']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Essential Extensions'),
      createTable(['Extension', 'Purpose', 'Required?'], [
        ['ESLint', 'Code linting against org standards', 'Yes'],
        ['Prettier', 'Consistent code formatting', 'Yes'],
        ['GitLens', 'Enhanced Git visualization', 'Recommended'],
        ['Error Lens', 'Inline error highlighting', 'Recommended'],
        ['YAML', 'Syntax support for config files', 'Yes'],
        ['Markdown All in One', 'Spec.md editing support', 'Yes'],
        ['Test Explorer', 'Test runner integration', 'Recommended']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. SDD-Specific Configuration'),
      h3('4.1 Cursor Rules File'),
      body('Create a .cursorrules file in your project root. This file provides persistent context to the AI about your project constitution and coding standards:'),
      createCallout('The .cursorrules file is the most important configuration for SDD. It tells the AI about your constitution, patterns, and standards. Without it, AI generates generic code that ignores your project rules.', 'Critical Setup'),
      new Paragraph({ spacing: { after: 200 } }),

      createTable(['Section', 'Content', 'Example'], [
        ['Project overview', 'What this project does', '"E-commerce platform built with Next.js 14 and PostgreSQL"'],
        ['Tech stack', 'From L3 constitution', '"React 18, TypeScript 5, Prisma ORM, tRPC"'],
        ['Architecture patterns', 'From L3 constitution', '"Feature-based folders, repository pattern, CQRS"'],
        ['Naming conventions', 'From L3 constitution', '"PascalCase components, camelCase functions, kebab-case files"'],
        ['File structure', 'From L3 constitution', '"src/features/{name}/ with index.ts, types.ts, hooks/"'],
        ['Forbidden patterns', 'From L3 constitution', '"No direct DB access from components; no global mutable state"'],
        ['Testing requirements', 'From L3 constitution', '"Vitest for unit tests; co-locate with source; 80% coverage"']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Context Loading for Spec Work'),
      body('When generating code from a spec, load these files into Cursor context:'),
      createTable(['File', 'Purpose', 'How to Load'], [
        ['spec.md', 'The specification being implemented', 'Open in editor; reference with @file'],
        ['.cursorrules', 'Project constitution context', 'Loaded automatically'],
        ['L1/L2 constitutions', 'Org and platform rules', 'Reference with @file when relevant'],
        ['Related existing code', 'Pattern examples', 'Open files that follow the same pattern'],
        ['Test examples', 'Testing pattern reference', 'Open a well-written test file as example']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. SDD Workflow in Cursor'),
      createTable(['Step', 'Cursor Feature', 'What You Do'], [
        ['1. Open spec', 'Editor', 'Open spec.md and review acceptance criteria'],
        ['2. Plan implementation', 'Composer (Ctrl+I)', 'Ask AI to create implementation plan from spec'],
        ['3. Generate code', 'Composer or Inline (Ctrl+K)', 'Generate code file by file; review each before accepting'],
        ['4. Generate tests', 'Composer', 'Ask AI to generate tests from spec acceptance criteria'],
        ['5. Review AI output', 'Diff view', 'Review every change; check for hallucinations and pattern drift'],
        ['6. Run tests', 'Terminal', 'Run test suite; fix failures'],
        ['7. Commit', 'Source Control', 'Commit with spec reference in message']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Best Practices'),
      createTable(['Practice', 'Why', 'How'], [
        ['Always load .cursorrules', 'Ensures AI follows your constitution', 'Keep file in project root; verify it loads on startup'],
        ['Generate file by file', 'Easier to review; catch issues early', 'Never ask AI to generate entire features at once'],
        ['Review before accepting', 'AI hallucinations are common', 'Use diff view; check every import and method call'],
        ['Reference the spec', 'Keeps AI focused on requirements', 'Include @spec.md in every generation prompt'],
        ['Use inline chat for fixes', 'More precise than full regeneration', 'Select code, Ctrl+K, describe the fix'],
        ['Save AI conversations', 'Audit trail for 4-Lens review', 'Export chat history for complex generations']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Troubleshooting'),
      createTable(['Issue', 'Cause', 'Fix'], [
        ['AI responses are slow', 'Model overloaded or poor connection', 'Try a different model; check internet; reduce context size'],
        ['AI ignores .cursorrules', 'File not in project root or syntax error', 'Verify file location and formatting; restart Cursor'],
        ['Generated code uses wrong patterns', 'Missing or outdated .cursorrules', 'Update .cursorrules from latest L3 constitution'],
        ['AI hallucinates dependencies', 'AI suggests packages not in project', 'Always verify package.json; never auto-accept imports'],
        ['Context window exceeded', 'Too many files loaded', 'Load only relevant files; use @file selectively']
      ]),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Related Documents'),
      createTable(['Document', 'Slug', 'Relevance'], [
        ['SpecKit Setup Guide', 'B09-tooling-speckit-setup', 'CLI tool that works alongside Cursor'],
        ['Developer Training', 'B07-training-developer', 'How to use Cursor in the SDD workflow'],
        ['SpecKit Workflow', 'B15-speckit-workflow', 'End-to-end spec-to-code pipeline']
      ]),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Cursor is a force multiplier, not a replacement for engineering judgment. Always review AI output critically. The .cursorrules file is your constitution in AI context form; keep it updated and accurate.', 'Tool Philosophy'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/tooling/B09-tooling-cursor-setup.docx', buffer);
  console.log('Generated: content/tooling/B09-tooling-cursor-setup.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
