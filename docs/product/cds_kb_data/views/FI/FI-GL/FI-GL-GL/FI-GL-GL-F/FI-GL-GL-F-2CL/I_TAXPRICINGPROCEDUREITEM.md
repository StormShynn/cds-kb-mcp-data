---
name: I_TAXPRICINGPROCEDUREITEM
description: "Display Tax Pricing Procedure Item"
app_component: FI-GL-GL-F-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_TAXPRICINGPROCEDUREITEM')/$value
semantic_en: "Display Tax Pricing Procedure Item"
tags:
  - FI
  - bo:pricingcondition
  - component:FI-GL-GL-F-2CL
  - FI-GL
  - FI-GL-GL
  - FI-GL-GL-F
  - FI-GL-GL-F-2CL
  - interface-view
  - lob:finance
  - pricing
  - metadata-only
---
# I_TAXPRICINGPROCEDUREITEM

**Display Tax Pricing Procedure Item**

| Property | Value |
|---|---|
| App Component | `FI-GL-GL-F-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_TAXPRICINGPROCEDUREITEM')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `TaxCalculationProcedure` |  | |  |  | `CHAR(6)` | Procedure (Pricing, Output Control, Acct. Det., Costing,...) |
| `ConditionStep` |  | |  |  | `NUMC(3)` | Step Number |
| `PricingProcedureCounter` |  | |  |  | `NUMC(3)` | Condition Counter |
| `ConditionApplication` |  | |  |  | `CHAR(2)` | Application |
| `ConditionFromRefStep` |  | |  |  | `NUMC(3)` | From Reference Step |
| `AccountKeyForGLAccount` |  | |  |  | `CHAR(3)` | Account Key |
| `VATConditionType` |  | |  |  | `CHAR(4)` | Condition Type |
