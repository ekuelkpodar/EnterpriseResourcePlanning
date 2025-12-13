# Platform & Extensibility Blueprint

This extends the ERP to a configurable platform with plugins, workflows, immutable ledgers, and enterprise-grade UX/ops.

## Configurability & extensibility
- Custom fields (typed, per-entity, required/optional, validation rules), tags, saved views.
- Custom statuses per module with configurable transitions; state machines enforce invariants.
- Plugin/hook system (before/after events): `beforePostInvoice`, `afterPostInvoice`, `beforeReceivePO`, etc.
- Domain packs: packaged plugins, fields, terminology, dashboards per industry (logistics, manufacturing, healthcare).
- Entity linking framework: generic relations table for cross-entity links (invoice↔shipment, PO↔project).

## Workflow engine
- Workflow definitions stored in DB: `entity_type`, conditions (amount/vendor/department), steps (roles/users).
- SLA timers + escalations (e.g., 48h → notify manager), override reasons, immutable workflow logs.
- Automation triggers: invoice issued → email + reminder + webhook; status change → Slack/email.

## Data model hardening
- Append-only `document_events`, `ledger_lines`, `inventory_ledger_lines`; posted docs immutable (reversal/credit note only).
- `external_refs(entity_type, entity_id, system, external_id)`; idempotency keys table for money/stock actions.
- Soft delete only for master data; uniqueness scoped by tenant+company; composite indexes (tenant_id, status, created_at).
- Partition-ready ledger tables (by month/company) in phase 2.

## Accounting upgrades
- Dimensions on journal lines: department_id, cost_center_id, project_id, location_id.
- Posting profiles per company mapping accounts (Revenue, AR, AP, Tax payable, Inventory asset, COGS, Cash/Bank).
- Fiscal periods with open/closed, posting locks, close workflow/checklist.

## Inventory upgrades
- Reservations + ATP: on_hand, reserved, available; policy-driven oversell.
- Costing: Weighted Average MVP; design for FIFO. Receipts update average cost; issues reduce at avg cost; COGS on shipment/invoice (policy).
- Optional lot/serial tracking per product; receipts capture, issues consume lots.
- Warehouse structure with bins/locations; cycle counts → variance → adjustment; putaway/picking in phase 2.
- Inventory ledger postings for every movement.

## Lifecycle invariants
- All status transitions validated via state machines.
- Post/pay/receive endpoints transactional, idempotent, optimistic-lock protected; prevent double posting/over-allocation.
- Posted/issued docs immutable; changes via reversals/credit notes only.

## UX/Operator productivity
- Global search across master data + docs; command palette with quick actions; keyboard shortcuts.
- Activity stream/timeline on every record (edits, approvals, emails, exports, attachments, payments, postings).
- Saved views + role-based dashboards (overdue invoices, POs pending approval, low stock); bulk actions with safeguards.
- Notification center, comments/mentions, templates (invoice/PO/email), localization-ready (currency/time zones), retention/backup guidance.

## Reporting
- Shared metrics layer (revenue, AR/AP aging, cash, inventory valuation, gross margin).
- Dashboards/reports reuse metrics; drill-down to documents → ledger lines; scheduled reports (email/Slack) in phase 2.
- Read-model strategy for heavy reports; caching for reference data.

## Security & governance
- MFA (TOTP) optional; session management (revoke sessions, device list, alerts).
- Field-level security for sensitive notes; immutable audit logs; break-glass actions require reason.
- Scoped access controls (RBAC + constraints by company/warehouse/department/ownership).

## Operations & integrations
- Observability: structured logs with request_id/tenant_id/user_id, metrics endpoint, tracing hooks (OTel-ready), healthz/readyz.
- Jobs/queues: retries, DLQ, job monitoring UI; outbox pattern for webhooks/events; webhook replay tools.
- Integrations: webhooks with replay, CSV imports (products/contacts/open AR/AP) with mapping and error rows, service accounts with scoped API keys and distinct audit identity.

## Testing & performance
- Invariant/property tests (ledger balances, payment allocation limits, receive limits, idempotency).
- E2E golden flows (O2C, P2P); CI migration + seed validation.
- Pagination/filtering everywhere; indexes; plan for ledger partitioning; caching for master data.

## Holistic prompt block (copy/paste)
“Holistic ERP Hardening Requirements

- Build as a configurable platform: custom fields, tags, saved views, and a plugin/hook system.
- Implement a workflow engine: condition-based approvals, SLA escalations, overrides with reasons, and immutable workflow logs.
- Use immutable event + ledger patterns: document_events, accounting ledger_lines, inventory ledger_lines; posted docs are immutable.
- Add posting profiles + accounting dimensions + fiscal periods with posting locks and close workflow.
- Inventory must support reservations/ATP, costing method (WAC MVP), optional lot/serial tracking, and inventory ledger postings.
- Enforce idempotency + optimistic locking on all post/pay/receive operations; all posting endpoints transactional.
- Add global search, command palette, record timelines, role dashboards, and bulk operations.
- Reporting uses a shared metrics layer with drill-down to source documents and ledger lines.
- Provide enterprise security: MFA optional, session controls, immutable audit logs, break-glass actions.
- Provide ops readiness: structured logs, metrics, tracing hooks, job queues, outbox pattern, webhook replay, admin tools.
- Provide integrations: webhooks, imports/exports, service accounts with scoped API keys.
- Provide testing: invariant/property tests + E2E golden flows + CI migration verification.”
