const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B'; const WHITE = 'FFFFFF';
const PAGE_WIDTH = 9360; const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH], rows: [new TableRow({ children: [new TableCell({
    shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
    margins: { top: 100, bottom: 100, left: 200, right: 200 }, children
  })] })] });
}

function createTable(headers, rows) {
  const colWidth = Math.floor(PAGE_WIDTH / headers.length);
  const headerRow = new TableRow({ children: headers.map(h => new TableCell({
    shading: { fill: SLATE_100, type: ShadingType.CLEAR, color: SLATE_100 },
    borders: { top: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 4, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: h, bold: true, font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) });
  const dataRows = rows.map((row, idx) => new TableRow({ children: row.map(cell => new TableCell({
    shading: { fill: idx % 2 === 0 ? WHITE : SLATE_50, type: ShadingType.CLEAR, color: idx % 2 === 0 ? WHITE : SLATE_50 },
    borders: { top: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, bottom: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, left: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 }, right: { style: BorderStyle.SINGLE, size: 2, color: SLATE_200 } },
    margins: CELL_MARGINS, width: { size: colWidth, type: WidthType.DXA },
    children: [new Paragraph({ children: [new TextRun({ text: cell, font: 'Calibri', size: 20, color: SLATE_800 })] })]
  })) }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: headers.map(() => colWidth), rows: [headerRow, ...dataRows] });
}

function createCoverBlock(docId, title, subtitle) {
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH], rows: [new TableRow({ children: [new TableCell({
    shading: { fill: TEAL_DARK, type: ShadingType.CLEAR, color: TEAL_DARK },
    borders: { top: { style: BorderStyle.NONE }, bottom: { style: BorderStyle.SINGLE, size: 6, color: TEAL }, left: { style: BorderStyle.NONE }, right: { style: BorderStyle.NONE } },
    margins: { top: 400, bottom: 400, left: 300, right: 300 },
    children: [
      new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
      new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
      new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
    ]
  })] })] });
}

function h2(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } }); }
function h3(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } }); }
function body(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED }); }
function bodyBold(label, text) { return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Career Paths in the AI-Augmented Era',
  description: 'How AI changes engineering roles, new skills to develop, and career progression in an SDD-driven organization.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B12-CAREER', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 12', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B12-CAREER | Module 12: Change Management', 'Career Paths in the AI-Augmented Era', 'How AI changes each engineering role, new skills to develop, and career progression roadmaps'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Overview'),
      body('AI-assisted development fundamentally shifts what it means to be an effective engineer. Tasks that once defined junior roles (writing boilerplate, basic CRUD endpoints, simple test cases) are increasingly handled by AI. This creates both anxiety and opportunity. This document maps how each role evolves, identifies new high-value skills, and provides career progression roadmaps for individual contributors and managers.'),
      createCallout('AI does not eliminate engineering roles. It shifts the value center from code production to design thinking, specification quality, AI orchestration, and system-level reasoning.', 'Core Thesis'),

      h2('2. How AI Changes Each Role'),
      h3('2.1 Developer'),
      createTable(
        ['Aspect', 'Before AI/SDD', 'After AI/SDD'],
        [
          ['Primary value', 'Writing code from requirements', 'Writing specs that guide AI code generation, reviewing AI output'],
          ['Key skill', 'Language/framework proficiency', 'Design thinking, spec writing, AI prompt engineering'],
          ['Time allocation', '70% coding, 20% review, 10% design', '30% coding, 30% spec writing, 25% review, 15% design'],
          ['Growth path', 'Junior to Senior via code complexity', 'Junior to Senior via design quality and AI effectiveness'],
          ['Differentiator', 'Speed and volume of code output', 'Quality of specifications and architectural decisions']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('2.2 QA Engineer'),
      createTable(
        ['Aspect', 'Before AI/SDD', 'After AI/SDD'],
        [
          ['Primary value', 'Finding defects through manual and automated testing', 'Validating specs before code, designing test strategies from specs'],
          ['Key skill', 'Test case design, automation scripting', 'Spec review, test architecture, AI-generated test validation'],
          ['Time allocation', '50% test execution, 30% test writing, 20% bug reporting', '30% spec review, 30% test architecture, 25% automation, 15% analysis'],
          ['Growth path', 'Manual tester to automation engineer', 'Test engineer to quality architect'],
          ['Differentiator', 'Test coverage breadth', 'Ability to catch defects at spec stage before any code exists']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('2.3 Business Analyst'),
      createTable(
        ['Aspect', 'Before AI/SDD', 'After AI/SDD'],
        [
          ['Primary value', 'Translating business needs to requirements documents', 'Collaborating on specs that bridge business intent and technical design'],
          ['Key skill', 'Requirements elicitation, documentation', 'Spec co-authoring, acceptance criteria definition, AI-assisted analysis'],
          ['Time allocation', '40% stakeholder meetings, 40% documentation, 20% UAT', '30% stakeholder work, 30% spec collaboration, 20% analysis, 20% validation'],
          ['Growth path', 'Junior BA to Senior BA to Product Owner', 'BA to Spec Strategist to Product Owner'],
          ['Differentiator', 'Requirements completeness', 'Spec quality that reduces downstream ambiguity to near-zero']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('2.4 Architect'),
      createTable(
        ['Aspect', 'Before AI/SDD', 'After AI/SDD'],
        [
          ['Primary value', 'System design, technology selection', 'Constitution authoring, pattern curation, AI governance'],
          ['Key skill', 'System thinking, technology breadth', 'AI risk assessment, spec pattern design, governance framework'],
          ['Time allocation', '30% design, 30% review, 20% research, 20% mentoring', '25% constitution/standards, 25% AI governance, 25% review, 25% mentoring'],
          ['Growth path', 'Senior Dev to Architect', 'Senior Dev to AI-Systems Architect'],
          ['Differentiator', 'Technical depth', 'Ability to design systems that humans and AI can co-build safely']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('2.5 Engineering Manager'),
      createTable(
        ['Aspect', 'Before AI/SDD', 'After AI/SDD'],
        [
          ['Primary value', 'Team coordination, delivery management', 'Adoption leadership, AI effectiveness measurement, team capability building'],
          ['Key skill', 'People management, project tracking', 'Change management, AI ROI measurement, coaching program design'],
          ['Time allocation', '40% coordination, 30% 1:1s, 20% planning, 10% strategy', '25% coaching, 25% metrics, 25% 1:1s, 15% planning, 10% strategy'],
          ['Growth path', 'Tech Lead to EM to Director', 'Tech Lead to EM (AI Transformation) to Director'],
          ['Differentiator', 'Delivery consistency', 'Ability to lead teams through AI-driven workflow transformation']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. New Skills to Develop'),
      createTable(
        ['Skill', 'Description', 'Relevant Roles', 'Learning Path'],
        [
          ['Spec Writing', 'Structured specification authoring that guides AI code generation', 'Developer, BA, Architect', 'SDD training module + 10 practice specs'],
          ['AI Prompt Engineering', 'Crafting effective prompts for code generation and review', 'Developer, QA', 'Workshop + prompt library study'],
          ['AI Output Review', 'Critically evaluating AI-generated code and specs', 'Developer, QA, Architect', '4-Lens framework training'],
          ['Design Thinking', 'Systematic approach to problem decomposition before coding', 'Developer, BA', 'Design thinking workshop + spec practice'],
          ['AI Risk Assessment', 'Identifying and mitigating AI-specific risks', 'Architect, EM', 'Risk register review + case studies'],
          ['Metrics Literacy', 'Understanding and using SDD adoption and quality metrics', 'EM, Scrum Master', 'KPI definitions guide + dashboard training'],
          ['Change Leadership', 'Leading teams through workflow transformation', 'EM, Scrum Master', 'Change management training + coaching']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Career Progression'),
      h3('4.1 Individual Contributor Track'),
      createTable(
        ['Level', 'Title', 'SDD Competency', 'Key Responsibilities'],
        [
          ['IC1', 'Junior Engineer', 'Follows spec templates, writes basic specs with coach support', 'Complete specs for assigned stories, learn AI tools'],
          ['IC2', 'Engineer', 'Writes specs independently, effective AI tool user', 'Own spec quality for feature work, contribute to patterns'],
          ['IC3', 'Senior Engineer', 'Mentors others on spec writing, creates reusable patterns', 'Spec review, pattern creation, coach junior engineers'],
          ['IC4', 'Staff Engineer', 'Defines spec standards, evaluates AI tooling, drives quality', 'Constitution authoring, tool evaluation, cross-team quality'],
          ['IC5', 'Principal Engineer', 'Shapes organizational SDD strategy, external thought leader', 'Strategy, innovation, external representation']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Management Track'),
      createTable(
        ['Level', 'Title', 'SDD Competency', 'Key Responsibilities'],
        [
          ['M1', 'Tech Lead', 'Champions SDD within team, leads by example', 'Team adoption, quality standards, coaching'],
          ['M2', 'Engineering Manager', 'Drives adoption metrics, builds coaching capability', 'Team performance, adoption measurement, capability building'],
          ['M3', 'Senior EM', 'Scales adoption across multiple teams', 'Multi-team adoption, CoP leadership, cross-team standards'],
          ['M4', 'Director', 'Sets organizational SDD strategy', 'Strategy, investment, executive sponsorship'],
          ['M5', 'VP Engineering', 'Champions AI-augmented engineering culture', 'Culture, industry leadership, board-level communication']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Upskilling Roadmaps'),
      h3('5.1 Developer Upskilling (12-week plan)'),
      createTable(
        ['Weeks', 'Focus', 'Activities', 'Milestone'],
        [
          ['1-2', 'SDD Foundations', 'Complete SDD training, write first 3 specs with coach', 'Can follow spec template independently'],
          ['3-4', 'AI Tool Proficiency', 'Daily AI-assisted coding, prompt engineering workshop', 'AI suggestion acceptance rate > 50%'],
          ['5-6', 'Spec Quality', 'Peer review specs, study pattern library', 'Spec quality score > 75%'],
          ['7-8', 'Advanced Specs', 'Complex feature specs, refactor specs, API specs', 'Can handle any spec type independently'],
          ['9-10', 'Mentoring', 'Pair with a junior on spec writing, contribute pattern', 'First pattern contribution accepted'],
          ['11-12', 'Leadership', 'Present at CoP, propose process improvement', 'Recognized as spec-writing mentor']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Role Evolution'),
      body('Over the next 2-3 years, expect these role evolution patterns:'),
      createTable(
        ['Current Role', 'Evolving Toward', 'Key Shift'],
        [
          ['Developer', 'AI-Augmented Developer', 'From code writer to design thinker who orchestrates AI'],
          ['QA Engineer', 'Quality Architect', 'From test executor to spec reviewer and quality strategist'],
          ['Business Analyst', 'Spec Strategist', 'From requirements documenter to spec co-author'],
          ['Scrum Master', 'Delivery Coach', 'From ceremony facilitator to SDD workflow optimizer'],
          ['Architect', 'AI-Systems Architect', 'From system designer to AI governance and pattern curator'],
          ['Engineering Manager', 'Transformation Leader', 'From delivery manager to adoption and capability builder']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('The engineers who thrive in the AI era are those who invest in skills that AI cannot replicate: design judgment, stakeholder empathy, system-level reasoning, and the ability to evaluate whether AI output is correct. These are the skills to prioritize in every development plan.', 'Career Advice'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/change-mgmt/B12-change-career-paths.docx', buffer);
  console.log('Generated: content/change-mgmt/B12-change-career-paths.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
