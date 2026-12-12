---
name: I_GR_EDOCGLACCTINVOICETYPE
description: "Greece Invoice Type from Accounting Info"
app_component: CA-GTF-CSC-EDO-GR
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_GR_EDOCGLACCTINVOICETYPE')/$value
semantic_en: "Greece Invoice Type from Accounting Info"
tags:
  - CA
  - account
  - bo:billingdocument
  - CA-GTF
  - CA-GTF-CSC
  - CA-GTF-CSC-EDO
  - CA-GTF-CSC-EDO-GR
  - component:CA-GTF-CSC-EDO-GR
  - interface-view
  - invoice
  - lob:cross_application components
  - metadata-only
---
# I_GR_EDOCGLACCTINVOICETYPE

**Greece Invoice Type from Accounting Info**

| Property | Value |
|---|---|
| App Component | `CA-GTF-CSC-EDO-GR` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_GR_EDOCGLACCTINVOICETYPE')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `GR_ElectronicDocAccDocType` |  | |  |  | `CHAR(2)` | Document Type |
| `GR_ElectronicDocCompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `GR_ElectronicDocCountryType` |  | |  |  | `CHAR(1)` | eDocument Greece: Country/Region Type (Local/EU/Non-EU/) |
| `GR_ElectronicDocGLAccountFrom` |  | |  |  | `CHAR(10)` | General Ledger Account |
| `GR_ElectronicDocProcIdentifier` |  | |  |  | `CHAR(1)` | eDocument Greece: Process Identifier |
| `GR_ElectronicDocGLAccountTo` |  | |  |  | `CHAR(10)` | General Ledger Account |
| `GR_ElectronicDocInvoiceType` |  | |  |  | `CHAR(5)` | eDocument Greece: Invoice Type |
