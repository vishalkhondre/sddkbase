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
  title: 'DevOps & CI/CD Standards',
  description: 'Organization-level DevOps and CI/CD pipeline standards for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-DEVOPS-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-DEVOPS-STD | Module 01: Organization-Level Standards',
        'DevOps & CI/CD Standards',
        'Branching strategy, pipeline stages, containerization, deployment strategies, and SDD integration for the enterprise'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for DevOps practices and CI/CD pipeline design. It establishes consistent patterns for source control branching, commit conventions, continuous integration stages, continuous deployment strategies, environment management, containerization, secret handling, and rollback procedures. All teams building and deploying software must follow these standards to achieve repeatable, auditable, and safe delivery across the enterprise.'),

      // 2. Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Pipeline Design', 'CI/CD pipelines built ad-hoc per team; inconsistent stages and quality gates', 'Pipeline templates codified in constitution; AI validates pipeline config during /specify'],
          ['Branching', 'Long-lived feature branches; merge conflicts and integration delays', 'Trunk-based development with short-lived branches; spec-driven scope prevents sprawl'],
          ['Environment Config', 'Manual environment setup; config drift between dev/staging/prod', 'Environment parity enforced via IaC templates; AI generates environment specs from constitution'],
          ['Deployment', 'Manual deployments or basic scripts; inconsistent rollback procedures', 'Automated blue-green/canary deployments; rollback procedures generated from spec'],
          ['Security Scanning', 'Security scans run occasionally or only before release', 'SAST/DAST/SCA scans integrated into every pipeline run; shift-left by default'],
          ['Monitoring', 'Monitoring added after deployment; reactive incident response', 'Observability requirements defined in spec; deployment includes health checks and alerts']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Infrastructure as Code: ', 'All infrastructure, pipeline definitions, and environment configurations must be version-controlled and reproducible. No manual changes to production infrastructure. Every environment change goes through the same review and deployment pipeline as application code.'),
      bodyBold('P2 — Immutable Deployments: ', 'Deployed artifacts are never modified in place. Every deployment creates a new instance from a versioned, tested artifact. Rollback means deploying the previous known-good artifact, not patching the current one.'),
      bodyBold('P3 — Automated Everything: ', 'Every step from commit to production must be automated. Manual gates are acceptable only for compliance-required approvals. Build, test, scan, deploy, and verify steps must run without human intervention.'),
      bodyBold('P4 — Environment Parity: ', 'Development, staging, and production environments must be structurally identical. Use the same container images, the same infrastructure templates, and the same configuration mechanisms. Only secrets and scale parameters differ.'),
      bodyBold('P5 — Shift Left: ', 'Move quality checks, security scans, and compliance validation as early as possible in the pipeline. Catching issues at commit time costs a fraction of catching them in production. Linting, unit tests, and SAST run before code leaves the developer machine.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Branching Strategy — Trunk-Based Development'),
      body('All repositories must use trunk-based development. The main branch is always deployable. Feature work happens on short-lived branches that merge within 1-2 days.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Main branch', 'main is the single source of truth; always in a deployable state', 'Reduces integration risk; enables continuous delivery'],
          ['Feature branches', 'Branch from main, prefix with type: feature/, bugfix/, hotfix/', 'Clear intent; enables automated pipeline routing'],
          ['Branch lifetime', 'Maximum 2 business days; prefer same-day merge', 'Short-lived branches reduce merge conflicts and review bottleneck'],
          ['Release branches', 'Use release/vX.Y only when supporting multiple versions in production', 'Most teams deploy from main; release branches add complexity'],
          ['Direct commits', 'Never commit directly to main; all changes via PR', 'Ensures review, CI validation, and audit trail'],
          ['Branch protection', 'Require status checks, at least 1 approval, and linear history', 'Prevents broken builds and unauthorized changes on main']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Commit Message Conventions'),
      body('All commits must follow the Conventional Commits specification:'),
      createCallout('type(scope): description\n\nTypes: feat, fix, docs, style, refactor, test, chore, ci, perf, build\nScope: optional, component or module name\nDescription: imperative mood, lowercase, no period\n\nExamples:\nfeat(auth): add OAuth2 PKCE flow\nfix(api): handle null response in user endpoint\nci(pipeline): add SAST scanning stage', 'Conventional Commits Format'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Pull Request Requirements'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['PR size', 'Maximum 400 lines changed (excluding generated files)', 'Smaller PRs get faster, higher-quality reviews'],
          ['Title format', 'Conventional Commit format: type(scope): description', 'Enables automated changelog generation'],
          ['Description', 'Must include: what changed, why, how to test, and spec reference', 'Reviewers need context; traceability to requirements'],
          ['Linked issue', 'Every PR must reference a ticket or spec', 'No orphan work; everything traces to a requirement'],
          ['CI status', 'All pipeline stages must pass before merge', 'No broken code reaches main'],
          ['Review approval', 'Minimum 1 approval from a code owner', 'Four-eyes principle; knowledge sharing'],
          ['Squash merge', 'Prefer squash merge to main for clean history', 'Linear history is easier to bisect and revert']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 CI Pipeline Stages'),
      body('Every CI pipeline must include these stages in order. Stages are fail-fast: if any stage fails, subsequent stages do not run.'),
      createTable(
        ['Stage', 'Purpose', 'Tools', 'Max Duration'],
        [
          ['1. Lint', 'Code style, formatting, static analysis', 'ESLint, Prettier, Stylelint, language-specific linters', '2 minutes'],
          ['2. Test', 'Unit tests and integration tests with coverage', 'Jest, pytest, JUnit; minimum 80% line coverage', '10 minutes'],
          ['3. Build', 'Compile, bundle, and produce deployable artifact', 'Docker build, webpack, tsc, go build', '5 minutes'],
          ['4. Scan', 'Security scanning: SAST, dependency audit, license check', 'Semgrep, Snyk, Trivy, npm audit', '5 minutes'],
          ['5. Deploy', 'Deploy to target environment (dev/staging/prod)', 'Helm, Terraform, ArgoCD, cloud-native tools', '10 minutes'],
          ['6. Verify', 'Smoke tests and health checks post-deployment', 'Custom health endpoints, synthetic monitors', '3 minutes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 CD Pipeline Requirements'),
      body('Continuous deployment pipelines extend CI with automated promotion through environments:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Promotion model', 'dev -> staging -> production; artifacts promoted, never rebuilt', 'Ensures the exact tested artifact reaches production'],
          ['Staging validation', 'Full test suite + integration tests must pass in staging before production promotion', 'Staging is the final quality gate'],
          ['Production approval', 'Automated for non-breaking changes; manual gate for breaking or high-risk changes', 'Balances speed with safety'],
          ['Deployment window', 'Prefer business-hours deployments; avoid Friday afternoons', 'Team availability for incident response'],
          ['Feature flags', 'Use feature flags for progressive rollout of new functionality', 'Decouple deployment from release; enables instant rollback'],
          ['Rollback SLA', 'Must be able to rollback to previous version within 5 minutes', 'Minimizes blast radius of failed deployments']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Environment Management'),
      createTable(
        ['Environment', 'Purpose', 'Data', 'Access'],
        [
          ['Development (dev)', 'Active development and local integration testing', 'Synthetic/seed data only; no production data', 'All developers'],
          ['Staging', 'Pre-production validation; mirrors production topology', 'Anonymized production-like data', 'Development team + QA'],
          ['Production', 'Live customer-facing environment', 'Real data; strict access controls', 'Automated pipelines + on-call SRE'],
          ['Sandbox', 'Experimental/demo environment; not in promotion path', 'Synthetic data', 'Any team member on request']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 Docker Containerization Standards'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Base images', 'Use official, minimal base images (alpine, distroless, slim variants)', 'Smaller attack surface, faster pulls, fewer vulnerabilities'],
          ['Multi-stage builds', 'Use multi-stage Dockerfiles; build stage separate from runtime stage', 'Build tools never reach production; smaller final image'],
          ['Image tagging', 'Tag with git SHA and semantic version; never use :latest in production', 'Reproducible deployments; :latest is ambiguous'],
          ['Image scanning', 'Scan images with Trivy or Snyk before pushing to registry', 'Catch known CVEs before deployment'],
          ['Non-root user', 'Run containers as non-root user; set USER directive in Dockerfile', 'Principle of least privilege; reduces container escape risk'],
          ['Health checks', 'Define HEALTHCHECK in Dockerfile or orchestrator config', 'Enables automated restart and load balancer integration'],
          ['Layer ordering', 'Order Dockerfile instructions from least to most frequently changed', 'Maximizes build cache hits; faster builds'],
          ['.dockerignore', 'Exclude node_modules, .git, test files, docs from build context', 'Faster builds; prevents secrets from leaking into images']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Deployment Strategies'),
      createTable(
        ['Strategy', 'How It Works', 'When to Use', 'Rollback Method'],
        [
          ['Blue-Green', 'Two identical environments; switch traffic after validation', 'Stateless services; need instant rollback', 'Switch traffic back to blue environment'],
          ['Canary', 'Route small percentage of traffic to new version; gradually increase', 'High-traffic services; need gradual confidence', 'Route 100% traffic back to old version'],
          ['Rolling Update', 'Replace instances one at a time; orchestrator manages health', 'Kubernetes workloads; standard deployments', 'Orchestrator auto-reverts unhealthy pods'],
          ['Feature Flags', 'Deploy code but control activation via flag service', 'New features requiring gradual rollout or A/B testing', 'Toggle flag off; no redeployment needed']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 Rollback Procedures'),
      body('Every deployment must have a documented rollback plan. Automated rollback triggers when health checks fail within the verification window.'),
      createTable(
        ['Step', 'Action', 'Owner', 'SLA'],
        [
          ['1', 'Detect: health check failure, error rate spike, or alert trigger', 'Monitoring system', 'Under 1 minute'],
          ['2', 'Decide: automated rollback for health failures; manual decision for degraded performance', 'On-call engineer', 'Under 2 minutes'],
          ['3', 'Execute: redeploy previous artifact version or switch traffic to previous environment', 'Deployment pipeline', 'Under 5 minutes'],
          ['4', 'Verify: confirm rollback restored service health and metrics', 'On-call engineer', 'Under 3 minutes'],
          ['5', 'Post-mortem: document root cause and update pipeline to prevent recurrence', 'Engineering team', 'Within 48 hours']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 Secret Management'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['No secrets in code', 'Never commit secrets, API keys, or credentials to version control', 'Secrets in repos are the #1 cause of breaches; they persist in git history forever'],
          ['Secret store', 'Use a dedicated secret manager: AWS Secrets Manager, Azure Key Vault, HashiCorp Vault', 'Centralized rotation, access audit, and encryption at rest'],
          ['Injection method', 'Inject secrets as environment variables or mounted files at runtime; never bake into images', 'Secrets change independently of code; images remain portable'],
          ['Rotation', 'All secrets must support automated rotation on a 90-day cycle minimum', 'Limits blast radius of compromised credentials'],
          ['Pipeline secrets', 'CI/CD secrets stored in platform secret store, never in pipeline YAML files', 'Pipeline configs are version-controlled and visible to the team'],
          ['Pre-commit hooks', 'Run secret detection (gitleaks, detect-secrets) as a pre-commit hook', 'Catches accidental commits before they reach the remote']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.11 SDD Integration with CI/CD'),
      body('The SDD framework integrates with CI/CD pipelines at multiple points to enforce spec-driven quality:'),
      createTable(
        ['Integration Point', 'What Happens', 'Pipeline Stage'],
        [
          ['Spec validation', 'CI validates that spec.md exists and passes schema checks before code is reviewed', 'Lint stage'],
          ['Constitution compliance', 'Pipeline checks code against constitution rules (naming, patterns, error handling)', 'Lint stage'],
          ['Test coverage from spec', 'Test cases generated from spec acceptance criteria; coverage measured against spec scope', 'Test stage'],
          ['Artifact traceability', 'Build artifact tagged with spec ID and git SHA for full traceability', 'Build stage'],
          ['Deployment spec check', 'Deployment config (replicas, resources, health checks) validated against spec requirements', 'Deploy stage'],
          ['Post-deploy verification', 'Smoke tests derived from spec acceptance criteria run after deployment', 'Verify stage']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Examples
      h2('5. Good and Bad Examples'),
      h3('Pipeline and Branching'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Branch naming', 'feature/auth-oauth2-pkce', 'johns-branch', 'Descriptive names enable automation and traceability'],
          ['Commit messages', 'feat(auth): add OAuth2 PKCE flow', 'fixed stuff', 'Conventional commits enable automated changelogs'],
          ['Image tagging', 'myapp:v1.3.2-abc1234', 'myapp:latest', ':latest is ambiguous; SHA tags are reproducible'],
          ['Secret handling', 'Injected via Vault at runtime', 'Hardcoded in docker-compose.yml', 'Secrets in code persist in git history forever'],
          ['Pipeline stages', 'lint -> test -> build -> scan -> deploy -> verify', 'build -> deploy (no tests)', 'Skipping stages lets defects reach production'],
          ['Environment config', 'Terraform modules with per-env .tfvars', 'Manual AWS console changes', 'Manual changes cause drift and are not auditable']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Branching', 'Trunk-based development; short-lived feature branches', 'Max 2-day branch lifetime; never commit directly to main'],
          ['Commits', 'Conventional Commits: type(scope): description', 'Imperative mood, lowercase, no period'],
          ['PRs', 'Max 400 lines; linked ticket; CI must pass', 'Squash merge to main; 1 approval minimum'],
          ['CI stages', 'lint -> test -> build -> scan -> deploy -> verify', 'Fail-fast; total pipeline under 35 minutes'],
          ['CD promotion', 'dev -> staging -> production; promote artifacts', 'Never rebuild for production; promote the tested artifact'],
          ['Environments', 'dev/staging/prod must be structurally identical', 'Only secrets and scale differ between environments'],
          ['Docker', 'Multi-stage builds; non-root; SHA + semver tags', 'Never use :latest in production'],
          ['Deployments', 'Blue-green or canary for production services', '5-minute rollback SLA; feature flags for progressive rollout'],
          ['Secrets', 'Dedicated secret manager; runtime injection only', 'Never in code, images, or pipeline YAML'],
          ['SDD integration', 'Spec validation in lint; traceability in build; verification in deploy', 'Every pipeline enforces spec-driven quality']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('DevOps standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Branch protection rules', 'Required status checks, approval count, linear history', 'On every push and PR to main'],
          ['Pipeline linting', 'Pipeline config validates against org template; required stages present', 'Pre-commit hook and CI pipeline'],
          ['Dockerfile scanning', 'Base image policy, non-root user, health check presence, secret detection', 'Build stage of CI pipeline'],
          ['Secret detection', 'gitleaks/detect-secrets scans for credentials in code and config', 'Pre-commit hook and CI lint stage'],
          ['Deployment policy', 'Validates deployment strategy, rollback config, and health check endpoints', 'Deploy stage gate'],
          ['PR size check', 'Blocks PRs exceeding 400 changed lines (configurable per repo)', 'CI check on PR creation/update'],
          ['Spec compliance', 'Validates spec.md exists and artifact tagged with spec ID', 'Lint and build stages']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these standards blocks merge via CI enforcement gates. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-devops-standards.docx', buffer);
  console.log('Generated: content/standards/B01-devops-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
