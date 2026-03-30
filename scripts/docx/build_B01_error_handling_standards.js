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
  title: 'Error Handling Standards',
  description: 'Organization-level error handling, resilience, and fault tolerance standards for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-ERR-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-ERR-STD | Module 01: Organization-Level Standards',
        'Error Handling Standards',
        'Error categorization, resilience patterns, circuit breakers, and fault tolerance standards for the enterprise'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for error handling across all applications and services. It establishes consistent patterns for error categorization, error codes, retry logic, circuit breakers, fallback strategies, user-facing messages, developer diagnostics, error boundaries, global handlers, error reporting, and AI-generated code error review. All teams must follow these standards to build resilient, debuggable, and user-friendly systems.'),

      // 2. Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Error taxonomy', 'Each team invents its own error codes and categories', 'Centralized error taxonomy codified in constitution; AI references it during /specify'],
          ['Retry logic', 'Copy-pasted retry loops with hardcoded delays', 'Retry patterns defined in spec templates; AI generates compliant retry config from spec'],
          ['Circuit breakers', 'Adopted ad-hoc, often missing in critical paths', 'Circuit breaker requirements checked by CI gates; spec must declare failure modes'],
          ['Error messages', 'Developer-facing messages leaked to users; inconsistent UX', 'User-facing vs developer-facing separation enforced in code review SOP'],
          ['Error monitoring', 'Logs scattered across services; manual triage', 'Structured error envelopes with correlation IDs; AI-assisted root cause analysis'],
          ['AI code review', 'Not applicable', 'PR review 4-Lens framework checks error handling completeness automatically']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Fail Fast: ', 'Detect errors at the earliest possible point and surface them immediately. Do not let invalid state propagate through the system. Validate inputs at system boundaries before processing begins.'),
      bodyBold('P2 — User-Friendly Messages: ', 'Error messages shown to end users must be clear, actionable, and free of technical jargon. Never expose stack traces, internal error codes, or system architecture details to users. Always tell users what they can do next.'),
      bodyBold('P3 — Error Categorization: ', 'Every error must belong to a defined category (client, server, infrastructure, external) and carry a machine-readable error code. This enables automated routing, alerting, and trend analysis.'),
      bodyBold('P4 — Graceful Degradation: ', 'When a dependency fails, the system must degrade gracefully rather than crash entirely. Provide fallback responses, cached data, or reduced functionality rather than a total outage.'),
      bodyBold('P5 — Observable Failures: ', 'Every error must be logged with sufficient context for diagnosis: correlation ID, timestamp, error code, affected operation, and relevant input parameters (scrubbed of PII). Errors must flow to centralized monitoring and alerting.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Error Categorization Taxonomy'),
      body('All errors must be classified into one of four top-level categories. Each category drives different retry behavior, alerting rules, and user messaging:'),
      createTable(
        ['Category', 'Code Prefix', 'Description', 'Retry?'],
        [
          ['Client Error', 'CLIENT_*', 'Invalid input, authentication failure, or forbidden access. The client must fix the request before retrying.', 'No'],
          ['Server Error', 'SERVER_*', 'Internal application logic failure (null reference, assertion violation, data corruption). Requires developer investigation.', 'No'],
          ['Infrastructure Error', 'INFRA_*', 'Database timeout, message queue unavailability, disk full, DNS failure. Transient; retry with backoff is appropriate.', 'Yes'],
          ['External Error', 'EXT_*', 'Third-party API failure, payment gateway timeout, partner service outage. Transient; retry and circuit-break.', 'Yes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Error Codes Registry'),
      body('Every application must maintain a typed error codes registry. Error codes must follow this format:'),
      createCallout('{CATEGORY}_{DOMAIN}_{SPECIFIC}\n\nExamples:\nCLIENT_AUTH_TOKEN_EXPIRED\nSERVER_ORDER_CALCULATION_OVERFLOW\nINFRA_DB_CONNECTION_TIMEOUT\nEXT_PAYMENT_GATEWAY_UNAVAILABLE', 'Error Code Format'),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Format', 'UPPER_SNAKE_CASE with category prefix', 'Machine-parseable; enables automated routing and alerting'],
          ['Registry', 'Maintain an error-codes.ts/json file per service', 'Single source of truth; prevents duplicate or conflicting codes'],
          ['Uniqueness', 'Error codes must be globally unique within a service', 'Eliminates ambiguity during incident triage'],
          ['Documentation', 'Each code must include a description and suggested resolution', 'Speeds up debugging for on-call engineers'],
          ['Deprecation', 'Retired codes must never be reused; mark them deprecated in the registry', 'Historical log entries remain interpretable']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Retry Patterns with Exponential Backoff'),
      body('Transient errors (INFRA_* and EXT_*) must be retried using exponential backoff with jitter. Fixed-interval retries and unbounded retries are prohibited.'),
      createTable(
        ['Parameter', 'Default', 'Range', 'Description'],
        [
          ['Initial delay', '200ms', '100ms - 1s', 'Wait time before the first retry attempt'],
          ['Multiplier', '2x', '1.5x - 3x', 'Factor by which delay increases on each retry'],
          ['Max delay', '30s', '10s - 60s', 'Upper bound on delay between retries'],
          ['Max retries', '3', '1 - 5', 'Maximum number of retry attempts before failing'],
          ['Jitter', 'Full jitter', 'Full or decorrelated', 'Randomization to prevent thundering herd']
        ]
      ),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Formula: delay = min(maxDelay, initialDelay * multiplier^attempt) * random(0.5, 1.0)\n\nExample sequence: 200ms, 400ms, 800ms (then fail)\n\nNever retry client errors (4xx). Never retry without a max retry count. Never retry non-idempotent operations without idempotency keys.', 'Backoff Formula'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Circuit Breaker Pattern'),
      body('Services calling external dependencies must implement circuit breakers to prevent cascade failures. The circuit breaker has three states:'),
      createTable(
        ['State', 'Behavior', 'Transition Trigger'],
        [
          ['Closed', 'Requests pass through normally. Failures are counted against the threshold.', 'Failure count exceeds threshold within the window.'],
          ['Open', 'Requests are immediately rejected with a fallback response. No calls reach the dependency.', 'Reset timer expires; transitions to Half-Open.'],
          ['Half-Open', 'A limited number of probe requests are sent to test recovery. Success resets to Closed; failure returns to Open.', 'Probe succeeds: go Closed. Probe fails: go Open.']
        ]
      ),
      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Parameter', 'Default', 'Description'],
        [
          ['Failure threshold', '5 failures in 60s', 'Number of failures within the time window that trips the breaker'],
          ['Reset timeout', '30s', 'How long the breaker stays Open before trying Half-Open'],
          ['Probe count', '1', 'Number of requests allowed in Half-Open state'],
          ['Monitored exceptions', 'Timeouts, 5xx, connection refused', 'Which error types count toward the failure threshold']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Fallback Strategies'),
      body('When a dependency is unavailable and the circuit breaker is open, the system must provide a fallback rather than returning a raw error:'),
      createTable(
        ['Strategy', 'When to Use', 'Example'],
        [
          ['Cached response', 'Data that changes infrequently; stale data is acceptable', 'Product catalog returns cached version when catalog service is down'],
          ['Default value', 'Feature flags, configuration, non-critical data', 'Feature flag service down: return default (disabled) state'],
          ['Degraded mode', 'Non-essential features that can be removed without breaking core UX', 'Recommendation engine down: show "Popular items" instead of personalized picks'],
          ['Queue for retry', 'Write operations that can be deferred', 'Email sending: queue the message and process when service recovers'],
          ['Honest error', 'Core functionality where no substitute exists', 'Payment processing: tell the user to try again later']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 User-Facing Error Messages'),
      body('Error messages presented to end users must follow these rules:'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['No jargon', 'Use plain language. No HTTP codes, stack traces, or internal identifiers in user-visible text.', 'Users cannot act on technical details they do not understand.'],
          ['Actionable', 'Tell the user what to do next: "Check your email address and try again."', 'Reduces support tickets by helping users self-resolve.'],
          ['Specific', 'Name the field or action that failed: "Your password must be at least 8 characters."', 'Vague messages like "An error occurred" create frustration.'],
          ['Consistent tone', 'Use the product voice guide. Never blame the user.', 'Maintains brand trust during failure moments.'],
          ['Correlation ID', 'Include a support reference code: "If this continues, contact support with code ERR-X7K2."', 'Enables support to trace the issue without exposing internals.']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 Developer-Facing Error Details'),
      body('Internal error logs and developer-facing responses (non-production, debug mode) must include rich diagnostic context:'),
      createCallout('{\n  "error": {\n    "code": "INFRA_DB_CONNECTION_TIMEOUT",\n    "message": "Database connection timed out after 5000ms",\n    "category": "infrastructure",\n    "correlationId": "req-abc123-def456",\n    "timestamp": "2026-03-27T10:30:00Z",\n    "service": "order-service",\n    "operation": "createOrder",\n    "context": {\n      "database": "orders-primary",\n      "timeoutMs": 5000,\n      "retryAttempt": 3\n    },\n    "stack": "TimeoutError: Connection timed out..."\n  }\n}', 'Developer Error Envelope'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Error Boundary Patterns for UI'),
      body('Frontend applications must implement error boundaries at multiple levels to prevent a single component failure from crashing the entire page:'),
      createTable(
        ['Level', 'Boundary Scope', 'Fallback Behavior'],
        [
          ['Application', 'Wraps the entire app', 'Show a full-page error screen with retry button and support link'],
          ['Route/Page', 'Wraps each route or page', 'Show a page-level error with navigation still functional'],
          ['Feature', 'Wraps individual features (sidebar, widget, chart)', 'Hide the failed feature or show a placeholder; rest of page works'],
          ['Component', 'Wraps data-fetching components', 'Show inline error message with retry; adjacent components unaffected']
        ]
      ),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Rule: Every data-fetching boundary must implement loading, error, and empty states. Never leave a component in an undefined state after a fetch failure.', 'UI Error Boundary Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 Global Error Handler Requirements'),
      body('Every application must register a global error handler that catches unhandled exceptions and unhandled promise rejections:'),
      createTable(
        ['Requirement', 'Standard', 'Rationale'],
        [
          ['Catch unhandled exceptions', 'Register process.on("uncaughtException") / window.onerror', 'Prevents silent failures that corrupt state'],
          ['Catch unhandled rejections', 'Register process.on("unhandledRejection") / window.onunhandledrejection', 'Async errors must not disappear silently'],
          ['Log with context', 'Log error code, message, stack, correlation ID, and timestamp', 'Structured logs enable automated triage'],
          ['Alert on threshold', 'Trigger alert when unhandled errors exceed 5 per minute', 'Spikes in unhandled errors signal deployment issues'],
          ['Graceful shutdown', 'On fatal errors: log, flush metrics, close connections, exit with non-zero code', 'Clean shutdown prevents data corruption and enables orchestrator restart']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 Error Reporting and Aggregation'),
      body('All error events must flow to a centralized error tracking system with these requirements:'),
      createTable(
        ['Requirement', 'Standard', 'Details'],
        [
          ['Structured format', 'JSON with code, category, service, operation, correlationId', 'Enables automated grouping and trend analysis'],
          ['Deduplication', 'Group errors by code + service + stack fingerprint', 'Prevents alert fatigue from the same error firing thousands of times'],
          ['Severity mapping', 'Map error categories to severity levels (P1-P4)', 'CLIENT_* = P4, SERVER_* = P2, INFRA_* = P1, EXT_* = P3'],
          ['Alerting rules', 'P1/P2 page on-call immediately; P3/P4 batch into daily digest', 'Ensures critical issues get immediate attention without alert noise'],
          ['Retention', 'Keep raw error events for 30 days; keep aggregates for 1 year', 'Supports incident analysis and trend reporting'],
          ['PII scrubbing', 'Remove passwords, tokens, SSNs, emails from error payloads before storage', 'Compliance with data protection regulations']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.11 AI-Generated Code Error Handling Review'),
      body('AI-generated code (via Cursor, Copilot, or similar tools) requires additional error handling scrutiny during PR review:'),
      createTable(
        ['Check', 'What to Look For', 'Common AI Failure Mode'],
        [
          ['Empty catch blocks', 'Catch blocks that swallow errors silently', 'AI often generates catch {} or catch(e) {} with no logging or re-throw'],
          ['Generic catches', 'Catching Exception/Error instead of specific types', 'AI defaults to broad catches that mask different failure modes'],
          ['Missing retries', 'Network calls without retry logic', 'AI generates single-attempt HTTP calls for external services'],
          ['No circuit breakers', 'Dependency calls without circuit breaker wrapping', 'AI does not add resilience patterns unless explicitly prompted'],
          ['User-facing leaks', 'Stack traces or internal codes in API responses', 'AI returns raw error.message which may contain system details'],
          ['Missing validation', 'Input processing without boundary validation', 'AI trusts input shapes; skips null checks and type guards'],
          ['No timeout', 'HTTP/DB calls without explicit timeout configuration', 'AI uses library defaults which may be infinite or too long'],
          ['Inconsistent codes', 'Error codes that do not match the registry', 'AI invents plausible-sounding codes that are not registered']
        ]
      ),
      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Every PR containing AI-generated code must pass the error handling checklist above as part of the 4-Lens review (B08-sop-pr-review-ai, Lens 3: Reliability).', 'AI Code Review Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Good and Bad Examples
      h2('5. Good and Bad Examples'),
      h3('Error Response Design'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Error codes', 'CLIENT_AUTH_TOKEN_EXPIRED', 'Error 401 or ERR_001', 'Descriptive codes are self-documenting and routable'],
          ['User message', '"Your session has expired. Please sign in again."', '"Error: JWT token validation failed at auth.verify()"', 'Users need actionable guidance, not stack traces'],
          ['Retry logic', 'Exponential backoff: 200ms, 400ms, 800ms with jitter', 'retry every 1s, 10 times', 'Fixed intervals cause thundering herd; too many retries waste resources'],
          ['Circuit breaker', 'Open after 5 failures in 60s; half-open probe after 30s', 'No circuit breaker; keep retrying indefinitely', 'Unbounded retries cascade failures to upstream services'],
          ['Error boundary', 'Feature-level boundary hides broken widget; page still works', 'Single app-level try/catch; entire page crashes on any error', 'Granular boundaries isolate failures to the smallest blast radius'],
          ['Catch block', 'catch (TimeoutError e) { log(e); return fallback(); }', 'catch (e) { /* ignore */ }', 'Silent catches hide bugs; specific catches enable targeted handling']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Error taxonomy', '4 categories: Client, Server, Infrastructure, External', 'Category determines retry behavior and alert severity'],
          ['Error codes', 'CATEGORY_DOMAIN_SPECIFIC in UPPER_SNAKE_CASE', 'Maintain a typed registry per service; codes must be unique'],
          ['Retry pattern', 'Exponential backoff with jitter; max 3 retries', 'Never retry client errors; never retry without a max count'],
          ['Circuit breaker', 'Closed / Open / Half-Open states', 'Trip after 5 failures in 60s; probe after 30s reset'],
          ['Fallbacks', 'Cache, default, degrade, queue, or honest error', 'Always provide a fallback when circuit is open'],
          ['User messages', 'Plain language, actionable, include support reference code', 'Never expose stack traces, internal codes, or system details'],
          ['Developer logs', 'Code, category, correlationId, service, operation, context', 'Scrub PII before logging; structured JSON format'],
          ['UI boundaries', 'App > Route > Feature > Component boundaries', 'Every data-fetch must handle loading, error, and empty states'],
          ['Global handler', 'Catch uncaught exceptions and unhandled rejections', 'Log, alert on threshold, graceful shutdown on fatal'],
          ['AI code review', '8-point error handling checklist for AI-generated code', 'Check for empty catches, missing retries, user-facing leaks'],
          ['Monitoring', 'Centralized error tracking with dedup and severity mapping', 'P1/P2 page immediately; P3/P4 daily digest']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('Error handling standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Static Analysis', 'Empty catch blocks, generic catches, missing error boundaries', 'Pre-commit hook and CI pipeline'],
          ['PR Review SOP', 'Error handling completeness, retry/circuit breaker presence, user message quality', 'Every PR (Lens 3: Reliability in 4-Lens framework)'],
          ['Error Code Linting', 'Error codes match registry; no unregistered codes in codebase', 'CI pipeline on every PR'],
          ['CI Enforcement Gates', 'Global error handler registration, timeout configuration, PII scrubbing', 'Merge gate — blocks on violation'],
          ['Spec Validation', '/specify validates that specs declare failure modes and fallback strategies', 'During spec creation'],
          ['Runtime Monitoring', 'Unhandled error rate, circuit breaker trip frequency, retry exhaustion rate', 'Continuous — alerts on threshold breach']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these standards blocks merge via CI enforcement gates. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-error-handling-standards.docx', buffer);
  console.log('Generated: content/standards/B01-error-handling-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
