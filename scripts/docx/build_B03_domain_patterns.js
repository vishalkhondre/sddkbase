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
function bodyBold(label, text) { return new Paragraph({ children: [new TextRun({ text: label, font: 'Calibri', size: 22, color: SLATE_800, bold: true }), new TextRun({ text, font: 'Calibri', size: 22, color: SLATE_800 })], spacing: { after: 120 } }); }
function spacer() { return new Paragraph({ spacing: { after: 200 } }); }

// Build a pattern section
function buildPattern(name, problem, solution, aiTip, example, relatedStandards) {
  return [
    h3(name),
    bodyBold('Problem: ', problem),
    bodyBold('Solution: ', solution),
    createCallout(aiTip, 'AI-Assist Tip'),
    spacer(),
    bodyBold('Example: ', example),
    body('Related Standards: ' + relatedStandards),
    spacer()
  ];
}

const doc = new Document({
  creator: 'Platform Engineering', title: 'Domain Pattern Catalog',
  styles: { default: { document: { run: { font: 'Calibri', size: 22, color: SLATE_800 } } } },
  sections: [{
    properties: { page: { size: { width: 12240, height: 15840 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
    headers: { default: new Header({ children: [new Paragraph({ children: [new TextRun({ text: 'B03-DOM-PAT', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tEngineering Excellence Portal', font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    footers: { default: new Footer({ children: [new Paragraph({ children: [new TextRun({ text: 'v1.0 | Phase 2 | Module 03', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }), new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })], tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }] })] }) },
    children: [
      createCoverBlock('B03-DOM-PAT | Module 03: Spec Templates', 'Domain Pattern Catalog', 'Reusable implementation patterns for common domains: pagination, auth, file upload, notifications, search, and caching'),
      spacer(),

      h2('1. Overview'),
      body('This catalog defines reusable implementation patterns for the most common cross-cutting domains encountered in application development. Each pattern includes a problem statement, recommended solution, AI-assist tips for Cursor/SpecKit workflows, an implementation example, and links to related organization standards. Use these patterns as starting points in your spec.md files to accelerate AI-assisted code generation.'),
      spacer(),

      h2('2. Pattern Quick Reference'),
      createTable(['Pattern', 'Domain', 'Complexity', 'Common In'], [
        ['Cursor Pagination', 'Data Access', 'Medium', 'List APIs, search results, feeds'],
        ['OAuth 2.0 Auth Flow', 'Security', 'High', 'User login, third-party integrations'],
        ['Chunked File Upload', 'Storage', 'High', 'Document upload, media, imports'],
        ['Event-Driven Notifications', 'Messaging', 'Medium', 'Alerts, emails, push notifications'],
        ['Full-Text Search', 'Data Access', 'High', 'Search bars, filtered lists, autocomplete'],
        ['Multi-Layer Caching', 'Performance', 'Medium', 'Frequently read data, config, sessions']
      ], [2600, 1800, 1600, 3360]),
      spacer(),

      // Pattern 1: Pagination
      h2('3. Cursor Pagination'),
      ...buildPattern(
        '3.1 Pattern Definition',
        'Offset-based pagination breaks under high write volumes because inserting or deleting rows shifts page boundaries. Users see duplicate or missing items when paginating through actively changing datasets.',
        'Use cursor-based pagination with an opaque cursor token encoding the last-seen record identifier. The cursor is stable regardless of concurrent inserts or deletes. Return a nextCursor field in the response; clients pass it as a query parameter for the next page.',
        'When using /specify, include the cursor pagination pattern in your spec.md. Cursor will generate the correct SQL (WHERE id > :lastId ORDER BY id LIMIT :pageSize) and API response envelope automatically. Avoid asking AI to "add pagination" without specifying cursor-based - it defaults to offset.',
        'GET /api/v1/orders?cursor=ord_abc123&pageSize=20 returns { data: [...], meta: { nextCursor: "ord_def456", hasMore: true } }',
        'B01-api-standards (Section 4.5 Pagination)'
      ),

      // Pattern 2: Auth
      h2('4. OAuth 2.0 Authentication Flow'),
      ...buildPattern(
        '4.1 Pattern Definition',
        'Applications need secure user authentication and authorization without storing passwords directly. Third-party integrations require delegated access with scoped permissions.',
        'Implement OAuth 2.0 Authorization Code flow with PKCE for browser-based apps. Use short-lived access tokens (15 minutes) with longer-lived refresh tokens (7 days). Store refresh tokens server-side only. Use JWT for access tokens with claims for user ID, roles, and scopes.',
        'When specifying auth flows in spec.md, explicitly state the OAuth grant type and token lifetimes. Cursor generates secure implementations when given these constraints. Always specify PKCE for public clients - AI sometimes omits it for SPAs.',
        'POST /api/v1/auth/token with grant_type=authorization_code, code, code_verifier. Returns { access_token, refresh_token, expires_in: 900, token_type: "Bearer" }',
        'B01-security-standards, B01-api-standards (Section 4.7 Authentication)'
      ),

      // Pattern 3: File Upload
      h2('5. Chunked File Upload'),
      ...buildPattern(
        '5.1 Pattern Definition',
        'Large file uploads fail on unstable networks. Single-request uploads block the UI and cannot resume after failure. Server memory spikes when buffering entire files.',
        'Split files into chunks (1-5 MB each) on the client. Upload each chunk with a multipart request including chunk index and upload session ID. The server reassembles chunks after all are received. Support resumable uploads by allowing clients to query which chunks are already uploaded.',
        'Specify the maximum file size, allowed MIME types, and chunk size in your spec.md. Cursor generates the correct client-side chunking logic and server-side reassembly. Always specify virus scanning as a post-upload step - AI often omits this.',
        'POST /api/v1/uploads/init returns { uploadId }. POST /api/v1/uploads/{uploadId}/chunks with chunk data. POST /api/v1/uploads/{uploadId}/complete triggers assembly.',
        'B01-api-standards, B01-security-standards'
      ),

      // Pattern 4: Notifications
      h2('6. Event-Driven Notifications'),
      ...buildPattern(
        '6.1 Pattern Definition',
        'Notification logic scattered across services leads to inconsistent delivery, missed notifications, and difficulty adding new channels (email, SMS, push, in-app).',
        'Implement a centralized notification service that consumes domain events from a message queue. Each event type maps to one or more notification templates. The service handles channel routing, template rendering, delivery, and retry logic. Users configure their notification preferences per channel.',
        'When specifying notifications in spec.md, define the event types, channels, and template variables. Cursor generates the event consumer, template engine, and delivery handlers. Specify retry policy explicitly - AI defaults to no retry.',
        'OrderPlaced event triggers: email to customer (order confirmation template), push to warehouse (new order template), in-app to support (order dashboard update).',
        'B01-observability-standards (for delivery tracking), B01-error-handling-standards (for retry logic)'
      ),

      // Pattern 5: Search
      h2('7. Full-Text Search'),
      ...buildPattern(
        '7.1 Pattern Definition',
        'SQL LIKE queries are slow on large datasets and cannot handle typos, synonyms, or relevance ranking. Users expect search-as-you-type with intelligent results.',
        'Use a dedicated search index (Elasticsearch, Meilisearch, or PostgreSQL full-text search for smaller datasets). Index documents asynchronously via events when source data changes. Implement query parsing to support filters, facets, and fuzzy matching. Return results with relevance scores.',
        'Specify the indexed fields, filterable attributes, and sortable attributes in your spec.md. Include the sync strategy (event-driven vs. scheduled). Cursor generates the indexing pipeline and search API. Always specify debounce timing for autocomplete - AI often skips this.',
        'GET /api/v1/search?q=wireless+headphones&category=electronics&priceMin=20&sort=relevance returns ranked results with highlights and facet counts.',
        'B01-api-standards (pagination for search results), B01-data-standards'
      ),

      // Pattern 6: Caching
      h2('8. Multi-Layer Caching'),
      ...buildPattern(
        '8.1 Pattern Definition',
        'Database queries for frequently accessed, slowly changing data waste resources and add latency. Naive caching leads to stale data and cache invalidation bugs.',
        'Implement a three-layer caching strategy: L1 (in-memory, per-instance, 60s TTL), L2 (distributed cache like Redis, 5-15 min TTL), L3 (CDN edge cache for static/semi-static content). Use cache-aside pattern: read from cache first, fall back to database, populate cache on miss. Invalidate on write using event-driven cache busting.',
        'Specify cacheable resources, TTLs per layer, and invalidation triggers in your spec.md. Cursor generates the cache-aside wrapper and invalidation handlers. Always specify cache key structure - AI generates inconsistent keys without guidance.',
        'User profile: L1 (60s) -> L2 Redis (5 min) -> Database. On profile update event, delete L2 key; L1 expires naturally. Cache key: "user:{userId}:profile".',
        'B01-api-standards (cache headers), B01-observability-standards (cache hit rate metrics)'
      ),

      h2('9. Pattern Selection Guide'),
      body('Use this decision matrix to determine which patterns apply to your feature spec.'),
      createTable(['If Your Feature...', 'Apply Pattern', 'Priority'], [
        ['Returns lists of items', 'Cursor Pagination', 'Must Have'],
        ['Requires user login', 'OAuth 2.0 Auth Flow', 'Must Have'],
        ['Accepts file uploads > 1 MB', 'Chunked File Upload', 'Must Have'],
        ['Sends emails, push, or in-app alerts', 'Event-Driven Notifications', 'Should Have'],
        ['Has a search bar or filtered list', 'Full-Text Search', 'Should Have'],
        ['Reads the same data frequently', 'Multi-Layer Caching', 'Should Have']
      ], [3500, 3200, 2660]),
      spacer(),

      h2('10. Related Documents'),
      createTable(['Document', 'Relationship'], [
        ['B01-api-standards', 'Standards that patterns must comply with'],
        ['B01-security-standards', 'Security requirements for auth and upload patterns'],
        ['B01-data-standards', 'Data standards for search indexing and caching'],
        ['B15-spec-anatomy', 'How to embed patterns in spec.md files'],
        ['B15-speckit-commands', 'SpecKit commands for pattern-based generation']
      ], [4680, 4680]),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/patterns/B03-domain-patterns.docx', buffer);
  console.log('Generated: content/patterns/B03-domain-patterns.docx');
}).catch(err => { console.error('Generation failed:', err); process.exit(1); });
