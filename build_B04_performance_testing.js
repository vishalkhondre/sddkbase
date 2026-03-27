const docx = require('docx');
const fs = require('fs');

const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, HeadingLevel, ShadingType,
  Header, Footer, TabStopPosition, TabStopType, PageNumber,
  NumberFormat
} = docx;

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

const PAGE_WIDTH = 9360;
const CELL_MARGINS = { top: 80, bottom: 80, left: 140, right: 140 };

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

function createAmberCallout(text, title) {
  const children = [];
  if (title) {
    children.push(new Paragraph({
      children: [new TextRun({ text: title, bold: true, font: 'Trebuchet MS', size: 22, color: AMBER })],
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
        shading: { fill: AMBER_LIGHT, type: ShadingType.CLEAR, color: AMBER_LIGHT },
        borders: {
          top: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          bottom: { style: BorderStyle.SINGLE, size: 4, color: AMBER },
          left: { style: BorderStyle.SINGLE, size: 20, color: AMBER },
          right: { style: BorderStyle.SINGLE, size: 4, color: AMBER }
        },
        margins: { top: 100, bottom: 100, left: 200, right: 200 },
        children
      })
    ]})]
  });
}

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

const doc = new Document({
  creator: 'Platform Engineering',
  title: 'Performance Testing Standards',
  description: 'Performance testing standards covering load testing, stress testing, benchmarking, performance budgets, Core Web Vitals, profiling, and regression detection.',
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
            new TextRun({ text: 'B04-PERF-TEST', font: 'Calibri', size: 16, color: SLATE_600 }),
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
            new TextRun({ text: 'v1.0 | Phase 2 | Module 04', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ text: '\tPage ', font: 'Calibri', size: 16, color: SLATE_600 }),
            new TextRun({ children: [PageNumber.CURRENT], font: 'Calibri', size: 16, color: SLATE_600 })
          ],
          tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }]
        })]
      })
    },
    children: [
      createCoverBlock(
        'B04-PERF-TEST | Module 04: Test Automation Layer',
        'Performance Testing Standards',
        'Load testing, stress testing, benchmarking, performance budgets, Core Web Vitals, profiling, and regression detection'
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 1. Overview
      h2('1. Overview'),
      body('This document defines the performance testing standards for all product teams. Performance is a feature, not an afterthought. Slow applications lose users, increase infrastructure costs, and degrade the overall product experience. These standards establish measurable performance budgets, required test types, tooling choices, and CI integration patterns.'),
      body('Performance testing must happen continuously, not just before releases. Every PR that touches performance-sensitive code paths must include benchmark results. Performance regressions must be detected and blocked before they reach production.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 2. Principles
      h2('2. Principles'),
      bodyBold('P1 — Measure First: ', 'Every performance claim must be backed by data. No optimization without measurement, no release without benchmarks.'),
      bodyBold('P2 — Budget-Driven: ', 'Performance budgets are hard limits, not guidelines. Exceeding a budget blocks the build just like a failing test.'),
      bodyBold('P3 — Production-Like Testing: ', 'Performance tests must run against environments that mirror production in infrastructure, data volume, and configuration. Testing against a laptop is not performance testing.'),
      bodyBold('P4 — Continuous Monitoring: ', 'Performance testing does not end at release. Production performance monitoring detects regressions that test environments cannot reproduce.'),
      bodyBold('P5 — Regression Prevention: ', 'Performance regressions are bugs. Treat them with the same urgency as functional regressions.'),

      new Paragraph({ spacing: { after: 200 } }),

      // 3. Test Types
      h2('3. Performance Test Types'),

      h3('3.1 Load Testing'),
      body('Load testing validates that the application performs acceptably under expected production traffic. It simulates realistic user patterns at expected concurrency levels.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Objective', 'Verify response times, throughput, and error rates meet SLAs under normal load'],
          ['Load profile', 'Simulate expected peak traffic (e.g., Monday morning, end-of-month processing)'],
          ['Duration', 'Minimum 30 minutes sustained load; 1 hour for mission-critical services'],
          ['Ramp-up', 'Gradual ramp-up over 5 minutes to avoid connection storms'],
          ['Success criteria', 'P95 response time within budget; error rate below 0.1%; zero timeouts'],
          ['Data volume', 'Test database must contain production-representative data volume (minimum 80% of prod)']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.2 Stress Testing'),
      body('Stress testing pushes the application beyond expected load to identify breaking points, degradation patterns, and recovery behavior.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Objective', 'Identify the breaking point and understand degradation behavior'],
          ['Load profile', '150%, 200%, 300% of expected peak traffic in stepped increases'],
          ['Duration', 'Hold each step for 10 minutes; observe recovery after load drops'],
          ['Success criteria', 'Graceful degradation (not crash); auto-recovery within 5 minutes of load reduction'],
          ['Monitoring', 'CPU, memory, disk I/O, network, connection pools, queue depth during test'],
          ['Frequency', 'Before every major release; quarterly for steady-state services']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.3 Soak Testing'),
      body('Soak testing (endurance testing) runs the application under sustained moderate load for extended periods to detect memory leaks, connection pool exhaustion, and other time-dependent issues.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Objective', 'Detect memory leaks, connection leaks, and time-dependent degradation'],
          ['Load profile', '70-80% of expected peak traffic'],
          ['Duration', 'Minimum 4 hours; 24 hours for mission-critical services'],
          ['Success criteria', 'No memory growth trend; stable response times; no resource exhaustion'],
          ['Monitoring', 'Heap usage trend, GC frequency, connection pool utilization over time'],
          ['Frequency', 'Before every major release']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('3.4 Spike Testing'),
      body('Spike testing validates application behavior under sudden, extreme load changes.'),
      createTable(
        ['Requirement', 'Standard'],
        [
          ['Objective', 'Verify the system handles sudden traffic spikes without data loss or crashes'],
          ['Load profile', 'Instant jump from baseline to 500% for 2-5 minutes, then back to baseline'],
          ['Success criteria', 'No data loss; no crashes; recovery to normal response times within 2 minutes'],
          ['Auto-scaling', 'Verify auto-scaling policies trigger correctly and scale-down is graceful'],
          ['Frequency', 'Before every major release; after infrastructure changes']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 4. Performance Budgets
      h2('4. Performance Budgets'),
      body('Performance budgets define the maximum acceptable values for key metrics. Exceeding any budget blocks the deployment pipeline.'),

      h3('4.1 API Performance Budgets'),
      createTable(
        ['Metric', 'Budget', 'Measurement'],
        [
          ['P50 response time', '200ms', 'Median response time across all endpoints'],
          ['P95 response time', '500ms', '95th percentile response time'],
          ['P99 response time', '1000ms', '99th percentile response time'],
          ['Error rate', '0.1%', 'Percentage of 5xx responses under normal load'],
          ['Throughput', 'Per SLA', 'Requests per second as defined in service SLA'],
          ['Time to first byte', '100ms', 'Server processing time before response starts']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      h3('4.2 Frontend Performance Budgets'),
      createTable(
        ['Metric', 'Budget', 'Measurement'],
        [
          ['JavaScript bundle size', '200KB gzipped', 'Total JS transferred on initial page load'],
          ['CSS bundle size', '50KB gzipped', 'Total CSS transferred on initial page load'],
          ['Image payload', '500KB', 'Total image weight on initial viewport'],
          ['Total page weight', '1MB', 'All resources transferred on initial page load'],
          ['Third-party scripts', '100KB gzipped', 'Total third-party JS'],
          ['Font payload', '100KB', 'Total web font weight (prefer system fonts)']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 5. Core Web Vitals
      h2('5. Core Web Vitals'),
      body('Core Web Vitals are Google metrics that measure real user experience. All user-facing web applications must meet these thresholds.'),

      createTable(
        ['Metric', 'Good', 'Needs Improvement', 'Poor', 'What It Measures'],
        [
          ['LCP (Largest Contentful Paint)', 'Under 2.5s', '2.5s - 4.0s', 'Over 4.0s', 'Loading performance: when the largest content element renders'],
          ['INP (Interaction to Next Paint)', 'Under 200ms', '200ms - 500ms', 'Over 500ms', 'Interactivity: responsiveness to user input'],
          ['CLS (Cumulative Layout Shift)', 'Under 0.1', '0.1 - 0.25', 'Over 0.25', 'Visual stability: how much the layout shifts during load'],
          ['FCP (First Contentful Paint)', 'Under 1.8s', '1.8s - 3.0s', 'Over 3.0s', 'Perceived speed: when first content appears'],
          ['TTFB (Time to First Byte)', 'Under 800ms', '800ms - 1.8s', 'Over 1.8s', 'Server responsiveness: time until first byte received']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('All user-facing pages must score "Good" on LCP, INP, and CLS as measured by Chrome UX Report (CrUX) data or Lighthouse CI. Pages scoring "Poor" on any Core Web Vital must not ship.', 'Core Web Vitals Gate'),

      new Paragraph({ spacing: { after: 200 } }),

      // 6. Profiling
      h2('6. Profiling Standards'),
      body('Profiling identifies specific code paths causing performance issues. It must be used for targeted optimization, not guesswork.'),

      createTable(
        ['Profiling Type', 'Tool', 'When to Use', 'Output'],
        [
          ['CPU profiling', 'Node.js --prof / Chrome DevTools', 'High CPU usage, slow functions', 'Flame graph showing hot code paths'],
          ['Memory profiling', 'Node.js --inspect / Chrome Heap Snapshot', 'Memory leaks, high GC pressure', 'Heap snapshot with allocation timeline'],
          ['Database profiling', 'pg_stat_statements / EXPLAIN ANALYZE', 'Slow queries, missing indexes', 'Query plan with cost breakdown'],
          ['Network profiling', 'Chrome Network tab / Wireshark', 'Slow API calls, excessive requests', 'Waterfall chart of request timing'],
          ['Bundle analysis', 'webpack-bundle-analyzer / source-map-explorer', 'Large JS bundles, dead code', 'Treemap of module sizes'],
          ['Rendering profiling', 'React DevTools Profiler / Chrome Performance', 'UI jank, excessive re-renders', 'Component render timeline']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createAmberCallout('Never optimize without profiling data. "I think this function is slow" is not a valid optimization justification. Profile first, identify the bottleneck, optimize the bottleneck, and measure the improvement.', 'Profile Before Optimizing'),

      new Paragraph({ spacing: { after: 200 } }),

      // 7. Regression Detection
      h2('7. Performance Regression Detection'),
      body('Performance regressions are changes that degrade performance metrics. They must be detected automatically in the CI pipeline before reaching production.'),

      createTable(
        ['Detection Method', 'What It Catches', 'Implementation'],
        [
          ['Benchmark comparison', 'Code-level performance changes', 'Run benchmarks on PR; compare against baseline from main branch'],
          ['Lighthouse CI', 'Frontend performance regressions', 'Run Lighthouse on every PR; fail if scores drop below threshold'],
          ['Bundle size check', 'JavaScript and CSS growth', 'Track bundle size in CI; alert on increases above 5KB'],
          ['API response time tracking', 'Backend latency regressions', 'Run load tests on PR environment; compare P95 to baseline'],
          ['Database query analysis', 'N+1 queries, missing indexes', 'Log query count and duration in tests; alert on increases'],
          ['Memory usage tracking', 'Memory leak introduction', 'Track heap size in CI tests; fail on growth trend']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Performance regression detection must be automated. Manual performance reviews miss regressions because humans cannot detect 50ms latency increases. Machines can.', 'Automation Required'),

      new Paragraph({ spacing: { after: 200 } }),

      // 8. Tool Selection
      h2('8. Tool Selection'),
      createTable(
        ['Category', 'Recommended Tool', 'Alternative', 'Notes'],
        [
          ['Load testing', 'k6', 'Artillery / Gatling', 'k6 for JavaScript scripting; Gatling for JVM teams'],
          ['Frontend performance', 'Lighthouse CI', 'WebPageTest', 'Lighthouse CI for automated PR checks'],
          ['APM', 'Datadog / New Relic', 'Grafana + Prometheus', 'Full-stack APM for production monitoring'],
          ['Bundle analysis', 'webpack-bundle-analyzer', 'source-map-explorer', 'Visual treemap of module sizes'],
          ['Database profiling', 'pg_stat_statements + EXPLAIN', 'Datadog DBM', 'Built-in Postgres; Datadog for dashboards'],
          ['Synthetic monitoring', 'Datadog Synthetics', 'Checkly / Pingdom', 'Ongoing production performance monitoring'],
          ['Benchmarking', 'Benchmark.js / Vitest bench', 'hyperfine (CLI)', 'Microbenchmarks for critical code paths'],
          ['Core Web Vitals', 'Chrome UX Report (CrUX)', 'web-vitals library', 'Real user data from Chrome']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 9. CI Integration
      h2('9. CI Integration'),
      body('Performance tests integrate into the CI/CD pipeline at multiple stages:'),

      createTable(
        ['Pipeline Stage', 'Performance Check', 'Timeout', 'Failure Action'],
        [
          ['PR Build', 'Lighthouse CI + bundle size check + benchmark comparison', '5 minutes', 'Block merge if regression detected'],
          ['Staging Deploy', 'Load test (30 min) + API response time validation', '35 minutes', 'Block promotion to production'],
          ['Pre-Release', 'Stress test + soak test + spike test', '2 hours', 'Block release; requires manual sign-off to override'],
          ['Post-Deploy', 'Synthetic monitoring + Core Web Vitals tracking', 'Continuous', 'Alert on degradation; auto-rollback if SLA breached'],
          ['Weekly', 'Full performance regression suite + trend analysis', '4 hours', 'Generate performance report; flag degradation trends']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 10. Quick Reference
      h2('10. Quick Reference'),
      createTable(
        ['Area', 'Standard', 'Key Rule'],
        [
          ['Load testing', 'Sustained 30min at expected peak', 'P95 under 500ms; error rate under 0.1%'],
          ['Stress testing', 'Up to 300% of peak', 'Graceful degradation; auto-recovery within 5min'],
          ['API budgets', 'P50: 200ms, P95: 500ms, P99: 1000ms', 'Budgets are hard limits, not guidelines'],
          ['Frontend budgets', 'JS: 200KB, CSS: 50KB, Total: 1MB gzipped', 'Bundle size tracked in CI'],
          ['Core Web Vitals', 'LCP <2.5s, INP <200ms, CLS <0.1', 'All pages must score Good'],
          ['Profiling', 'Profile before optimizing', 'No optimization without data'],
          ['Regression detection', 'Automated in CI pipeline', 'Compare against main branch baseline'],
          ['Tool chain', 'k6 + Lighthouse CI + Datadog', 'Standardized across all teams']
        ]
      ),

      new Paragraph({ spacing: { after: 200 } }),

      // 11. Enforcement
      h2('11. Enforcement'),
      body('Performance testing standards are enforced through multiple mechanisms:'),
      createTable(
        ['Mechanism', 'What It Checks', 'When'],
        [
          ['Lighthouse CI Gate', 'Frontend performance scores and Core Web Vitals', 'Every PR'],
          ['Bundle Size Gate', 'JavaScript and CSS bundle size limits', 'Every PR'],
          ['Load Test Gate', 'API response time and throughput SLAs', 'Staging deploy'],
          ['APM Alerts', 'Production performance degradation', 'Continuous'],
          ['PR Review SOP', 'Performance test plan included for perf-sensitive changes', 'Every PR touching perf-sensitive code'],
          ['Quarterly Review', 'Performance trend analysis and budget adjustment', 'Quarterly']
        ]
      ),

      new Paragraph({ spacing: { after: 100 } }),
      createCallout('Performance budget violations block deployment. Deviations require engineering manager approval and a formal deviation request through the governance workflow (B02-deviation-workflow). Budget adjustments must be approved in the quarterly performance review.', 'Enforcement Note'),
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync('content/testing/B04-performance-testing.docx', buffer);
  console.log('Generated: content/testing/B04-performance-testing.docx');
}).catch(err => {
  console.error('Generation failed:', err);
  process.exit(1);
});
