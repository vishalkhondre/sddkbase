const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber
} = docx;

const TEAL = '0D9488'; const TEAL_LIGHT = 'CCFBF1'; const TEAL_MID = '99F6E4'; const TEAL_DARK = '0F4842';
const SLATE_50 = 'F8FAFC'; const SLATE_100 = 'F1F5F9'; const SLATE_200 = 'E2E8F0'; const SLATE_600 = '475569'; const SLATE_800 = '1E293B';
const WHITE = 'FFFFFF';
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

function createCallout(text, title) {
  const children = [];
  if (title) children.push(new Paragraph({ children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: TEAL })], spacing: { after: 60 } }));
  children.push(new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })] }));
  return new Table({ width: { size: PAGE_WIDTH, type: WidthType.DXA }, columnWidths: [PAGE_WIDTH],
    rows: [new TableRow({ children: [new TableCell({
      shading: { fill: TEAL_LIGHT, type: ShadingType.CLEAR, color: TEAL_LIGHT },
      borders: { top: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, bottom: { style: BorderStyle.SINGLE, size: 4, color: TEAL }, left: { style: BorderStyle.SINGLE, size: 20, color: TEAL }, right: { style: BorderStyle.SINGLE, size: 4, color: TEAL } },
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
function instruction(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 20, color: SLATE_600, italics: true })], spacing: { after: 100 } }); }
function placeholder(text) { return new Paragraph({ children: [new TextRun({ text, font: 'Calibri', size: 22, color: TEAL, bold: true })], spacing: { after: 80 } }); }
function spacer() { return new Paragraph({ spacing: { after: 200 } }); }

const doc = new Document({
  creator: 'Platform Engineering', title: 'API Endpoint Spec Template',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B03-TPL-API', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B03-TPL-API | Module 03: Spec Templates', 'API Endpoint Spec Template', 'Contract-first template for designing REST API endpoints with full request/response definitions'),
      spacer(),
      createCallout('This is a reusable template. Fill in all [PLACEHOLDER] sections. Remove grey italic instructions before finalizing. Ensure consistency with B01-api-standards.', 'Usage Instructions'),
      spacer(),

      h2('1. Document Metadata'),
      createTable(['Field', 'Value'], [
        ['Spec Title', '[PLACEHOLDER: API endpoint name]'],
        ['Spec ID', '[PLACEHOLDER: e.g., API-001]'],
        ['Author', '[PLACEHOLDER: Name and role]'],
        ['Date Created', '[PLACEHOLDER: YYYY-MM-DD]'],
        ['Status', '[PLACEHOLDER: Draft / In Review / Approved]'],
        ['API Version', '[PLACEHOLDER: e.g., v1]'],
        ['Service/Domain', '[PLACEHOLDER: Which service owns this endpoint]']
      ], [4680, 4680]),
      spacer(),

      h2('2. Endpoint Overview'),
      instruction('Describe the purpose of this endpoint, who uses it, and what business capability it supports.'),
      createTable(['Field', 'Value'], [
        ['HTTP Method', '[PLACEHOLDER: GET / POST / PUT / PATCH / DELETE]'],
        ['Path', '[PLACEHOLDER: /api/v1/resource-name/{id}]'],
        ['Description', '[PLACEHOLDER: What this endpoint does]'],
        ['Consumers', '[PLACEHOLDER: Frontend / Mobile / Partner API / Internal service]'],
        ['Rate Limit Tier', '[PLACEHOLDER: Standard (100/min) / Premium (1000/min) / Unlimited]']
      ], [4680, 4680]),
      spacer(),

      h2('3. Request Contract'),
      instruction('Define the complete request contract: headers, path params, query params, and body.'),
      h3('3.1 Headers'),
      createTable(['Header', 'Required', 'Type', 'Description'], [
        ['Authorization', 'Yes', 'Bearer token', 'JWT access token'],
        ['Content-Type', 'Yes (POST/PUT/PATCH)', 'string', 'application/json'],
        ['X-Request-ID', 'Recommended', 'UUID', 'Idempotency/tracing key'],
        ['[PLACEHOLDER]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2200, 1400, 1800, 3960]),
      spacer(),
      h3('3.2 Path Parameters'),
      createTable(['Parameter', 'Type', 'Required', 'Description', 'Example'], [
        ['[PLACEHOLDER: e.g., id]', '[string/integer]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [1800, 1400, 1200, 2960, 2000]),
      spacer(),
      h3('3.3 Query Parameters'),
      createTable(['Parameter', 'Type', 'Required', 'Default', 'Description'], [
        ['[PLACEHOLDER]', '[PLACEHOLDER]', '[Yes/No]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['page', 'integer', 'No', '1', 'Page number for pagination'],
        ['pageSize', 'integer', 'No', '20', 'Items per page (max 100)']
      ], [1800, 1400, 1200, 1400, 3560]),
      spacer(),
      h3('3.4 Request Body'),
      instruction('Define the request body schema for POST, PUT, and PATCH endpoints. Skip for GET and DELETE.'),
      createTable(['Field', 'Type', 'Required', 'Validation', 'Description'], [
        ['[PLACEHOLDER: field name]', '[string/number/boolean/object/array]', '[Yes/No]', '[PLACEHOLDER: min/max/pattern]', '[PLACEHOLDER]'],
        ['[PLACEHOLDER: field name]', '[string/number/boolean/object/array]', '[Yes/No]', '[PLACEHOLDER: min/max/pattern]', '[PLACEHOLDER]']
      ], [1800, 1800, 1200, 2200, 2360]),
      spacer(),
      createCallout('{ "fieldName": "example value", "nestedObject": { "key": "value" } }', 'Example Request Body (JSON)'),
      spacer(),

      h2('4. Response Contract'),
      instruction('Define responses for all expected status codes.'),
      h3('4.1 Success Response'),
      createTable(['Field', 'Type', 'Description'], [
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: type]', '[PLACEHOLDER: description]'],
        ['[PLACEHOLDER: field name]', '[PLACEHOLDER: type]', '[PLACEHOLDER: description]']
      ], [2500, 2500, 4360]),
      spacer(),
      createCallout('{ "data": { "id": "usr_abc123", "name": "Example" }, "meta": { "requestId": "req-xyz" } }', 'Example Success Response (JSON)'),
      spacer(),
      h3('4.2 Error Responses'),
      createTable(['Status Code', 'Condition', 'Error Code', 'Example Message'], [
        ['400', '[PLACEHOLDER: When returned]', '[PLACEHOLDER: e.g., VALIDATION_ERROR]', '[PLACEHOLDER]'],
        ['401', 'Missing or invalid auth token', 'UNAUTHORIZED', 'Authentication required'],
        ['403', 'Insufficient permissions', 'FORBIDDEN', 'You do not have access to this resource'],
        ['404', 'Resource not found', 'NOT_FOUND', 'Resource with id {id} not found'],
        ['422', '[PLACEHOLDER: Semantic validation failure]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['429', 'Rate limit exceeded', 'RATE_LIMITED', 'Too many requests, retry after {n} seconds']
      ], [1400, 2800, 2600, 2560]),
      spacer(),

      h2('5. Authentication and Authorization'),
      instruction('Define the auth requirements for this endpoint.'),
      createTable(['Field', 'Value'], [
        ['Auth Method', '[PLACEHOLDER: Bearer JWT / API Key / OAuth 2.0 scope]'],
        ['Required Scopes', '[PLACEHOLDER: e.g., users:read, users:write]'],
        ['Role Requirements', '[PLACEHOLDER: Which roles can access this endpoint]'],
        ['IP Restrictions', '[PLACEHOLDER: Any IP allowlist requirements]']
      ], [4680, 4680]),
      spacer(),

      h2('6. Rate Limits'),
      createTable(['Tier', 'Requests/Minute', 'Burst', 'Notes'], [
        ['Standard', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]'],
        ['Premium', '[PLACEHOLDER]', '[PLACEHOLDER]', '[PLACEHOLDER]']
      ], [2000, 2400, 2000, 2960]),
      spacer(),

      h2('7. Versioning'),
      instruction('Define the versioning strategy and any backward compatibility notes.'),
      createTable(['Field', 'Value'], [
        ['Current Version', '[PLACEHOLDER: e.g., v1]'],
        ['Deprecation Date', '[PLACEHOLDER: If replacing an older version]'],
        ['Breaking Changes', '[PLACEHOLDER: List any breaking changes from previous version]'],
        ['Migration Guide', '[PLACEHOLDER: Link to migration guide if applicable]']
      ], [4680, 4680]),
      spacer(),

      h2('8. Related Documents'),
      createTable(['Document', 'Relationship', 'Link'], [
        ['B01-api-standards', 'Must comply with', 'API Standards in Portal'],
        ['B15-spec-anatomy', 'Reference', 'Spec Anatomy Guide in Portal'],
        ['[PLACEHOLDER: OpenAPI spec file]', 'Generated from', '[PLACEHOLDER]']
      ], [3120, 3120, 3120]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/templates/B03-tpl-api-spec.docx', buffer);
  console.log('Generated: content/templates/B03-tpl-api-spec.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
