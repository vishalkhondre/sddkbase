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
  title: 'API Standards',
  description: 'Organization-level API design and development standards for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-API-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-API-STD | Module 01: Organization-Level Standards',
        'API Standards',
        'REST API design, versioning, error handling, and governance standards for the enterprise'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for API design and development. It establishes consistent patterns for REST API endpoints, request/response formats, versioning, pagination, error handling, authentication, and documentation. All teams building or consuming APIs must follow these standards to ensure interoperability, developer experience, and maintainability across the enterprise.'),

      // Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['API Design', 'Designed ad-hoc per team; inconsistency across services', 'Standards codified in constitution; AI validates compliance during /specify'],
          ['Documentation', 'Written manually after implementation; often outdated', 'OpenAPI spec generated from spec.md; always in sync with code'],
          ['Versioning', 'Inconsistent strategies across teams; breaking changes common', 'Versioning rules enforced via CI gates; spec templates include version strategy'],
          ['Error Handling', 'Custom error formats per service; hard for clients to parse', 'Standardized error envelope enforced by linting and code review SOP'],
          ['Code Review', 'Manual check against wiki-based guidelines', 'AI-assisted PR review (4-Lens framework) checks API compliance automatically'],
          ['Testing', 'Integration tests written after API is built', 'Contract tests generated from spec; run before implementation starts']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Consistency First: ', 'All APIs across the organization must follow the same conventions for URL structure, HTTP methods, status codes, and response formats. Consistency reduces cognitive load for API consumers and enables shared tooling.'),
      bodyBold('P2 — Contract-Driven: ', 'APIs must be designed contract-first using OpenAPI 3.x specifications. The contract is the source of truth; implementation follows the contract, not the other way around.'),
      bodyBold('P3 — Backward Compatible by Default: ', 'API changes must not break existing clients. Use additive changes (new fields, new endpoints) rather than modifications. Breaking changes require a new API version and a deprecation timeline.'),
      bodyBold('P4 — Self-Documenting: ', 'APIs must be discoverable and understandable without external documentation. Use descriptive resource names, consistent naming conventions, and embedded hypermedia links where appropriate.'),
      bodyBold('P5 — Secure by Design: ', 'Every endpoint must enforce authentication and authorization. Default to deny. Sensitive data must never appear in URLs or query parameters.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 URL Structure'),
      body('All API URLs must follow this pattern:'),
      createCallout('/{api-prefix}/{version}/{resource}/{id?}/{sub-resource?}\n\nExample: /api/v1/users/123/orders', 'URL Pattern'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Base path', 'Use /api/ prefix for all API endpoints', 'Separates API routes from UI routes; enables API gateway routing'],
          ['Versioning', 'Use URL path versioning: /v1/, /v2/', 'Most discoverable and cacheable approach; avoids header complexity'],
          ['Resource names', 'Use plural nouns in kebab-case: /user-profiles/', 'Consistent, readable, and predictable for consumers'],
          ['Nesting', 'Maximum 2 levels of nesting: /users/123/orders', 'Deeper nesting creates brittle URLs; use query params instead'],
          ['Query params', 'Use camelCase for query parameters: ?pageSize=20', 'Aligns with JSON conventions used in request/response bodies'],
          ['No verbs', 'Never use verbs in URLs: /users not /getUsers', 'HTTP methods convey the action; verbs in URLs are redundant']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 HTTP Methods'),
      createTable(
        ['Method', 'Usage', 'Idempotent', 'Request Body'],
        [
          ['GET', 'Retrieve resource(s)', 'Yes', 'Never'],
          ['POST', 'Create a new resource', 'No', 'Required'],
          ['PUT', 'Replace entire resource', 'Yes', 'Required'],
          ['PATCH', 'Partial update', 'No', 'Required'],
          ['DELETE', 'Remove a resource', 'Yes', 'Never']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Status Codes'),
      createTable(
        ['Code', 'When to Use', 'Response Body'],
        [
          ['200 OK', 'Successful GET, PUT, PATCH, DELETE', 'Resource or confirmation'],
          ['201 Created', 'Successful POST creating a resource', 'Created resource + Location header'],
          ['204 No Content', 'Successful DELETE or PUT with no response body', 'Empty'],
          ['400 Bad Request', 'Validation error, malformed request', 'Error envelope with field-level details'],
          ['401 Unauthorized', 'Missing or invalid authentication', 'Error envelope'],
          ['403 Forbidden', 'Authenticated but insufficient permissions', 'Error envelope'],
          ['404 Not Found', 'Resource does not exist', 'Error envelope'],
          ['409 Conflict', 'Resource state conflict (duplicate, version mismatch)', 'Error envelope with conflict details'],
          ['422 Unprocessable Entity', 'Semantic validation failure', 'Error envelope with field-level details'],
          ['429 Too Many Requests', 'Rate limit exceeded', 'Error envelope + Retry-After header'],
          ['500 Internal Server Error', 'Unexpected server failure', 'Error envelope (no internal details in production)']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Error Response Format'),
      body('All API errors must use this standardized envelope:'),
      createCallout(
        '{\n  "error": {\n    "code": "VALIDATION_ERROR",\n    "message": "One or more fields failed validation",\n    "details": [\n      {\n        "field": "email",\n        "message": "Must be a valid email address",\n        "code": "INVALID_FORMAT"\n      }\n    ],\n    "requestId": "req-abc123",\n    "timestamp": "2026-03-27T10:30:00Z"\n  }\n}',
        'Standard Error Envelope'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Pagination'),
      body('All list endpoints returning collections must support cursor-based or offset pagination:'),
      createTable(
        ['Parameter', 'Type', 'Default', 'Description'],
        [
          ['page', 'integer', '1', 'Page number (offset-based)'],
          ['pageSize', 'integer', '20', 'Items per page (max 100)'],
          ['cursor', 'string', 'null', 'Cursor token (cursor-based)'],
          ['sortBy', 'string', 'createdAt', 'Sort field'],
          ['sortOrder', 'string', 'desc', 'asc or desc']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Versioning Strategy'),
      bodyBold('URL Path Versioning: ', 'Use /v1/, /v2/ in the URL path. This is the required versioning strategy for all APIs.'),
      bodyBold('Deprecation Policy: ', 'When a new version is released, the previous version must be supported for at least 6 months. Deprecation notices must be communicated via the Deprecation and Sunset HTTP headers.'),
      bodyBold('Version Bump Criteria: ', 'A new major version (v1 to v2) is required only for breaking changes: removing fields, changing field types, removing endpoints, or changing authentication schemes.'),

      h3('4.7 Authentication & Authorization'),
      bodyBold('Standard: ', 'All APIs must use Bearer token authentication (JWT or opaque tokens via OAuth 2.0). API keys are acceptable only for server-to-server communication.'),
      bodyBold('Headers: ', 'Authentication tokens must be passed in the Authorization header, never in query parameters or cookies for API endpoints.'),
      bodyBold('Scopes: ', 'APIs must define granular permission scopes (e.g., users:read, users:write) and enforce them at the endpoint level.'),

      h3('4.8 Rate Limiting'),
      body('All public and partner-facing APIs must implement rate limiting. Rate limit information must be returned in response headers:'),
      createTable(
        ['Header', 'Description', 'Example'],
        [
          ['X-RateLimit-Limit', 'Maximum requests per window', '1000'],
          ['X-RateLimit-Remaining', 'Requests remaining in window', '847'],
          ['X-RateLimit-Reset', 'Unix timestamp when window resets', '1711533600'],
          ['Retry-After', 'Seconds until next request (on 429)', '30']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Examples
      h2('5. Good and Bad Examples'),
      h3('URL Design'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Resource naming', 'GET /api/v1/user-profiles', 'GET /api/v1/getUserProfiles', 'No verbs in URLs; use plural nouns'],
          ['Nesting depth', 'GET /api/v1/users/123/orders', 'GET /api/v1/orgs/1/teams/2/users/3/orders', 'Max 2 levels deep; use query params for deeper'],
          ['Query params', 'GET /api/v1/users?role=admin', 'GET /api/v1/users/role/admin', 'Filters belong in query params, not path'],
          ['ID format', 'GET /api/v1/users/usr_abc123', 'GET /api/v1/users/1', 'Prefixed IDs are more debuggable and collision-resistant']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['URLs', 'Plural nouns, kebab-case, max 2 nesting levels', '/api/v1/resource-name/id'],
          ['Methods', 'GET=read, POST=create, PUT=replace, PATCH=update, DELETE=remove', 'Match HTTP semantics exactly'],
          ['Status codes', '2xx success, 4xx client error, 5xx server error', 'Never return 200 for errors'],
          ['Errors', 'Standard error envelope with code, message, details', 'Include requestId and timestamp'],
          ['Pagination', 'Offset or cursor-based; max 100 items per page', 'Always paginate collections'],
          ['Versioning', 'URL path: /v1/, /v2/', '6-month deprecation minimum'],
          ['Auth', 'Bearer tokens in Authorization header', 'Never in query params'],
          ['Rate limiting', 'X-RateLimit-* headers on all responses', 'Return 429 + Retry-After when exceeded']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('API standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['OpenAPI Linting', 'URL patterns, status codes, error format, naming conventions', 'Pre-commit hook and CI pipeline'],
          ['Contract Tests', 'Request/response matches OpenAPI spec', 'CI pipeline on every PR'],
          ['PR Review SOP', 'API design decisions, backward compatibility', 'Every PR touching API endpoints'],
          ['CI Enforcement Gates', 'Breaking change detection, deprecation header presence', 'Merge gate — blocks on violation'],
          ['Spec Validation', '/specify validates API spec against these standards', 'During spec creation']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these standards blocks merge via CI enforcement gates. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-api-standards.docx', buffer);
  console.log('Generated: content/standards/B01-api-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
