---
name: I_GR_EDOCGLACCTCATEGORY
description: "Greece Categories for G/L Accounts"
app_component: CA-GTF-CSC-EDO-GR
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_GR_EDOCGLACCTCATEGORY')/$value
semantic_en: "Greece Categories for G/L Accounts"
tags:
  - CA
  - account
  - CA-GTF
  - CA-GTF-CSC
  - CA-GTF-CSC-EDO
  - CA-GTF-CSC-EDO-GR
  - component:CA-GTF-CSC-EDO-GR
  - interface-view
  - lob:cross_application components
  - metadata-only
---
# I_GR_EDOCGLACCTCATEGORY

**Greece Categories for G/L Accounts**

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
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_GR_EDOCGLACCTCATEGORY')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `GR_ElectronicDocCompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `GR_ElectronicDocGLAccountFrom` |  | |  |  | `CHAR(10)` | General Ledger Account |
| `GR_ElectronicDocGLAccountTo` |  | |  |  | `CHAR(10)` | General Ledger Account |
| `GR_ElectronicDocumentTaxType` |  | |  |  | `CHAR(3)` | eDocument Greece: Tax Type |
| `GR_EDocWithholdTaxCategory` |  | |  |  | `CHAR(3)` | eDocument Greece: Withhold Tax Category |
| `GR_EDocDigitalTransFeeCategory` |  | |  |  | `CHAR(3)` | eDocument Greece: Digital Transaction Fee |
| `GR_ElectronicDocFeeCategory` |  | |  |  | `CHAR(3)` | eDocument Greece: Fee Percentage Category |
| `GR_ElectronicDocOthTaxCategory` |  | |  |  | `CHAR(3)` | eDocument Greece: Other Tax Percentage Category |
| `GR_ElectronicDocEntityRelevant` |  | |  |  | `CHAR(1)` | Boolean Variable (X=True, Space=False) |
