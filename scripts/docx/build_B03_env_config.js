const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF'; const AMBER = 'D97706'; const AMBER_LIGHT = 'FEF3C7';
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

function createCallout(text, title, warnColor) {
  const bgColor = warnColor ? AMBER_LIGHT : TEAL_LIGHT;
  const borderColor = warnColor ? AMBER : TEAL;
  const titleColor = warnColor ? AMBER : TEAL;
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: titleColor })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: bgColor, type: ShadingType.CLEAR, color: bgColor },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: borderColor }, bottom: { style: BorderStyle.SINGLE, size: 4, color: borderColor }, left: { style: BorderStyle.SINGLE, size: 20, color: borderColor }, right: { style: BorderStyle.SINGLE, size: 4, color: borderColor } },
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
function bodyBold(label, text) { return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }
function spacer() { return new Paragraph({ spacing: { after: 200 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'Environment Configuration Guide',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B03-ENV-CFG', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B03-ENV-CFG | Module 03: Spec Templates', 'Environment Configuration Guide', 'Standards and patterns for managing environment-specific configuration, secrets, and feature flags'),
      spacer(),

      h2('1. Overview'),
      body('This guide defines the organization standard for managing environment-specific configuration across the software delivery lifecycle. It covers environment types, configuration hierarchy, secrets management, feature flags, and Docker/container configuration. All projects must follow these patterns to ensure consistent, secure, and auditable configuration management.'),
      spacer(),

      h2('2. Environment Types'),
      body('Every project must support these standard environments. Additional environments require governance approval.'),
      createTable(['Environment', 'Purpose', 'Data', 'Access', 'Deployment'], [
        ['local', 'Developer workstation', 'Seeded test data', 'Developer only', 'Manual / docker-compose'],
        ['dev', 'Integration testing', 'Synthetic test data', 'Development team', 'CI on merge to develop'],
        ['staging', 'Pre-production validation', 'Anonymized production copy', 'Team + QA', 'CI on merge to main'],
        ['production', 'Live system', 'Real data', 'Restricted (SRE + on-call)', 'CI with approval gate']
      ], [1400, 2000, 2000, 2000, 1960]),
      spacer(),

      h2('3. Configuration Hierarchy'),
      body('Configuration values are resolved in this order (highest priority first). Each layer overrides the one below it.'),
      createTable(['Priority', 'Source', 'Example', 'Use Case'], [
        ['1 (highest)', 'Environment variables', 'DATABASE_URL=postgres://...', 'Secrets, deployment-specific values'],
        ['2', 'Environment-specific config file', '.env.staging, config/staging.json', 'Per-environment overrides'],
        ['3', 'Shared config file', 'config/default.json', 'Defaults shared across environments'],
        ['4 (lowest)', 'Application code defaults', 'const PORT = process.env.PORT || 3000', 'Sensible fallback values']
      ], [1400, 2600, 3000, 2360]),
      spacer(),

      h3('3.1 File Structure'),
      body('Projects must organize configuration files following this standard layout:'),
      createCallout('project-root/\n  config/\n    default.json        (shared defaults - committed)\n    local.json          (local overrides - gitignored)\n    dev.json            (dev environment - committed)\n    staging.json        (staging environment - committed)\n    production.json     (production - committed, no secrets)\n  .env                  (local secrets - gitignored)\n  .env.example          (secret key names only - committed)\n  docker-compose.yml    (local development - committed)', 'Standard Config Layout'),
      spacer(),

      h2('4. Secrets Management'),
      createCallout('Secrets must never be committed to version control. This includes API keys, database passwords, encryption keys, OAuth client secrets, and any PII. Use .env.example to document required secret keys without values.', 'Critical Rule', true),
      spacer(),
      createTable(['Method', 'When to Use', 'Provider Examples'], [
        ['Environment variables', 'Always - primary secrets injection', 'Docker env, K8s secrets, CI/CD vars'],
        ['Secrets manager', 'Production and staging', 'AWS Secrets Manager, Azure Key Vault, HashiCorp Vault'],
        ['.env file', 'Local development only', 'dotenv, docker-compose env_file'],
        ['CI/CD variables', 'Build-time and deploy-time secrets', 'GitHub Actions secrets, GitLab CI vars']
      ], [2400, 3000, 3960]),
      spacer(),

      h3('4.1 Secret Rotation'),
      body('All secrets must support rotation without application downtime. Design applications to re-read secrets periodically or on signal.'),
      createTable(['Secret Type', 'Rotation Frequency', 'Method'], [
        ['Database passwords', 'Every 90 days', 'Dual-credential rotation (create new, switch, delete old)'],
        ['API keys', 'Every 90 days or on compromise', 'Issue new key, update consumers, revoke old key'],
        ['JWT signing keys', 'Every 30 days', 'Key pair rotation with overlap period'],
        ['Encryption keys', 'Annually or on compromise', 'Key versioning with re-encryption migration']
      ], [2600, 2600, 4160]),
      spacer(),

      h2('5. Feature Flags'),
      body('Feature flags decouple deployment from release. Use them for gradual rollouts, A/B testing, kill switches, and operational controls.'),
      createTable(['Flag Type', 'Purpose', 'Lifetime', 'Example'], [
        ['Release flag', 'Hide incomplete features', 'Short (1-2 sprints)', 'ENABLE_NEW_CHECKOUT=false'],
        ['Experiment flag', 'A/B test variations', 'Medium (1-3 months)', 'CHECKOUT_VARIANT=A|B'],
        ['Ops flag', 'Circuit breaker, maintenance', 'Permanent', 'ENABLE_EXTERNAL_API=true'],
        ['Permission flag', 'Feature gating by user/role', 'Permanent', 'ENABLE_ADMIN_DASHBOARD=role:admin']
      ], [1800, 2200, 2200, 3160]),
      spacer(),

      h3('5.1 Feature Flag Rules'),
      bodyBold('R1 — Default Off: ', 'New feature flags must default to off (disabled). Explicit opt-in prevents accidental exposure of incomplete features.'),
      bodyBold('R2 — Clean Up: ', 'Remove release flags within one sprint of full rollout. Dead flags create confusion and technical debt.'),
      bodyBold('R3 — Document: ', 'Every flag must be documented with: name, purpose, owner, expected removal date, and default value.'),
      bodyBold('R4 — Test Both States: ', 'CI must test the application with each release flag both enabled and disabled.'),
      spacer(),

      h2('6. Docker Configuration'),
      body('All projects must provide a Docker-based local development environment. This ensures consistency across developer workstations and CI/CD pipelines.'),

      h3('6.1 Dockerfile Standards'),
      createTable(['Rule', 'Standard', 'Rationale'], [
        ['Base image', 'Use official slim images with pinned versions', 'Reproducibility and smaller attack surface'],
        ['Multi-stage builds', 'Separate build and runtime stages', 'Smaller production images, no build tools in runtime'],
        ['Non-root user', 'Create and switch to non-root user', 'Security: limit container privilege'],
        ['Health check', 'Include HEALTHCHECK instruction', 'Container orchestrators can monitor readiness'],
        ['.dockerignore', 'Exclude node_modules, .git, .env', 'Faster builds, prevent secret leakage']
      ], [2200, 3600, 3560]),
      spacer(),

      h3('6.2 Docker Compose Standards'),
      body('Local development must use docker-compose.yml with these conventions:'),
      createTable(['Service', 'Configuration', 'Notes'], [
        ['Application', 'Build from local Dockerfile, mount source code as volume', 'Enable hot reload for development'],
        ['Database', 'Official image, named volume for persistence', 'Include init script for schema/seed'],
        ['Cache (Redis)', 'Official image, expose default port', 'Optional - include if project uses caching'],
        ['Message Queue', 'Official image if project uses async', 'Include management UI (e.g., RabbitMQ management)']
      ], [2000, 4360, 3000]),
      spacer(),

      h2('7. Configuration Validation'),
      body('Applications must validate configuration at startup. Fail fast with clear error messages if required configuration is missing or invalid.'),
      createTable(['Validation', 'When', 'Action on Failure'], [
        ['Required variables present', 'Application startup', 'Exit with error listing missing variables'],
        ['URL format valid', 'Application startup', 'Exit with error showing invalid value'],
        ['Database connection works', 'Application startup', 'Retry 3 times, then exit with connection error'],
        ['Secret length/format valid', 'Application startup', 'Exit with error (do not log the secret value)']
      ], [3000, 2400, 3960]),
      spacer(),

      h2('8. Quick Reference'),
      createTable(['Area', 'Rule', 'Key Point'], [
        ['Hierarchy', '4 layers: env vars > env file > shared file > code defaults', 'Env vars always win'],
        ['Secrets', 'Never commit secrets; use .env.example for key names', 'Rotate every 90 days'],
        ['Feature flags', 'Default off; clean up within 1 sprint of rollout', 'Test both states in CI'],
        ['Docker', 'Multi-stage builds, non-root user, health checks', 'Pin base image versions'],
        ['Validation', 'Fail fast at startup with clear error messages', 'Never log secret values']
      ], [2000, 4360, 3000]),
      spacer(),

      h2('9. Related Documents'),
      createTable(['Document', 'Relationship'], [
        ['B01-security-standards', 'Security requirements for secrets management'],
        ['B01-devops-standards', 'CI/CD pipeline configuration standards'],
        ['B03-domain-patterns', 'Domain patterns that use environment config'],
        ['B15-spec-anatomy', 'How to reference env config in spec files'],
        ['B15-speckit-commands', 'SpecKit commands for environment setup']
      ], [4680, 4680]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/patterns/B03-env-config.docx', buffer);
  console.log('Generated: content/patterns/B03-env-config.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
