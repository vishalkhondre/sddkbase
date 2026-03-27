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
  title: 'UX Research How-To Guide',
  description: 'Step-by-step guide for conducting UX research before specification work begins.',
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
            new TextRun({ text: 'B-UX-01', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B-UX-01 | Module UX: UX & Pre-SDD Design Process',
        'UX Research How-To Guide',
        'Conduct effective user research before any specification work begins'
      ),
      new Paragraph({ spacing: { after: 200 } }),

      // 1. What You'll Produce
      h2('1. What You Will Produce'),
      body('By completing this guide, you will produce a research brief containing: validated user personas grounded in real data, journey maps that capture end-to-end user workflows, a clear problem statement that frames the design challenge, and a prioritized list of user needs that feeds directly into specification work.'),
      createCallout('Output artifact: A research brief document stored in your project\'s DesignBriefs/research/ folder. This brief becomes the foundation for information architecture, wireframing, and all downstream spec work.', 'Deliverable'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. When To Do This
      h2('2. When To Do This'),
      body('UX research is the first activity in the pre-SDD design process. It happens before any specification work, before wireframing, and before UI design. Trigger this process when:'),
      createTable(
        ['Trigger', 'Context', 'Expected Duration'],
        [
          ['New product or feature', 'No existing user data for this problem space', '2-3 weeks'],
          ['Major redesign', 'Existing product but significant UX overhaul planned', '1-2 weeks'],
          ['User complaints spike', 'Support tickets or NPS scores indicate UX problems', '1 week'],
          ['Competitive pressure', 'Market shift requires understanding new user expectations', '1-2 weeks'],
          ['New user segment', 'Expanding to serve a different audience or persona', '2 weeks']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Who Does This
      h2('3. Who Does This'),
      createTable(
        ['Role', 'Responsibility'],
        [
          ['UX Designer', 'Leads research planning, conducts interviews, synthesizes findings, creates personas and journey maps'],
          ['Product Owner', 'Defines business goals, identifies stakeholders for interviews, validates problem statement against product strategy'],
          ['Business Analyst', 'Provides domain context, helps identify user segments, reviews research findings for completeness']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Steps
      h2('4. Steps'),

      h3('Step 1: Define Research Objectives'),
      body('Start by articulating what you need to learn. Write 3-5 research questions that, once answered, will give the team enough confidence to move into design. Frame questions around user behaviors, motivations, and pain points rather than solution preferences.'),
      createCallout('AI-Assist Tip: Prompt your AI tool with the product brief and ask it to generate candidate research questions. Review critically: AI tends to produce generic questions. Sharpen each question to be specific to your domain and user context.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 2: Plan Stakeholder Interviews'),
      body('Identify 5-8 internal stakeholders who interact with users or have domain expertise. Schedule 30-minute interviews. Prepare a semi-structured interview guide with open-ended questions. Focus on understanding the current state, known pain points, and business constraints.'),
      createCallout('AI-Assist Tip: Use AI to draft an interview guide from your research objectives. The AI can generate probing follow-up questions for each topic area. Always add domain-specific questions that require insider knowledge.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 3: Conduct User Research'),
      body('Recruit 5-8 representative users per persona segment. Conduct moderated interviews (45-60 minutes each) or contextual inquiries where users perform real tasks. Record sessions with consent. Focus on observing behaviors, not just listening to stated preferences.'),
      createCallout('AI-Assist Tip: AI can help create screener surveys to recruit the right participants. It can also transcribe recorded sessions and generate initial thematic codes from transcripts. Always validate AI-generated themes against your own observations.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 4: Perform Competitive Analysis'),
      body('Analyze 3-5 direct competitors and 2-3 adjacent products. Document their UX patterns, information architecture, and interaction models. Focus on what works well and what creates friction. Create a comparison matrix mapping features to user needs.'),
      createCallout('AI-Assist Tip: AI can quickly summarize publicly available competitor reviews, feature lists, and UX teardowns. Use it to draft the comparison matrix structure. Verify all claims by actually using the competitor products yourself.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 5: Synthesize Findings'),
      body('Consolidate all research data into actionable outputs. Create an affinity diagram grouping observations into themes. Build user personas based on real behavioral patterns observed during research. Map journey maps that reflect actual user workflows, including pain points and moments of delight.'),
      createCallout('AI-Assist Tip: Feed interview transcripts and notes into AI to identify recurring themes and patterns. AI excels at finding connections across large volumes of qualitative data. Cross-check every AI-identified pattern against at least two primary sources before including it in your synthesis.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('Step 6: Write the Problem Statement'),
      body('Distill your research into a clear, testable problem statement using this format: "[User segment] needs a way to [user need] because [insight from research]. Currently, they [current behavior/workaround], which results in [negative outcome]." This statement anchors all subsequent design decisions.'),
      createCallout('AI-Assist Tip: Generate multiple problem statement variations with AI, then select and refine the one that most accurately captures your research findings. AI can help ensure the statement is specific and actionable rather than vague.', 'AI-Assist'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. AI Pitfalls
      h2('5. AI Pitfalls'),
      createWarningCallout('These are the most common mistakes teams make when using AI during UX research. Be aware of each one and apply the mitigation strategy.', 'Warning'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Pitfall', 'Why It Happens', 'Mitigation'],
        [
          ['Synthetic personas lacking real data', 'AI generates plausible-sounding personas from stereotypes and training data rather than actual user research', 'Always ground personas in observed behaviors from real interviews. Use AI to format and structure, not to invent.'],
          ['AI-generated journey maps missing edge cases', 'AI models the happy path well but lacks context for error states, accessibility needs, and unusual workflows', 'Supplement AI-generated maps with edge cases from support tickets, error logs, and interviews with power users.'],
          ['Over-reliance on competitor analysis', 'AI can quickly analyze competitors, making it tempting to skip primary research with actual users', 'Treat competitor analysis as secondary input. Primary user research must always be the foundation of your findings.'],
          ['Bias amplification', 'AI reflects biases in its training data, potentially reinforcing demographic stereotypes in personas and journeys', 'Review all AI outputs for demographic assumptions. Ensure persona attributes come from observed data, not generated profiles.'],
          ['Missing accessibility needs', 'AI rarely surfaces accessibility requirements unless explicitly prompted, leading to exclusion of users with disabilities', 'Explicitly include accessibility-focused research questions. Recruit participants with diverse abilities. Prompt AI specifically about accessibility gaps.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Handoff Checklist
      h2('6. Handoff Checklist'),
      body('Before moving to the next phase (Information Architecture and Wireframing), confirm all of the following:'),
      createTable(
        ['Check', 'Criteria', 'Evidence'],
        [
          ['Research objectives met', 'All 3-5 research questions have data-backed answers', 'Documented in research brief'],
          ['Personas validated', 'Each persona is grounded in at least 3 real user interviews', 'Interview citations in persona cards'],
          ['Journey maps complete', 'Maps cover end-to-end workflows including edge cases and error states', 'Journey map artifacts in DesignBriefs/research/'],
          ['Problem statement approved', 'Product Owner has reviewed and approved the problem statement', 'Sign-off recorded in research brief'],
          ['Competitive analysis documented', 'Comparison matrix covers 3-5 competitors with UX pattern analysis', 'Matrix in DesignBriefs/research/'],
          ['Stakeholder alignment', 'Key stakeholders have reviewed findings and agree on priorities', 'Meeting notes or async sign-off'],
          ['Research brief filed', 'Complete brief is stored in DesignBriefs/research/ with all supporting artifacts', 'File exists in correct location']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Related Documents
      h2('7. Related Documents'),
      createTable(
        ['Document', 'Slug', 'Relationship'],
        [
          ['IA & Wireframing Guide', 'B-UX-02-ia-wireframing-guide', 'Next step after research is complete'],
          ['UI/UX Standards', 'B01-ui-ux-standards', 'Standards that apply to all UX work'],
          ['Design Briefs Guide', 'B-UX-04-design-briefs-guide', 'Where to store research artifacts']
        ]
      ),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/ux/B-UX-01-ux-research-guide.docx', buffer);
  console.log('Generated: content/ux/B-UX-01-ux-research-guide.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
