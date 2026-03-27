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
          new Paragraph({ children: [new TextRun({ text: docId, font: 'Calibri', size: 20, color: TEAL_MID, bold: true })], spacing: { after: 80 } }),
          new Paragraph({ children: [new TextRun({ text: title, font: 'Trebuchet MS', size: 36, color: WHITE, bold: true })], spacing: { after: 80 } }),
          new Paragraph({ children: [new TextRun({ text: subtitle, font: 'Calibri', size: 22, color: TEAL_MID })] })
        ]
      })
    ]})]
  });
}

function h2(text) {
  return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 26, bold: true, color: TEAL })], heading: HeadingLevel.HEADING_2, spacing: { before: 360, after: 200 } });
}
function h3(text) {
  return new Paragraph({ children: [new TextRun({ text, font: 'Trebuchet MS', size: 22, bold: true, color: SLATE_800 })], heading: HeadingLevel.HEADING_3, spacing: { before: 240, after: 120 } });
}
function body(text) {
  return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 }, alignment: AlignmentType.JUSTIFIED });
}
function bodyBold(label, text) {
  return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } });
}

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Adoption Pilot Playbook',
  description: 'Strategic playbook for running SDD adoption pilots, from team selection through enterprise rollout.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: {
      page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } }
    },
    headers: {
      default: new Header({ children: [new Paragraph({
        children: [
          new TextRun({ text: 'B10-PILOT', font: 'Calibri', size: 16, color: SLATE_600 }),
          new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })
        ],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
      })] })
    },
    footers: {
      default: new Footer({ children: [new Paragraph({
        children: [
          new TextRun({ text: 'v1.0 | Phase 4 | Module 10', font: 'Calibri', size: 16, color: SLATE_600 }),
          new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
          new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
        ],
        tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
      })] })
    },
    children: [
      createCoverBlock(
        'B10-PILOT | Module 10: Scaling & Adoption',
        'Adoption Pilot Playbook',
        'From pilot selection to enterprise rollout: a step-by-step playbook for scaling SDD adoption'
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Purpose'),
      body('This playbook guides engineering managers and product owners through the process of running a successful SDD adoption pilot. It covers team selection criteria, execution planning, success measurement, and the path from a single-team pilot to enterprise-wide rollout. A well-run pilot builds the evidence base and organizational confidence needed for broader adoption.'),

      h2('2. Pilot Selection Criteria'),
      body('Selecting the right pilot team is the single most important decision in the adoption process. The ideal pilot team has the right mix of capability, motivation, and project characteristics.'),
      h3('2.1 Team Selection Matrix'),
      createTable(
        ['Criterion', 'Ideal', 'Acceptable', 'Avoid'],
        [
          ['Team size', '5-8 members', '3-12 members', 'Fewer than 3 or more than 15'],
          ['Technical maturity', 'Strong CI/CD, code review culture', 'Basic automation in place', 'No automation, ad-hoc processes'],
          ['Project type', 'New feature development', 'Enhancement or refactor', 'Emergency fix or legacy migration'],
          ['Sprint cadence', 'Established 2-week sprints', 'Regular cadence of any length', 'No sprint structure'],
          ['Manager support', 'Active champion', 'Supportive and available', 'Skeptical or unavailable'],
          ['Team willingness', 'Volunteered for pilot', 'Open to trying', 'Resistant or mandated']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('2.2 Project Characteristics'),
      body('The pilot project should be representative enough to generate meaningful data but bounded enough to manage risk. Target a project with 4-8 weeks of remaining work, at least 5 user stories, and a mix of frontend and backend changes. Avoid projects with immovable deadlines in the first 2 weeks of the pilot.'),

      h2('3. Execution Plan'),
      h3('3.1 Pilot Timeline'),
      createTable(
        ['Week', 'Phase', 'Activities', 'Outputs'],
        [
          ['Week 0', 'Preparation', 'Tool setup, team training, baseline metrics collection', 'Environment ready, training complete, baseline documented'],
          ['Week 1', 'Guided adoption', 'First specs written with coach support, daily check-ins', 'First 2-3 specs completed, initial feedback collected'],
          ['Week 2-3', 'Independent practice', 'Team writes specs independently, weekly coaching', 'Spec quality improving, workflow integrated into sprints'],
          ['Week 4-5', 'Steady state', 'Full SDD workflow, metrics collection, refinement', 'Consistent spec quality, measurable productivity data'],
          ['Week 6', 'Assessment', 'Retrospective, metrics analysis, recommendations', 'Pilot report, go/no-go recommendation, rollout plan']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Support Structure'),
      bodyBold('Dedicated Coach: ', 'Assign one SDD-experienced engineer to the pilot team for the first 3 weeks. The coach reviews specs, answers questions, and models the workflow. Reduce to weekly check-ins in weeks 4-6.'),
      bodyBold('Slack Channel: ', 'Create a dedicated #sdd-pilot channel for real-time support, pattern sharing, and celebration of wins.'),
      bodyBold('Office Hours: ', 'Hold twice-weekly 30-minute open sessions where any pilot team member can ask questions or request spec reviews.'),

      h2('4. Success Metrics'),
      body('Measure pilot success across four dimensions to build a comprehensive evidence base for the rollout decision.'),
      createTable(
        ['Dimension', 'Metric', 'Target', 'Data Source'],
        [
          ['Productivity', 'Spec-to-code cycle time', 'Within 20% of pre-SDD baseline', 'Jira/Azure DevOps timestamps'],
          ['Quality', 'Defect escape rate', '30% reduction vs. baseline', 'Bug tracking system'],
          ['Quality', 'PR revision rounds', '25% reduction vs. baseline', 'Git/PR analytics'],
          ['Adoption', 'Spec completion rate', '80% of stories have specs by week 4', 'Spec repository'],
          ['Adoption', 'Team satisfaction (NPS)', 'NPS > 30 by week 6', 'Anonymous survey'],
          ['AI Effectiveness', 'AI suggestion acceptance rate', '> 60% useful', 'Tool telemetry or manual log']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Collect baseline metrics for at least 2 sprints BEFORE the pilot begins. Without a baseline, pilot metrics are anecdotal rather than evidence-based.', 'Critical: Baseline First'),

      h2('5. Rollout Strategy'),
      body('The rollout follows a three-stage expansion model: Pilot, Wave, and Enterprise. Each stage has explicit entry criteria that must be met before proceeding.'),
      h3('5.1 Three-Stage Model'),
      createTable(
        ['Stage', 'Scope', 'Duration', 'Entry Criteria'],
        [
          ['Pilot', '1 team (5-8 people)', '6 weeks', 'Executive sponsor, coach available, tools deployed'],
          ['Wave 1', '3-5 teams', '8 weeks', 'Pilot NPS > 30, defect reduction demonstrated, coach capacity for 3+ teams'],
          ['Wave 2', '10-15 teams', '8 weeks', 'Wave 1 metrics sustained, 2+ coaches trained from Wave 1 teams'],
          ['Enterprise', 'All teams', 'Ongoing', 'Wave 2 success, training materials mature, self-service tooling stable']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('5.2 Scaling Coaching'),
      body('The biggest bottleneck in rollout is coaching capacity. Address this by training Wave 1 team members to become coaches for Wave 2 teams. Each wave should produce at least 2 new coaches, creating exponential capacity growth.'),

      h2('6. Communication Templates'),
      h3('6.1 Pilot Kickoff Email'),
      createCallout('Subject: SDD Pilot Launch - [Team Name] Starting [Date]\n\nHi [Team],\n\nWe are excited to announce that [Team Name] has been selected for our SDD adoption pilot. Over the next 6 weeks, you will be among the first to use specification-driven development in your daily workflow.\n\nWhat to expect:\n- Week 0: Training session on [Date] at [Time]\n- Weeks 1-5: Guided then independent practice with coach support\n- Week 6: Retrospective and metrics review\n\nYour coach [Name] will be your primary point of contact. Join #sdd-pilot for real-time support.\n\nQuestions? Reply to this email or join office hours on [Days] at [Time].', 'Template: Kickoff Email'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('6.2 Weekly Status Update'),
      createCallout('Subject: SDD Pilot Week [N] Update\n\nMetrics this week:\n- Specs completed: [X]\n- Stories with specs: [Y]%\n- Team sentiment: [positive/neutral/needs attention]\n\nWins:\n- [Specific success story]\n\nChallenges:\n- [Issue] - Mitigation: [Action]\n\nNext week focus:\n- [Priority items]', 'Template: Weekly Update'),

      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Lessons Learned'),
      body('Common patterns from successful pilots across organizations:'),
      createTable(
        ['Pattern', 'Lesson', 'Action'],
        [
          ['Start small', 'Teams that begin with simple specs build confidence faster', 'Assign first 2-3 specs to straightforward stories'],
          ['Celebrate wins', 'Public recognition drives motivation and signals leadership support', 'Share weekly wins in team standup and broader engineering channels'],
          ['Fix friction fast', 'Tooling issues in week 1 can poison the entire pilot', 'Dedicate engineering time to resolve tool issues within 24 hours'],
          ['Avoid perfection', 'Teams that aim for perfect specs on day 1 slow down and get frustrated', 'Set explicit expectation: spec quality improves over time'],
          ['Pair on first specs', 'Pairing with the coach on the first 2 specs accelerates learning', 'Schedule 1-hour pairing sessions for each team member in week 1'],
          ['Protect the timeline', 'Deadline pressure causes teams to skip specs and revert to old habits', 'Negotiate sprint scope reduction of 20% for the first 2 pilot sprints']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),
      createCallout('The most common pilot failure mode is not methodology but timeline pressure. Protect the pilot team from scope creep and deadline compression during the first 4 weeks.', 'Key Insight'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/adoption/B10-adoption-pilot-playbook.docx', buffer);
  console.log('Generated: content/adoption/B10-adoption-pilot-playbook.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
