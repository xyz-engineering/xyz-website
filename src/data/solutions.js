export const solutions = [
  {
    code: "ERP",
    slug: "erp",
    name: "Enterprise Resource Planning",
    short:
      "One system of record for finance, inventory, procurement and HR — replacing the spreadsheet sprawl that grows with every new department.",
    long:
      "Most companies run on a patchwork of spreadsheets, legacy tools and tribal knowledge. We build ERP platforms shaped around how Ethiopian businesses actually operate: finance closes the books in days, not weeks; operations sees stock levels across branches in real time; procurement stops chasing approvals over email — with the Ethiopian calendar and fiscal year handled natively, not as an afterthought.",
    capabilities: [
      "General ledger, AP/AR and multi-entity consolidation in birr and foreign currency",
      "Ethiopian and Gregorian calendars side by side, with the Hamle–Sene fiscal year built in",
      "Inventory, warehousing and procurement with approval workflows",
      "Payroll with Ethiopian income tax and pension rules, plus reporting your auditors and the Ministry of Revenues will accept",
    ],
  },
  {
    code: "LOS",
    slug: "loan-origination",
    name: "Loan Origination for Banks",
    short:
      "The full lending pipeline — application, KYC, credit decisioning, approval and disbursal — in one auditable flow.",
    long:
      "Lending is a workflow problem wearing a risk problem's clothes. Our loan origination systems take a borrower from first application to disbursal with every decision logged, every document versioned, and credit scoring — rules-based or ML-driven — wired directly into underwriting. Built for the way Ethiopian banks and MFIs lend, and for the directives the NBE examines against.",
    capabilities: [
      "Digital intake with document collection, KYC/AML checks and Fayda national ID verification",
      "Configurable credit scoring: rule engines or ML models with full explainability",
      "Maker-checker approval chains matched to your credit policy and NBE directives",
      "Disbursal, core-banking integration (T24, Flexcube and others) and a complete audit trail",
    ],
  },
  {
    code: "PAY",
    slug: "payments",
    name: "Payments & Reconciliation",
    short:
      "Collections, disbursements and the unglamorous work of making the numbers match — automatically.",
    long:
      "Every business that moves money spends too many hours proving it moved correctly. We build payment orchestration and reconciliation engines for Ethiopia's rails — Telebirr, CBE Birr, M-PESA, EthSwitch and bank transfers — matching transactions across channels, banks and ledgers, and surfacing only the exceptions that need a human.",
    capabilities: [
      "Orchestration across Telebirr, CBE Birr, M-PESA, EthSwitch and bank channels, with retry and failover logic",
      "Automated three-way reconciliation across channel, bank statement and ledger",
      "Exception queues with assignment, notes and resolution tracking",
      "Settlement reports and finance-ready exports",
    ],
  },
  {
    code: "BI",
    slug: "analytics",
    name: "Analytics & Reporting",
    short:
      "Pipelines and dashboards that turn operational data into decisions — without a six-month data-warehouse project.",
    long:
      "The data usually exists; it's just trapped in five systems that don't talk. We build the pipelines, models and dashboards that put a live picture of the business in front of the people running it — from portfolio risk views for lenders to margin analysis for operators.",
    capabilities: [
      "Data pipelines from your operational systems into one queryable store",
      "Executive dashboards with drill-down to transaction level",
      "Scheduled NBE regulatory returns and board reporting, generated from live data",
      "Anomaly alerts on the metrics that matter",
    ],
  },
  {
    code: "INT",
    slug: "integrations",
    name: "Systems Integration",
    short:
      "APIs, middleware and data bridges that make your existing systems behave like one system.",
    long:
      "Sometimes the right answer isn't a new platform — it's making the ones you have cooperate. We design and build the integration layer: APIs, event streams and sync jobs that move data reliably between core banking, CRMs, ERPs and everything in between.",
    capabilities: [
      "REST and event-driven APIs with versioning and documentation",
      "Connectors for core banking, Telebirr, EthSwitch, Fayda ID and third-party services",
      "Idempotent sync jobs with monitoring and replay",
      "Legacy system wrappers that buy you time to migrate",
    ],
  },
  {
    code: "CUS",
    slug: "custom",
    name: "Custom Platforms",
    short:
      "The system that doesn't exist yet — designed, built and run for the workflow that makes your business yours.",
    long:
      "Some workflows are the business: the thing you do differently that off-the-shelf software will never model. We scope it with your team, design it around your operators, and ship it in increments you can use from the first month.",
    capabilities: [
      "Product discovery and workflow mapping with your operators",
      "Incremental delivery — usable software every few weeks",
      "Cloud infrastructure, security review and observability included",
      "Handover or long-term run-and-improve, your choice",
    ],
  },
];

export const steps = [
  {
    n: "01",
    title: "Discover",
    body: "We sit with the people who do the work. Two weeks in, we hand you a scoped plan with a fixed first milestone — not a vague estimate.",
  },
  {
    n: "02",
    title: "Design",
    body: "Workflows, data model and interfaces on paper before code. You approve exactly what gets built, screen by screen.",
  },
  {
    n: "03",
    title: "Build",
    body: "Short cycles, working software every few weeks. You test on real data early, so surprises show up when they're cheap to fix.",
  },
  {
    n: "04",
    title: "Run",
    body: "We deploy it, monitor it and improve it. SLAs, on-call and a roadmap — or a clean handover to your team when you're ready.",
  },
];
