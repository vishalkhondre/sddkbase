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
  title: 'Data Standards',
  description: 'Organization-level data standards covering naming conventions, schema governance, data quality, privacy, and AI/ML data lineage for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-DATA-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-DATA-STD | Module 01: Organization-Level Standards',
        'Data Standards',
        'Database naming, schema governance, data quality, privacy, retention, and AI/ML lineage standards'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for data management across the enterprise. It covers database and schema naming conventions, data quality enforcement, migration governance, referential integrity, privacy and PII handling, retention policies, and AI/ML data lineage. All teams that create, store, transform, or consume data must follow these standards to ensure consistency, reliability, traceability, and regulatory compliance.'),

      // 2. Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Schema Design', 'Ad-hoc table creation per feature; naming drift across teams', 'Schema templates generated from spec.md; naming rules enforced by AI during /specify'],
          ['Data Quality', 'Validation bolted on after bugs surface in production', 'Validation rules defined in spec; constraint generation automated at build time'],
          ['Migrations', 'Manual SQL scripts with inconsistent review', 'Migration files generated from spec diffs; reviewed via PR SOP with rollback plan'],
          ['PII Handling', 'Discovered reactively during audits', 'PII fields tagged in spec metadata; masking and encryption enforced by CI gates'],
          ['Documentation', 'ERD diagrams created once, quickly outdated', 'Schema docs auto-generated from migration history; always current'],
          ['Data Lineage', 'Traced manually across notebooks and pipelines', 'Lineage metadata captured in spec; AI validates upstream/downstream dependencies']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Single Source of Truth: ', 'Every data entity must have exactly one authoritative system of record. Other systems consume or replicate from the source, never maintain independent copies. This eliminates conflicting versions and simplifies reconciliation.'),
      bodyBold('P2 — Schema-First Design: ', 'Database schemas must be designed before code is written. The schema is the contract between application layers. Changes to schema require a migration plan, backward-compatibility analysis, and review approval.'),
      bodyBold('P3 — Data Quality at Ingestion: ', 'Validate data at the point of entry, not after storage. Every field must have type constraints, nullability rules, and domain-specific validation. Reject invalid data early rather than cleaning it later.'),
      bodyBold('P4 — Privacy by Design: ', 'PII and sensitive data must be identified, classified, and protected from the moment a schema is designed. Encryption, masking, and access controls are not afterthoughts; they are built into the data model.'),
      bodyBold('P5 — Immutable Audit Trail: ', 'All data mutations must be traceable. Critical tables require audit logging that captures who changed what, when, and why. Audit records are append-only and tamper-resistant.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Naming Conventions'),
      body('Consistent naming across databases, tables, and columns reduces ambiguity and makes schemas self-documenting.'),
      createTable(
        ['Element', 'Convention', 'Example', 'Anti-Pattern'],
        [
          ['Database', 'snake_case, singular domain noun', 'inventory_mgmt', 'InventoryMgmt, inv-db'],
          ['Schema', 'snake_case, functional grouping', 'billing, reporting', 'dbo, Schema1'],
          ['Table', 'snake_case, plural noun', 'user_accounts, order_items', 'tblUserAccount, UserAccount'],
          ['Column', 'snake_case, descriptive', 'created_at, shipping_address_id', 'createdAt, ShipAddrID, col1'],
          ['Primary key', 'id (integer) or {entity}_id (UUID)', 'id, order_id', 'pk_order, OrderPK'],
          ['Foreign key', '{referenced_table_singular}_id', 'customer_id, product_id', 'fk_cust, CustFK'],
          ['Index', 'idx_{table}_{column(s)}', 'idx_orders_customer_id', 'index1, IX_Orders'],
          ['Boolean column', 'is_ or has_ prefix', 'is_active, has_verified_email', 'active, verified, flag']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Schema Governance and Migration Workflow'),
      body('All schema changes must follow a controlled migration workflow to prevent data loss, downtime, and cross-team breakage.'),
      createTable(
        ['Step', 'Action', 'Owner', 'Gate'],
        [
          ['1', 'Propose schema change in spec.md with rationale', 'Developer', 'Spec review approval'],
          ['2', 'Generate migration file (up + down scripts)', 'Developer', 'Migration file exists in /migrations'],
          ['3', 'Run migration against staging with rollback test', 'Developer + QA', 'Staging passes; rollback verified'],
          ['4', 'PR review with data-owner sign-off', 'Architect + Data Owner', 'PR approved by data owner'],
          ['5', 'Deploy migration in production maintenance window', 'Release Manager', 'Zero-downtime confirmed or window scheduled'],
          ['6', 'Validate post-migration data integrity checks', 'QA', 'Integrity checks pass']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      createCallout('Every migration must include both an UP script (apply change) and a DOWN script (rollback). Migrations without rollback scripts are blocked at PR review.', 'Migration Rule'),

      new Paragraph({ spacing: { after: 100 } }),

      h3('4.3 Data Types and Constraints'),
      body('Use the most specific data type for every column. Overly permissive types (e.g., VARCHAR(MAX) for everything) degrade performance and bypass validation.'),
      createTable(
        ['Data Category', 'Recommended Type', 'Constraint', 'Rationale'],
        [
          ['Identifiers', 'UUID (v4) or BIGINT auto-increment', 'NOT NULL, PRIMARY KEY', 'UUIDs for distributed systems; BIGINT for single-database'],
          ['Timestamps', 'TIMESTAMPTZ (with timezone)', 'NOT NULL, DEFAULT NOW()', 'Always store UTC; convert at display layer'],
          ['Currency', 'DECIMAL(19,4) or integer cents', 'NOT NULL, CHECK >= 0', 'Never use FLOAT for money; precision loss causes accounting errors'],
          ['Email', 'VARCHAR(320)', 'NOT NULL, CHECK format', 'RFC 5321 max length; validate format at application layer'],
          ['Status fields', 'VARCHAR with CHECK constraint', 'CHECK IN (allowed values)', 'Enum-like behavior without migration pain of native ENUM'],
          ['Free text', 'TEXT', 'Optional length CHECK', 'Use TEXT over VARCHAR(MAX); add length limits where business rules apply'],
          ['JSON data', 'JSONB (PostgreSQL) or JSON', 'Optional schema validation', 'Use for semi-structured data only; prefer normalized columns for queried fields']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Referential Integrity'),
      body('Foreign key constraints are mandatory for all relationships between tables. Application-level enforcement alone is insufficient.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Foreign keys', 'All relationships must have FK constraints', 'Database-level enforcement prevents orphaned records'],
          ['ON DELETE', 'Default to RESTRICT; use CASCADE only for owned child records', 'Prevents accidental mass deletion'],
          ['ON UPDATE', 'Default to RESTRICT; rarely needed if using immutable IDs', 'Immutable PKs eliminate update cascade needs'],
          ['Soft deletes', 'Use deleted_at TIMESTAMPTZ column instead of hard deletes', 'Preserves referential integrity and audit trail'],
          ['Cross-schema refs', 'Document in spec.md; use views for cross-schema access', 'Direct cross-schema FKs create tight coupling']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Indexing Strategy'),
      body('Indexes must be planned during schema design, not added reactively after performance issues surface.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Primary key', 'Automatically indexed; no action needed', 'Database engines index PKs by default'],
          ['Foreign keys', 'Always create an index on FK columns', 'JOIN performance depends on FK indexes'],
          ['Lookup columns', 'Index columns used in WHERE clauses with high selectivity', 'Low-selectivity indexes (e.g., boolean) waste space'],
          ['Composite indexes', 'Order columns by selectivity (most selective first)', 'Column order determines index usability for partial matches'],
          ['Unique constraints', 'Use UNIQUE index for business-key columns (email, SKU)', 'Enforces uniqueness at database level'],
          ['Covering indexes', 'Use INCLUDE columns for frequently queried fields', 'Eliminates table lookups for covered queries'],
          ['Review cadence', 'Audit unused indexes quarterly', 'Unused indexes slow writes and waste storage']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Data Validation Rules'),
      body('Validation must occur at multiple layers: database constraints, application layer, and API input validation.'),
      createTable(
        ['Layer', 'What to Validate', 'Mechanism'],
        [
          ['Database', 'NOT NULL, CHECK constraints, FK constraints, UNIQUE', 'DDL constraints in migration files'],
          ['Application', 'Business rules, cross-field validation, conditional logic', 'Validation service/module per domain'],
          ['API Input', 'Type coercion, format validation, required fields, length limits', 'Request schema validation (JSON Schema or Zod)'],
          ['ETL/Pipeline', 'Source data quality, schema conformance, deduplication', 'Data quality framework checks at ingestion']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 PII Handling and Masking'),
      body('Personally identifiable information requires classification, encryption, access controls, and masking for non-production environments.'),
      createTable(
        ['Requirement', 'Standard', 'Implementation'],
        [
          ['Classification', 'Tag every column containing PII in schema metadata', 'Add pii: true annotation in spec.md field definitions'],
          ['Encryption at rest', 'AES-256 encryption for PII columns', 'Transparent Data Encryption (TDE) or column-level encryption'],
          ['Encryption in transit', 'TLS 1.2+ for all database connections', 'Enforce SSL mode in connection strings'],
          ['Access control', 'Role-based access; PII columns restricted to authorized roles', 'Database-level GRANT/REVOKE; application-level RBAC'],
          ['Masking', 'Non-production environments must use masked/synthetic PII', 'Data masking pipeline runs before staging refresh'],
          ['Logging', 'Never log raw PII values; use tokenized references', 'Log sanitization rules in logging configuration'],
          ['Retention', 'PII must be deletable per data subject request (GDPR/CCPA)', 'Soft-delete with scheduled hard-purge after retention window']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Data Retention Policies'),
      body('Every table must have a defined retention policy. Data that outlives its purpose creates liability and storage cost.'),
      createTable(
        ['Data Category', 'Retention Period', 'Action After Expiry', 'Regulatory Driver'],
        [
          ['Transaction records', '7 years', 'Archive to cold storage, then purge', 'Financial regulations (SOX, tax)'],
          ['User activity logs', '90 days hot, 1 year archive', 'Purge after archive period', 'Privacy regulations (GDPR)'],
          ['Session data', '30 days', 'Hard delete', 'No regulatory requirement'],
          ['Audit logs', '5 years minimum', 'Archive to immutable storage', 'Compliance and forensics'],
          ['PII after account deletion', '30 days grace period', 'Hard purge all PII fields', 'GDPR right to erasure'],
          ['ML training snapshots', '2 years or model lifecycle', 'Archive with lineage metadata', 'Model reproducibility']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 Backup and Recovery'),
      body('Backup and recovery standards protect against data loss and meet recovery time objectives (RTO) and recovery point objectives (RPO).'),
      createTable(
        ['Requirement', 'Standard', 'Target'],
        [
          ['Full backup frequency', 'Daily full backup of all production databases', 'RPO: 24 hours maximum'],
          ['Incremental backup', 'Continuous WAL archiving or transaction log shipping', 'RPO: 5 minutes for critical databases'],
          ['Backup testing', 'Monthly restore test to isolated environment', 'Verified quarterly with documented results'],
          ['Cross-region replication', 'Asynchronous replication to secondary region', 'RTO: 4 hours for failover'],
          ['Backup encryption', 'AES-256 encryption for all backup files', 'Encryption keys stored in separate vault'],
          ['Retention of backups', '30 days for daily, 12 months for monthly snapshots', 'Aligned with data retention policy']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 AI/ML Data Lineage Requirements'),
      body('AI and ML systems depend on data pipelines that must be traceable, reproducible, and auditable. Data lineage tracks the origin, transformations, and consumption of every dataset.'),
      createTable(
        ['Requirement', 'Standard', 'Rationale'],
        [
          ['Source registration', 'Every dataset used for ML must be registered in the data catalog', 'Enables discovery and prevents shadow data usage'],
          ['Transformation tracking', 'All ETL/feature engineering steps recorded with versioned code', 'Reproducibility of model training inputs'],
          ['Schema versioning', 'Feature store schemas must be versioned independently', 'Model retraining requires compatible schema versions'],
          ['Data quality checks', 'Automated quality gates before data enters training pipelines', 'Garbage-in-garbage-out prevention'],
          ['Bias detection', 'Statistical fairness checks on training data distributions', 'Regulatory and ethical compliance'],
          ['Lineage metadata', 'Every model artifact links to exact dataset version + transform code', 'Audit trail from prediction back to raw data'],
          ['Retention alignment', 'Training data retention aligned with model lifecycle policy', 'Avoid orphaned data after model deprecation']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Good and Bad Examples
      h2('5. Good and Bad Examples'),

      h3('Naming'),
      createTable(
        ['Element', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Table name', 'order_items', 'tblOrderItem, OrderItems', 'snake_case, plural, no prefix'],
          ['Column name', 'created_at', 'createdAt, CreateDate, dt_create', 'snake_case, descriptive, consistent'],
          ['Foreign key', 'customer_id', 'fk_cust, CustFK, custID', 'Pattern: {referenced_table_singular}_id'],
          ['Boolean', 'is_active', 'active, status, flag', 'is_ prefix makes intent clear'],
          ['Index', 'idx_orders_customer_id', 'index1, IX_Ord_Cust', 'Pattern: idx_{table}_{columns}']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('Schema Design'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Money', 'DECIMAL(19,4) for amount', 'FLOAT for price', 'Float causes rounding errors in financial calculations'],
          ['Timestamps', 'TIMESTAMPTZ (UTC)', 'VARCHAR for dates', 'Enables timezone conversion and range queries'],
          ['Soft delete', 'deleted_at TIMESTAMPTZ NULL', 'is_deleted BOOLEAN', 'Timestamp records when; boolean loses temporal data'],
          ['Status', 'CHECK IN (draft, active, archived)', 'VARCHAR with no constraint', 'Unconstrained strings allow typos and invalid states'],
          ['PII', 'Encrypted column + access control', 'Plain text SSN in VARCHAR', 'Regulatory violation and breach liability']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Naming', 'snake_case everywhere; plural tables; descriptive columns', 'No prefixes (tbl_, col_); no camelCase'],
          ['Schema changes', 'Migration workflow with UP + DOWN scripts', 'No direct DDL in production; PR review required'],
          ['Data types', 'Most specific type; DECIMAL for money; TIMESTAMPTZ for time', 'Never FLOAT for currency; never VARCHAR for dates'],
          ['Referential integrity', 'FK constraints mandatory; default ON DELETE RESTRICT', 'No orphaned records; soft deletes preferred'],
          ['Indexes', 'FK columns always indexed; composite by selectivity', 'Audit unused indexes quarterly'],
          ['Validation', 'Three layers: database, application, API input', 'Database constraints are the last line of defense'],
          ['PII', 'Classified, encrypted, masked in non-prod, deletable', 'Never log raw PII; masking pipeline for staging'],
          ['Retention', 'Every table has a defined retention policy', 'No indefinite storage; align with regulatory requirements'],
          ['Backups', 'Daily full + continuous incremental; monthly restore test', 'RPO 24h max; encrypted backups in separate region'],
          ['AI/ML lineage', 'Registered sources, versioned schemas, quality gates', 'Every model links to exact dataset version']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('Data standards are enforced through multiple mechanisms across the development lifecycle:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Migration Linting', 'Naming conventions, constraint presence, rollback script existence', 'Pre-commit hook and CI pipeline'],
          ['Schema Validation', 'Data types, FK constraints, index coverage, PII annotations', 'CI pipeline on every PR touching migrations'],
          ['PR Review SOP', 'Schema design decisions, backward compatibility, data-owner sign-off', 'Every PR modifying database schema'],
          ['CI Enforcement Gates', 'Breaking schema changes, missing DOWN scripts, PII without encryption', 'Merge gate — blocks on violation'],
          ['Spec Validation', '/specify validates data model against these standards', 'During spec creation'],
          ['Data Quality Pipeline', 'Ingestion validation, deduplication, format conformance', 'Continuous — runs on every data load']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with data standards blocks merge via CI enforcement gates. Schema changes without migration files, rollback scripts, or data-owner approval are automatically rejected. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-data-standards.docx', buffer);
  console.log('Generated: content/standards/B01-data-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
