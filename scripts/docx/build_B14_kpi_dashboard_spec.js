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
  title: 'KPI Dashboard Specification',
  description: 'Technical specification for building the SDD adoption metrics dashboard including visualizations, data sources, and alert thresholds.',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B14-DASHBOARD', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 4 | Module 14', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B14-DASHBOARD | Module 14: KPIs & Measurement', 'KPI Dashboard Specification', 'Technical specification for the SDD adoption metrics dashboard: visualizations, data sources, and alerting'),
      new Paragraph({ spacing: { after: 200 } }),

      h2('1. Dashboard Purpose'),
      body('The SDD KPI Dashboard provides a single view of adoption effectiveness, quality outcomes, and developer experience metrics. It serves three audiences with different needs: engineering managers who need team-level insights, executives who need organizational trends, and CoP leads who need practice-level patterns.'),

      h2('2. Audience & Views'),
      createTable(
        ['Audience', 'View', 'Focus', 'Refresh Cadence'],
        [
          ['Engineering Manager', 'Team View', 'Individual team KPIs, sprint-over-sprint trends, action items', 'Real-time (sprint data refreshed daily)'],
          ['Executive', 'Org View', 'Aggregate adoption rate, ROI metrics, risk indicators', 'Weekly (Monday morning refresh)'],
          ['CoP Lead', 'Practice View', 'Cross-team comparisons, pattern adoption, knowledge sharing metrics', 'Biweekly (after CoP sessions)'],
          ['Individual Developer', 'Personal View', 'Personal spec quality scores, AI effectiveness, skill growth', 'Per sprint']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('3. Dashboard Layout'),
      h3('3.1 Executive Summary Row'),
      body('The top row displays four large KPI cards showing the most critical metrics at a glance:'),
      createTable(
        ['Card', 'Metric', 'Visualization', 'Color Coding'],
        [
          ['Card 1', 'Adoption Rate (% teams on SDD)', 'Large number with trend arrow', 'Green > 75%, Yellow 50-75%, Red < 50%'],
          ['Card 2', 'Defect Escape Rate (trailing 30 days)', 'Large number with sparkline', 'Green (below target), Yellow (at target), Red (above target)'],
          ['Card 3', 'Developer NPS', 'Large number with gauge', 'Green > 30, Yellow 0-30, Red < 0'],
          ['Card 4', 'ROI (trailing 12 months)', 'Percentage with trend', 'Green > 100%, Yellow 50-100%, Red < 50%']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Velocity Section'),
      createTable(
        ['Widget', 'Chart Type', 'Data Range', 'Drill-Down'],
        [
          ['Spec-to-Code Cycle Time', 'Line chart (sprint-over-sprint)', 'Last 12 sprints', 'Click to see per-story breakdown'],
          ['Sprint Commitment Accuracy', 'Bar chart with target line', 'Last 12 sprints', 'Click to see committed vs. delivered'],
          ['PR Review Cycle Time', 'Line chart (weekly rolling avg)', 'Last 90 days', 'Click to see per-reviewer breakdown'],
          ['PR Revision Rounds', 'Bar chart (weekly average)', 'Last 90 days', 'Click to see per-PR details']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.3 Quality Section'),
      createTable(
        ['Widget', 'Chart Type', 'Data Range', 'Drill-Down'],
        [
          ['Defect Escape Rate', 'Line chart with release markers', 'Last 6 releases', 'Click to see defect categories'],
          ['Spec Quality Score Distribution', 'Histogram (score buckets)', 'Current month', 'Click to see individual spec scores'],
          ['Rework Rate', 'Stacked bar (rework vs. new work)', 'Last 12 sprints', 'Click to see rework categories'],
          ['Test Coverage from Specs', 'Progress bar per team', 'Current sprint', 'Click to see uncovered criteria']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h3('3.4 Adoption Section'),
      createTable(
        ['Widget', 'Chart Type', 'Data Range', 'Drill-Down'],
        [
          ['Teams on SDD', 'Progress bar (target: 100%)', 'Current', 'Click to see team list with status'],
          ['Spec Coverage Rate', 'Line chart per team', 'Last 12 sprints', 'Click to see uncovered stories'],
          ['AI Suggestion Acceptance', 'Bar chart per team', 'Last 30 days', 'Click to see acceptance by suggestion type'],
          ['CoP Participation', 'Bar chart (attendance over time)', 'Last 6 months', 'Click to see member list']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('4. Data Sources'),
      createTable(
        ['Data Source', 'Provides', 'Integration Method', 'Refresh'],
        [
          ['Jira / Azure DevOps', 'Story data, sprint data, rework tags, cycle times', 'REST API polling', 'Every 4 hours'],
          ['GitHub / GitLab', 'PR data, review cycles, revision counts, merge times', 'Webhook + API', 'Real-time (webhook) + hourly sync'],
          ['Spec Repository', 'Spec files, quality scores, coverage mapping', 'Git webhook + custom indexer', 'On commit'],
          ['Survey Tool', 'NPS scores, friction scores, satisfaction data', 'API export', 'After each survey closes'],
          ['AI Tool Telemetry', 'Suggestion counts, acceptance rates, usage patterns', 'API or log aggregation', 'Daily batch'],
          ['Incident Management', 'Production incidents, severity, resolution time', 'REST API', 'Every 4 hours']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('5. Visualization Standards'),
      body('All dashboard visualizations must follow these standards for consistency and accessibility:'),
      createTable(
        ['Standard', 'Rule'],
        [
          ['Color palette', 'Teal (#0D9488) for positive, Amber (#D97706) for warning, Red (#DC2626) for critical, Slate (#475569) for neutral'],
          ['Trend indicators', 'Green up-arrow for improvement, red down-arrow for degradation (direction depends on metric polarity)'],
          ['Time axis', 'Always left-to-right, most recent on right, labeled with sprint numbers or dates'],
          ['Target lines', 'Dashed horizontal line in teal for target values'],
          ['Accessibility', 'All charts must include alt text, color-blind safe palette, and tabular data view option'],
          ['Responsive', 'Dashboard must render correctly on 1920x1080 and 1366x768 displays']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('6. Alert Thresholds'),
      body('The dashboard generates automated alerts when KPIs cross predefined thresholds:'),
      createTable(
        ['KPI', 'Warning Threshold', 'Critical Threshold', 'Alert Channel', 'Escalation'],
        [
          ['Spec Coverage Rate', 'Drops below 80%', 'Drops below 60%', 'Slack #sdd-alerts', 'Engineering Manager'],
          ['Defect Escape Rate', 'Exceeds baseline', 'Exceeds 2x baseline', 'Slack + Email', 'Engineering Manager + Director'],
          ['Developer NPS', 'Drops below 20', 'Drops below 0', 'Email to CoP Lead', 'CoP Lead + EM'],
          ['PR Review Cycle Time', 'Exceeds 48 hours', 'Exceeds 72 hours', 'Slack #sdd-alerts', 'Tech Lead'],
          ['AI Acceptance Rate', 'Drops below 40%', 'Drops below 20%', 'Slack #sdd-alerts', 'AI Tools team'],
          ['Rework Rate', 'Exceeds 20%', 'Exceeds 30%', 'Slack + Email', 'Engineering Manager']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('7. Drill-Down Capabilities'),
      body('Every top-level metric supports drill-down to increasingly specific views:'),
      createTable(
        ['Level', 'View', 'Example'],
        [
          ['L1 - Organization', 'Aggregate metric across all teams', 'Overall defect escape rate: 2.3 per release'],
          ['L2 - Team', 'Metric for a specific team', 'Team Alpha defect escape rate: 1.8 per release'],
          ['L3 - Sprint', 'Metric for a specific sprint', 'Team Alpha Sprint 12: 1 defect escaped'],
          ['L4 - Story', 'Metric for a specific story', 'Story #1234: 1 defect (missing edge case in spec)']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      h2('8. Implementation Phases'),
      createTable(
        ['Phase', 'Scope', 'Timeline', 'Dependencies'],
        [
          ['Phase 1: MVP', 'Executive summary cards + adoption metrics (manual data entry)', '2 weeks', 'Jira API access'],
          ['Phase 2: Automated', 'Git integration, automated velocity and quality metrics', '4 weeks', 'GitHub/GitLab webhooks'],
          ['Phase 3: Full', 'AI metrics, survey integration, alerting, drill-downs', '4 weeks', 'AI tool telemetry access, survey API'],
          ['Phase 4: Advanced', 'Predictive analytics, custom reports, export capabilities', '6 weeks', 'Historical data accumulation (3+ months)']
        ]
      ),
      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Start with Phase 1 (manual data entry) during the pilot. A simple spreadsheet-based dashboard that is actually used is more valuable than an automated dashboard that takes months to build. Automate after you have validated which metrics matter most.', 'Implementation Advice'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/kpis/B14-kpi-dashboard-spec.docx', buffer);
  console.log('Generated: content/kpis/B14-kpi-dashboard-spec.docx');
}).catch(err => { console.error('Failed:', err); process.exit(1); });
