# ERP Hardening & Enterprise Features

This document captures the upgraded scope to make the ERP production-grade for complex operators.

## Company structure
- Multi-company inside a tenant (legal entities), with branches/locations, departments/cost centers.
- Separate numbering sequences per company/location and document type (reserved on issue/sent only).
- Company-level tax rules; design for intercompany AR/AP and eliminations (phase 2).

## Workflow, approvals, automation
- Workflow rules per entity (PO, invoice, bill, journal entry) with conditions and role-based steps.
- Automation triggers: status change → Slack/email; invoice issued → payment reminders; low stock → purchase suggestion.
- SLA/escalations for overdue approvals; dashboard widget “Approvals waiting on you”.
- Attachments on all documents linked to audit and approvals.

## Access controls
- RBAC plus scoped/ABAC constraints: company_id, warehouse_id, department_id, record ownership.
- Row-level policies (e.g., sales reps see only their customers).
- Permission constraints (max discount %, max invoice amount without approval).

## Accounting realism
- Dimensions on journal lines: cost_center_id, department_id, project_id.
- Posting profiles define accounts for revenue/AR/tax/COGS/inventory/AP/cash; company chooses profile.
- Fiscal periods with open/closed state; prevent posting to closed periods; closing run locks period.

## Inventory upgrades
- Reservations and available-to-promise on sales orders; prevent oversell unless allowed.
- Costing method MVP: weighted average (design for FIFO/LIFO/standard later).
- Optional lot/serial tracking; receipts require capture, issues require selection.
- Warehouse layout with locations/bins; putaway/picking lists in phase 2.

## Cross-cutting data patterns
- document_events for status changes/actions (distinct from audit log).
- Generic notes, tags, and custom_fields framework per entity; typed value storage.
- integrations/external_refs to link internal records to external systems (QuickBooks, Stripe, etc.).

## Search and UX
- Global search across customers/vendors/products/invoices/POs/bills.
- Command palette for navigation/actions (“Create invoice”, “Jump to customer”, “Post journal entry”).
- Activity stream/timeline per record (edits, approvals, emails, exports, uploads, payments).
- Saved views/filters; exports respect filters/columns/sort.

## Reporting
- Semantic metrics layer (revenue, gross margin, AR/AP aging, inventory valuation).
- Dashboards/reports reuse metrics; scheduled reports in phase 2 (email/Slack).

## Reliability and safety
- Idempotency keys and optimistic locking on money/stock actions; prevent double posting.
- Strict DB transactions for post/issue/pay/receive; ledger writes atomic with status changes.
- Concurrency-safe allocations (payment allocation cannot exceed remaining; receiving cannot exceed PO unless allowed).

## Security
- Optional MFA (TOTP) with backup codes; session invalidation.
- Admin audit trail immutable; “break glass” actions logged with reason.
- Field-level encryption for sensitive fields; secrets management (12-factor).

## Observability and ops
- Structured logs with request_id, user_id, tenant_id; healthz/readyz endpoints.
- Metrics endpoint (Prometheus-friendly); tracing hooks (OpenTelemetry-ready).
- Background job dashboard; SLO widgets (failed jobs, posting failures, sync failures).

## Integration surface
- Webhooks (invoice.issued, payment.created, po.approved, etc.) with at-least-once delivery and replay.
- CSV import for products/contacts; migration assistant for legacy data.
- Public API hygiene: versioning, consistent pagination, audit headers, API keys for service accounts.

## Domain configuration
- Domain packs control enabled modules, extra fields, terminology, default dashboards/reports (e.g., Logistics, Healthcare).

## AI copilot (guardrailed)
- Natural language search (“show overdue invoices over $5k”).
- Assisted data entry (parse vendor bills) and GL coding suggestions.
- Anomaly detection (duplicate invoices, unusual spend) and “Explain this number”.
- All AI actions reviewable, reversible, and logged.

## Acceptance tests to add
- Double posting attempt returns safe error; no duplicate ledger lines.
- Posting into closed period blocked.
- Payment allocation cannot exceed invoice remaining.
- Receiving cannot exceed PO quantity unless over-receipt enabled.
- Inventory cannot go negative unless policy enabled.
- Users without permission cannot access “action” endpoints/docs.

## Prompt patch (copy/paste)
Add a section to the main prompt:

“ERP Hardening & Enterprise Features

- Multi-company + sequences + attachments
- Workflow rules + approvals + SLA escalation
- Scoped access controls (RBAC + constraints)
- Posting profiles + dimensions + fiscal periods
- Inventory reservations + costing method (WAC MVP)
- Custom fields + tags + external_refs
- Global search + command palette + activity stream
- Idempotency + optimistic locking + strict transactions
- Observability (logs/metrics/tracing) + health endpoints
- Webhooks + imports + service accounts
- AI copilot (reviewable + reversible + logged)”
