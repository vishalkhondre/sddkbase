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
  title: 'AI/ML Lifecycle Standards',
  description: 'Organization-level AI/ML lifecycle standards for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-AIML-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-AIML-STD | Module 01: Organization-Level Standards',
        'AI/ML Lifecycle Standards',
        'Model governance, data lineage, experiment tracking, responsible AI, and MLOps standards for the enterprise'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for AI and machine learning systems across their full lifecycle. It covers model governance, data lineage, experiment tracking, deployment pipelines, monitoring, and responsible AI practices. These standards apply to all teams building, deploying, or consuming ML models, LLM integrations, and AI-assisted development tools. Adherence to these standards reduces risk, improves reproducibility, and establishes trust in AI-driven decisions.'),

      // 2. Traditional vs AI-Accelerated SDD
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Model Development', 'Ad-hoc Jupyter notebooks; no version control for experiments', 'Experiment tracking mandatory; every run logged with hyperparameters, metrics, and data version'],
          ['Data Management', 'Copy-paste datasets; no lineage tracking', 'Data lineage documented in spec; feature store governs reusable features'],
          ['Model Deployment', 'Manual export and handoff to ops team', 'ML pipeline stages codified in spec; CI/CD deploys models through standardized gates'],
          ['Monitoring', 'Periodic manual accuracy checks', 'Automated drift detection, performance dashboards, and alerting from day one'],
          ['Documentation', 'README in repo root; quickly outdated', 'Model cards generated from spec; always current with deployed version'],
          ['Governance', 'No formal review; models ship when ready', 'Model registry with approval workflow; bias and fairness checks required before production']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Model Governance: ', 'Every ML model must have a registered owner, a defined purpose, and an approval workflow before reaching production. Models are treated as first-class artifacts with the same rigor as production code.'),
      bodyBold('P2 — Data Lineage: ', 'All training, validation, and test datasets must have documented provenance. Teams must track data sources, transformations, filtering criteria, and versioning to ensure reproducibility and auditability.'),
      bodyBold('P3 — Experiment Tracking: ', 'Every training run must be logged with its hyperparameters, metrics, data version, code commit, and environment configuration. No model reaches production without a traceable experiment history.'),
      bodyBold('P4 — Responsible AI: ', 'All models must be evaluated for bias, fairness, and potential harm before deployment. Teams must document known limitations, failure modes, and populations where the model underperforms.'),
      bodyBold('P5 — Human in the Loop: ', 'High-impact decisions must retain human oversight. Automation assists but does not replace human judgment for decisions affecting users, finances, or safety. Escalation paths must be defined.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 ML Pipeline Stages'),
      body('All ML projects must follow a standardized pipeline with clear stage gates:'),
      createTable(
        ['Stage', 'Activities', 'Gate Criteria'],
        [
          ['Data Ingestion', 'Collect, validate, and version raw data', 'Data quality checks pass; schema validated; lineage documented'],
          ['Feature Engineering', 'Transform raw data into model features', 'Features registered in feature store; unit tests pass; no data leakage verified'],
          ['Training', 'Train model with tracked experiments', 'Experiment logged; baseline comparison recorded; reproducibility confirmed'],
          ['Evaluation', 'Assess model on held-out test set', 'Metrics meet minimum thresholds; bias evaluation complete; model card drafted'],
          ['Deployment', 'Package and deploy model to serving infrastructure', 'Model registered; approval workflow complete; rollback plan documented'],
          ['Monitoring', 'Track model performance in production', 'Drift detection configured; alerting active; retraining trigger defined']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Model Versioning and Registry'),
      body('All production models must be stored in a centralized model registry with semantic versioning:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Registry', 'All models registered in the central model registry before deployment', 'Single source of truth for all production models'],
          ['Versioning', 'Use semantic versioning: major.minor.patch (e.g., 2.1.0)', 'Communicates scope of change to downstream consumers'],
          ['Artifacts', 'Store model weights, config, preprocessing pipeline, and dependencies together', 'Ensures reproducibility; prevents version mismatch between components'],
          ['Lineage', 'Each version links to training data version, code commit, and experiment run', 'Full traceability from prediction back to training data'],
          ['Retention', 'Keep last 3 major versions deployable; archive older versions', 'Enables rapid rollback without rebuilding from scratch']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Experiment Tracking Requirements'),
      body('Every experiment must capture the following metadata:'),
      createTable(
        ['Field', 'Required', 'Description'],
        [
          ['Experiment name', 'Yes', 'Human-readable identifier for the experiment group'],
          ['Run ID', 'Yes', 'Unique identifier for this specific training run'],
          ['Hyperparameters', 'Yes', 'All tunable parameters: learning rate, batch size, epochs, etc.'],
          ['Data version', 'Yes', 'Hash or version tag of the exact dataset used'],
          ['Code commit', 'Yes', 'Git SHA of the training code at run time'],
          ['Environment', 'Yes', 'Python version, framework version, GPU type, CUDA version'],
          ['Metrics', 'Yes', 'All evaluation metrics: accuracy, F1, AUC, loss, latency'],
          ['Artifacts', 'Yes', 'Model checkpoint, confusion matrix, feature importance plots'],
          ['Notes', 'Recommended', 'Free-text rationale for this run and observations']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Data Lineage Documentation'),
      body('Data lineage must be documented for every ML project using this structure:'),
      createCallout('Source System -> Ingestion Pipeline -> Raw Store -> Feature Pipeline -> Feature Store -> Training Dataset -> Model', 'Data Lineage Chain'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Element', 'Standard', 'Rationale'],
        [
          ['Source catalog', 'Register every data source in the data catalog with owner, schema, and refresh cadence', 'Prevents shadow data sources and enables impact analysis'],
          ['Transformation log', 'Document every transformation step with input/output schemas', 'Reproducibility; enables debugging when model behavior changes'],
          ['Version control', 'Version datasets using content hashing or snapshot tags', 'Ensures training is reproducible months later'],
          ['PII handling', 'Tag PII columns; apply masking or anonymization before feature engineering', 'Regulatory compliance; reduces breach exposure']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Feature Store Governance'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Registration', 'All reusable features must be registered in the feature store with schema and description', 'Prevents duplication; enables discovery across teams'],
          ['Ownership', 'Every feature has an owning team responsible for quality and freshness', 'Clear accountability for data quality issues'],
          ['SLA', 'Define freshness SLA for each feature (real-time, hourly, daily)', 'Consumers know what staleness to expect'],
          ['Testing', 'Features must have data quality tests: null rates, range checks, distribution drift', 'Catches data issues before they affect model performance'],
          ['Deprecation', 'Deprecated features must be marked 30 days before removal; consumers notified', 'Prevents surprise breakage in downstream models']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Model Performance Monitoring and Drift Detection'),
      body('All production models must have continuous monitoring for performance degradation and data drift:'),
      createTable(
        ['Monitor Type', 'What to Track', 'Alert Threshold'],
        [
          ['Prediction drift', 'Distribution of model outputs over time', 'PSI > 0.2 triggers investigation; PSI > 0.5 triggers retraining'],
          ['Feature drift', 'Distribution shift in input features vs. training data', 'KS statistic > 0.1 on any critical feature'],
          ['Performance metrics', 'Accuracy, precision, recall, F1 on labeled production samples', 'Metric drops > 5% from baseline'],
          ['Latency', 'P50, P95, P99 inference latency', 'P99 exceeds SLA by > 20%'],
          ['Error rate', 'Prediction failures, timeouts, malformed inputs', 'Error rate > 1% triggers alert'],
          ['Data quality', 'Null rates, schema violations, outlier frequency in inputs', 'Any schema violation; null rate increase > 10%']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 A/B Testing Framework'),
      body('All model updates must be validated through controlled experiments before full rollout:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Traffic split', 'Start with 5-10% traffic to challenger model; increase incrementally', 'Limits blast radius of regressions'],
          ['Duration', 'Run experiments for minimum 7 days or until statistical significance', 'Accounts for weekly patterns; avoids premature decisions'],
          ['Metrics', 'Define primary metric and guardrail metrics before experiment starts', 'Prevents post-hoc metric shopping'],
          ['Segmentation', 'Analyze results across key segments (geography, user type, device)', 'Catches regressions hidden by aggregate improvements'],
          ['Documentation', 'Log experiment hypothesis, design, results, and decision in experiment tracker', 'Builds institutional knowledge; enables meta-analysis']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Bias Detection and Fairness Metrics'),
      body('All models affecting users must undergo fairness evaluation before production deployment:'),
      createTable(
        ['Metric', 'Definition', 'Threshold'],
        [
          ['Demographic parity', 'Positive prediction rate is similar across protected groups', 'Ratio between groups > 0.8 (four-fifths rule)'],
          ['Equal opportunity', 'True positive rate is similar across protected groups', 'Difference < 5 percentage points'],
          ['Predictive parity', 'Precision is similar across protected groups', 'Difference < 5 percentage points'],
          ['Calibration', 'Predicted probabilities match observed outcomes across groups', 'Calibration curve deviation < 0.1'],
          ['Disparate impact', 'Selection rate ratio across protected classes', 'Ratio > 0.8; document justification if below']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 Model Documentation (Model Cards)'),
      body('Every production model must have a model card containing:'),
      createTable(
        ['Section', 'Contents', 'Required'],
        [
          ['Model overview', 'Name, version, owner, purpose, intended use cases', 'Yes'],
          ['Training data', 'Dataset description, size, date range, known biases', 'Yes'],
          ['Architecture', 'Model type, framework, key hyperparameters', 'Yes'],
          ['Performance', 'Metrics on test set; breakdown by segment', 'Yes'],
          ['Fairness evaluation', 'Bias metrics across protected groups', 'Yes'],
          ['Limitations', 'Known failure modes, out-of-scope use cases, edge cases', 'Yes'],
          ['Ethical considerations', 'Potential harms, mitigation steps taken', 'Yes'],
          ['Deployment info', 'Serving infrastructure, latency requirements, scaling config', 'Yes'],
          ['Monitoring plan', 'Drift thresholds, alerting config, retraining schedule', 'Yes'],
          ['Change log', 'History of version changes with rationale', 'Yes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 AI-Generated Code Governance'),
      body('Code produced by AI assistants (Copilot, Cursor, Claude) must meet the same standards as human-written code:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Attribution', 'Mark AI-generated code blocks with a comment indicating the tool used', 'Auditability; helps reviewers calibrate scrutiny'],
          ['Review rigor', 'AI-generated code receives the same 4-Lens PR review as human code', 'AI code can contain subtle bugs, security issues, or license violations'],
          ['Testing', 'AI-generated code must have equal or higher test coverage than manual code', 'AI tends to produce plausible but untested edge-case handling'],
          ['License compliance', 'Verify AI-generated code does not reproduce copyrighted or GPL-licensed snippets', 'Legal risk mitigation'],
          ['Security scan', 'AI-generated code must pass SAST and dependency scanning before merge', 'AI may introduce known-vulnerable patterns or outdated library usage']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.11 Prompt Engineering Standards for LLM Integration'),
      body('Teams integrating LLMs into products must follow these prompt engineering standards:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Version control', 'Store prompts in version-controlled files, not inline strings', 'Enables review, rollback, and experiment tracking'],
          ['Template structure', 'Use structured templates with system/user/assistant roles clearly separated', 'Improves consistency and debuggability'],
          ['Guard rails', 'Implement input validation and output filtering for all LLM-facing endpoints', 'Prevents prompt injection, jailbreaking, and toxic output'],
          ['Testing', 'Maintain a regression test suite of prompt/response pairs for each use case', 'Catches regressions when prompts or models change'],
          ['Cost tracking', 'Log token usage per request; set budget alerts per project and environment', 'Prevents unexpected cost spikes; enables optimization'],
          ['Fallback', 'Define fallback behavior when LLM is unavailable, slow, or returns low-confidence output', 'Ensures graceful degradation; maintains user experience'],
          ['Evaluation', 'Use both automated metrics (BLEU, ROUGE, custom rubrics) and human evaluation', 'Automated metrics alone miss nuance; human eval alone does not scale']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.12 Cost Management for AI Services'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Budget allocation', 'Every AI project must have a defined monthly compute and API budget', 'Prevents uncontrolled spending; forces prioritization'],
          ['Token tracking', 'Log input/output tokens per LLM call; aggregate by project, environment, and user', 'Enables cost attribution and optimization targeting'],
          ['Model selection', 'Use the smallest model that meets quality requirements; document selection rationale', 'Larger models cost more; right-sizing reduces spend significantly'],
          ['Caching', 'Cache deterministic LLM responses; use semantic caching for similar queries', 'Reduces redundant API calls; can cut costs by 30-60%'],
          ['GPU utilization', 'Training jobs must achieve > 70% GPU utilization; use spot instances for non-critical runs', 'Idle GPU time is wasted budget'],
          ['Alerting', 'Set cost alerts at 50%, 80%, and 100% of monthly budget', 'Early warning prevents budget overruns']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Examples
      h2('5. Good and Bad Examples'),
      h3('Model Development Practices'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Experiment tracking', 'Every run logged to MLflow with params, metrics, and data hash', 'Training in Jupyter with results pasted into Slack', 'Reproducibility requires structured tracking, not screenshots'],
          ['Data versioning', 'Dataset tagged v2.3 in DVC; linked to experiment run', 'Overwrite training.csv with new data each time', 'Cannot reproduce past results without data versioning'],
          ['Model deployment', 'Model served via containerized endpoint with health checks', 'Model pickle file copied to production server via SCP', 'Pickle files lack dependency isolation; no monitoring or rollback'],
          ['Prompt engineering', 'Prompts stored in prompts/summarize_v3.yaml with test suite', 'Prompt hardcoded in Python string; changed directly in production', 'No review, no rollback, no testing for prompt changes'],
          ['Bias evaluation', 'Fairness metrics computed across 5 demographic groups; documented in model card', 'No bias testing; "the model treats everyone equally"', 'Untested fairness claims are assumptions, not evidence'],
          ['Cost management', 'GPT-4 for complex tasks, GPT-3.5 for simple ones; cached repeated queries', 'GPT-4 for all requests including boilerplate generation', 'Right-sizing models reduces cost by 5-10x for many tasks']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Pipeline', '6 stages: ingest, feature, train, evaluate, deploy, monitor', 'Every stage has gate criteria'],
          ['Model registry', 'Semantic versioning; central registry mandatory', 'Link to data version, code commit, and experiment'],
          ['Experiments', 'Log every run with params, metrics, data version, code SHA', 'No untracked experiments reach production'],
          ['Data lineage', 'Source-to-model chain documented; PII tagged', 'Version datasets; no shadow data sources'],
          ['Feature store', 'Register, own, test, and SLA every reusable feature', 'Deprecate with 30-day notice'],
          ['Monitoring', 'Drift detection, performance metrics, latency, error rate', 'PSI > 0.2 triggers investigation'],
          ['A/B testing', '5-10% traffic start; 7-day minimum; pre-defined metrics', 'Analyze across segments'],
          ['Fairness', 'Demographic parity, equal opportunity, calibration', 'Four-fifths rule minimum'],
          ['Model cards', '10 required sections including limitations and ethical considerations', 'Every production model must have one'],
          ['AI code', 'Attribute, review, test, scan AI-generated code', 'Same standards as human code'],
          ['LLM prompts', 'Version-controlled, guarded, tested, cost-tracked', 'Define fallback behavior'],
          ['Cost', 'Budget per project; token tracking; right-size models', 'Alert at 50%, 80%, 100% of budget']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('AI/ML standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Model Registry Gate', 'Model registration, versioning, model card completeness', 'Before deployment to any environment'],
          ['Experiment Audit', 'Experiment tracking completeness; data version linkage', 'CI pipeline on model training PRs'],
          ['Fairness Gate', 'Bias metrics computed and documented; thresholds met', 'Before production deployment approval'],
          ['PR Review SOP', 'AI-generated code attribution, prompt version control, test coverage', 'Every PR touching ML code or prompts'],
          ['Cost Review', 'Monthly AI spend within budget; token usage trends', 'Monthly review; alerts at budget thresholds'],
          ['Data Lineage Audit', 'Source-to-model chain documented; PII handling verified', 'Quarterly audit; on every new data source addition']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these standards blocks model deployment via the model registry gate. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-ai-ml-standards.docx', buffer);
  console.log('Generated: content/standards/B01-ai-ml-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
