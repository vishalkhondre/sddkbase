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
  title: 'Observability Standards',
  description: 'Organization-level observability, logging, monitoring, tracing, and alerting standards for the Engineering Excellence Portal.',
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
            new TextRun({ text: 'B01-OBS-STD', font: 'Calibri', size: 16, color: SLATE_600 }),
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
        'B01-OBS-STD | Module 01: Organization-Level Standards',
        'Observability Standards',
        'Logging, monitoring, tracing, alerting, and SLO standards for production-grade systems'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the organization-level standards for observability across all production systems. It establishes consistent patterns for structured logging, distributed tracing, metrics collection, alerting, dashboards, health checks, and SLI/SLO definitions. All teams operating services in production must follow these standards to maintain system reliability, accelerate incident response, and provide data-driven insights into system behavior.'),

      // 2. Traditional vs AI-Accelerated
      h2('2. Traditional SDLC vs. AI-Accelerated SDD'),
      createTable(
        ['Aspect', 'Traditional Approach', 'SDD Approach'],
        [
          ['Logging', 'Ad-hoc log statements added during debugging; inconsistent formats', 'Structured JSON logging patterns defined in spec.md; AI generates compliant log calls'],
          ['Monitoring', 'Dashboards built reactively after incidents; tribal knowledge', 'Dashboard-as-code templates generated from spec; monitoring is a first-class deliverable'],
          ['Tracing', 'Added as an afterthought; incomplete trace propagation', 'OpenTelemetry instrumentation specified in spec; AI ensures trace context propagation'],
          ['Alerting', 'Noisy alerts with unclear ownership; alert fatigue', 'Alert definitions codified in constitution; AI validates thresholds against SLOs'],
          ['Incident Response', 'Manual log searching across multiple systems', 'Correlation IDs and structured metadata enable automated root cause analysis'],
          ['SLOs', 'Informal availability targets; no measurement', 'SLI/SLO definitions required in spec template; tracked via automated dashboards']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Principles
      h2('3. Principles'),
      bodyBold('P1 — Observe Everything: ', 'Every service, endpoint, and critical code path must emit telemetry signals (logs, metrics, traces). If it runs in production, it must be observable. Gaps in observability are treated as technical debt with the same severity as missing tests.'),
      bodyBold('P2 — Structured Logging: ', 'All log output must use structured JSON format with mandatory fields (timestamp, level, service, correlationId, message). Unstructured text logs are not permitted in production deployments. Structured logs enable automated parsing, indexing, and alerting.'),
      bodyBold('P3 — Distributed Tracing: ', 'Every request entering the system must carry a trace context (W3C Trace Context standard). All inter-service calls must propagate this context. Traces must capture latency, status, and service identity at every hop.'),
      bodyBold('P4 — Actionable Alerts: ', 'Every alert must have a clear owner, a runbook link, and a defined severity level. Alerts that fire without requiring action must be eliminated. Alert-to-noise ratio must exceed 80% actionability.'),
      bodyBold('P5 — Dashboards as Code: ', 'All dashboards must be version-controlled and reproducible from code. Dashboard definitions live alongside service code and are deployed through CI/CD. No manually-created dashboards in production monitoring systems.'),

      // 4. Standards
      h2('4. Standards'),

      h3('4.1 Structured JSON Logging Format'),
      body('All services must emit logs in structured JSON format. Every log entry must contain these mandatory fields:'),
      createTable(
        ['Field', 'Type', 'Required', 'Description'],
        [
          ['timestamp', 'string (ISO 8601)', 'Yes', 'UTC timestamp: 2026-03-27T10:30:00.123Z'],
          ['level', 'string', 'Yes', 'Log level: DEBUG, INFO, WARN, ERROR, FATAL'],
          ['service', 'string', 'Yes', 'Service name matching deployment identifier'],
          ['correlationId', 'string', 'Yes', 'Request correlation ID for cross-service tracing'],
          ['traceId', 'string', 'Yes', 'OpenTelemetry trace ID (32-char hex)'],
          ['spanId', 'string', 'Yes', 'OpenTelemetry span ID (16-char hex)'],
          ['message', 'string', 'Yes', 'Human-readable description of the event'],
          ['context', 'object', 'No', 'Structured key-value pairs with domain context'],
          ['error', 'object', 'Conditional', 'Error details (required when level is ERROR or FATAL)'],
          ['userId', 'string', 'No', 'Authenticated user identifier (never PII)'],
          ['duration_ms', 'number', 'No', 'Operation duration in milliseconds']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('{"timestamp":"2026-03-27T10:30:00.123Z","level":"INFO","service":"order-api","correlationId":"corr-abc123","traceId":"4bf92f3577b34da6a3ce929d0e0e4736","spanId":"00f067aa0ba902b7","message":"Order created","context":{"orderId":"ord-789","amount":149.99},"duration_ms":42}', 'Example Log Entry'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Log Levels and When to Use Each'),
      createTable(
        ['Level', 'When to Use', 'Production Default', 'Example'],
        [
          ['DEBUG', 'Detailed diagnostic info; variable values, flow tracing', 'Off (enable per-request via feature flag)', 'Parsed request body: {fields}'],
          ['INFO', 'Normal operations: request received, task completed, state changes', 'On', 'Order ord-789 created for user usr-456'],
          ['WARN', 'Unexpected but recoverable: retries, fallbacks, deprecated usage', 'On', 'Cache miss for user profile; falling back to database'],
          ['ERROR', 'Operation failed but service continues: unhandled exception, integration failure', 'On', 'Payment gateway returned 503; retry 2/3 scheduled'],
          ['FATAL', 'Service cannot continue: startup failure, data corruption, resource exhaustion', 'On', 'Database connection pool exhausted; shutting down']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.3 Correlation IDs Across Services'),
      body('Every inbound request must receive a correlation ID. If the incoming request includes an X-Correlation-ID header, the service must propagate it. If absent, the entry-point service must generate one.'),
      createTable(
        ['Rule', 'Standard', 'Rationale'],
        [
          ['Header name', 'X-Correlation-ID (primary), X-Request-ID (alias)', 'Industry standard; supported by API gateways and load balancers'],
          ['Format', 'UUID v4 or prefixed ID: corr-{uuid}', 'Prefixed IDs are easier to search in log aggregation tools'],
          ['Propagation', 'Every outbound HTTP call, message queue publish, and async job must include the correlation ID', 'Enables end-to-end request tracing across all service boundaries'],
          ['Logging', 'Every log entry must include correlationId field', 'Allows filtering all logs for a single user request across all services'],
          ['Response header', 'Return X-Correlation-ID in every HTTP response', 'Enables client-side correlation and support ticket debugging']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.4 Distributed Tracing with OpenTelemetry'),
      body('All services must implement distributed tracing using OpenTelemetry (OTel) as the instrumentation standard. Traces must be exported to the organization-standard trace backend.'),
      createTable(
        ['Requirement', 'Standard', 'Notes'],
        [
          ['SDK', 'OpenTelemetry SDK for your language runtime', 'Use auto-instrumentation where available; add manual spans for business logic'],
          ['Context propagation', 'W3C Trace Context (traceparent, tracestate headers)', 'Required for all HTTP and gRPC calls; use OTel propagators for message queues'],
          ['Span naming', '{HTTP_METHOD} {route_template} for HTTP spans', 'Use route templates not actual paths: GET /users/:id not GET /users/123'],
          ['Span attributes', 'Include service.name, http.status_code, db.system, error flag', 'Follow OTel semantic conventions for attribute naming'],
          ['Sampling', 'Head-based sampling at 10% default; 100% for errors', 'Configure via environment variable OTEL_TRACES_SAMPLER_ARG'],
          ['Export', 'OTLP/gRPC to collector; collector fans out to backend', 'Never send traces directly to backend from application code']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.5 Metrics Collection: RED and USE Methods'),
      body('Services must collect metrics using two complementary methods:'),
      createCallout('RED Method (for request-driven services): Rate (requests/sec), Errors (failed requests/sec), Duration (latency distribution). USE Method (for resource-driven systems): Utilization (% busy), Saturation (queue depth), Errors (error count).', 'Metrics Methods'),

      new Paragraph({ spacing: { after: 100 } }),
      createTable(
        ['Metric', 'Type', 'Labels', 'Description'],
        [
          ['http_requests_total', 'Counter', 'method, path, status', 'Total HTTP requests received'],
          ['http_request_duration_seconds', 'Histogram', 'method, path', 'Request latency distribution (buckets: 0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10)'],
          ['http_requests_in_flight', 'Gauge', 'method', 'Current number of in-flight requests'],
          ['db_query_duration_seconds', 'Histogram', 'operation, table', 'Database query latency distribution'],
          ['cache_hits_total', 'Counter', 'cache_name', 'Cache hit count'],
          ['cache_misses_total', 'Counter', 'cache_name', 'Cache miss count'],
          ['queue_depth', 'Gauge', 'queue_name', 'Current message queue depth'],
          ['process_cpu_seconds_total', 'Counter', 'n/a', 'Total CPU time consumed'],
          ['process_resident_memory_bytes', 'Gauge', 'n/a', 'Current memory usage']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.6 Alerting Thresholds and Escalation'),
      body('Alerts must be defined in code (alert-as-code) and reviewed during PR review. Every alert must meet these criteria:'),
      createTable(
        ['Criterion', 'Requirement', 'Example'],
        [
          ['Owner', 'Every alert must have a defined team owner', 'team: order-platform'],
          ['Severity', 'P1 (page immediately), P2 (page during business hours), P3 (ticket), P4 (dashboard only)', 'severity: P2'],
          ['Runbook', 'Every P1/P2 alert must link to a runbook', 'runbook: https://runbooks.internal/order-api/high-latency'],
          ['Threshold', 'Based on SLO burn rate, not arbitrary values', 'error_rate > 1% for 5 minutes (when SLO is 99.5%)'],
          ['Evaluation window', 'Minimum 5-minute evaluation window to prevent flapping', 'for: 5m'],
          ['Auto-resolve', 'Alerts must auto-resolve when condition clears', 'resolve_timeout: 10m'],
          ['Escalation', 'P1 alerts escalate to engineering manager after 15 minutes unacknowledged', 'escalate_after: 15m']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.7 Dashboard Requirements'),
      body('Every service must have a standard service dashboard containing these panels:'),
      createTable(
        ['Panel', 'Metrics Displayed', 'Time Range'],
        [
          ['Request Rate', 'http_requests_total rate by status code', 'Last 1 hour, 5-minute intervals'],
          ['Error Rate', 'http_requests_total{status=~"5.."} / http_requests_total', 'Last 1 hour, 1-minute intervals'],
          ['Latency (p50, p95, p99)', 'http_request_duration_seconds histogram quantiles', 'Last 1 hour, 5-minute intervals'],
          ['Saturation', 'CPU, memory, connection pool, queue depth', 'Last 1 hour, 5-minute intervals'],
          ['Dependencies', 'Upstream/downstream service latency and error rates', 'Last 1 hour, 5-minute intervals'],
          ['SLO Burn Rate', 'Error budget remaining and burn rate', 'Last 30 days, daily intervals']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Dashboards must be defined in Grafana JSON or equivalent dashboard-as-code format. Store dashboard definitions in the /dashboards directory of each service repository. Deploy dashboards via CI/CD pipeline.', 'Dashboard as Code'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.8 Health Check Endpoints'),
      body('Every service must expose health check endpoints following this specification:'),
      createTable(
        ['Endpoint', 'Purpose', 'Response', 'Used By'],
        [
          ['/health/live', 'Liveness probe: is the process running?', '200 OK with {"status":"UP"}', 'Kubernetes liveness probe'],
          ['/health/ready', 'Readiness probe: can it accept traffic?', '200 OK or 503 with dependency status', 'Kubernetes readiness probe; load balancer'],
          ['/health/startup', 'Startup probe: has initialization completed?', '200 OK when all startup tasks done', 'Kubernetes startup probe'],
          ['/metrics', 'Prometheus-format metrics endpoint', 'text/plain with Prometheus exposition format', 'Metrics scraper (Prometheus/OTel collector)']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('The /health/ready endpoint must check all critical dependencies (database, cache, message queue) and return 503 with details if any dependency is unhealthy. Never return 200 if the service cannot fulfill its core function.', 'Readiness Check Rule'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.9 SLI/SLO Definitions'),
      body('Every production service must define Service Level Indicators (SLIs) and Service Level Objectives (SLOs). These are documented in the service spec and tracked via automated dashboards.'),
      createTable(
        ['SLI Type', 'Definition', 'Typical SLO Target', 'Measurement Window'],
        [
          ['Availability', 'Proportion of successful requests (non-5xx) to total requests', '99.9% (3 nines)', '30-day rolling window'],
          ['Latency', 'Proportion of requests served within threshold', 'p99 < 500ms for 99% of requests', '30-day rolling window'],
          ['Throughput', 'Sustained requests per second without degradation', 'System-specific; documented per service', '1-hour peak window'],
          ['Error Rate', 'Proportion of requests returning errors', '< 0.1% error rate', '30-day rolling window'],
          ['Freshness', 'Data staleness for eventually consistent systems', 'Data updated within 60 seconds', 'Continuous']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      bodyBold('Error Budget Policy: ', 'When a service exhausts its error budget (SLO violation), the team must halt feature work and prioritize reliability improvements until the error budget is restored. This policy is enforced through the governance workflow.'),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.10 AI-Generated Code Observability'),
      body('Code generated by AI tools (Cursor, Copilot, SpecKit) must meet additional observability requirements:'),
      createTable(
        ['Requirement', 'Standard', 'Rationale'],
        [
          ['Log coverage', 'AI-generated functions must include entry/exit logging at INFO level', 'AI code is less familiar to teams; logging aids comprehension and debugging'],
          ['Error handling', 'Every try/catch in AI-generated code must log the error with full context', 'Prevents silent failures in code that developers did not write line-by-line'],
          ['Span creation', 'AI-generated service calls must create child spans with operation name', 'Ensures AI-generated integration code appears in distributed traces'],
          ['Metric emission', 'AI-generated endpoints must emit RED metrics', 'Prevents observability gaps in auto-generated API routes'],
          ['Review gate', 'PR review SOP requires observability checklist sign-off for AI-generated code', 'Human verification that AI did not skip instrumentation']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Examples
      h2('5. Good and Bad Examples'),
      h3('Logging'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Log format', '{"level":"ERROR","service":"order-api","correlationId":"corr-123","message":"Payment failed","error":{"code":"GATEWAY_TIMEOUT"}}', 'console.log("Payment failed for order " + orderId)', 'Structured JSON is parseable; string concatenation is not queryable'],
          ['Sensitive data', 'Log userId as usr-hash-abc; never log email or IP', 'logger.info("User logged in: john@example.com from 192.168.1.1")', 'PII in logs violates privacy regulations and creates compliance risk'],
          ['Log level', 'WARN for retry attempts; ERROR only when operation fails', 'logger.error("Retrying request...") on first retry', 'Misusing ERROR triggers false alerts and creates alert fatigue'],
          ['Context', '{"message":"Order created","context":{"orderId":"ord-789","items":3}}', 'logger.info("Order created")', 'Without context, logs are useless for debugging; always include business identifiers']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('Alerting'),
      createTable(
        ['Pattern', 'Good Example', 'Bad Example', 'Why'],
        [
          ['Threshold', 'Alert when error rate > 1% for 5 min (based on 99.5% SLO)', 'Alert when any single 500 error occurs', 'SLO-based thresholds prevent alert fatigue; single-event alerts are noise'],
          ['Runbook', 'Alert includes link to step-by-step investigation runbook', 'Alert says "Check the logs"', 'On-call engineers need actionable guidance, not vague instructions'],
          ['Ownership', 'Alert routes to order-platform team Slack channel and PagerDuty', 'Alert goes to #general channel', 'Unowned alerts are ignored; specific routing ensures accountability']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Quick Reference
      h2('6. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Logging', 'Structured JSON with mandatory fields', 'timestamp, level, service, correlationId, message required'],
          ['Log Levels', 'DEBUG/INFO/WARN/ERROR/FATAL', 'DEBUG off in prod; ERROR only for actual failures'],
          ['Correlation', 'X-Correlation-ID header on every request', 'Generate if missing; propagate always; return in response'],
          ['Tracing', 'OpenTelemetry with W3C Trace Context', 'Auto-instrument HTTP/gRPC; manual spans for business logic'],
          ['Metrics', 'RED method (Rate, Errors, Duration) for services', 'Prometheus-format; histogram for latency; counter for requests'],
          ['Alerting', 'SLO-based thresholds with owner and runbook', 'P1/P2 require runbook; 5-min minimum eval window'],
          ['Dashboards', 'Version-controlled dashboard-as-code', 'Request rate, error rate, latency, saturation, SLO burn rate'],
          ['Health checks', '/health/live, /health/ready, /health/startup', 'Ready probe checks all critical dependencies'],
          ['SLOs', 'Availability, latency, error rate per service', '30-day rolling window; error budget policy enforced'],
          ['AI code', 'Entry/exit logging, span creation, RED metrics', 'PR review checklist verifies observability in AI-generated code']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Enforcement
      h2('7. Enforcement'),
      body('Observability standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Linting Rules', 'Structured log format compliance, log level usage, no console.log in production code', 'Pre-commit hook and CI pipeline'],
          ['PR Review SOP', 'Observability checklist: logging, tracing, metrics, health checks present', 'Every PR; mandatory sign-off for AI-generated code'],
          ['CI Enforcement Gates', 'Health check endpoint existence, metrics endpoint responding, dashboard definition present', 'Merge gate; blocks on violation'],
          ['Spec Validation', '/specify validates that observability requirements are included in spec.md', 'During spec creation'],
          ['SLO Review', 'Monthly SLO compliance review; error budget tracking', 'Monthly governance meeting'],
          ['Incident Postmortem', 'Observability gaps identified during incidents flagged as action items', 'After every P1/P2 incident']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Non-compliance with these standards blocks merge via CI enforcement gates. Services deployed without health check endpoints or metrics endpoints will be flagged for immediate remediation. Deviations require a formal deviation request through the governance workflow (B02-deviation-workflow).', 'Enforcement Note'),
    ]
  }]
});

// Generate
Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/standards/B01-observability-standards.docx', buffer);
  console.log('Generated: content/standards/B01-observability-standards.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
