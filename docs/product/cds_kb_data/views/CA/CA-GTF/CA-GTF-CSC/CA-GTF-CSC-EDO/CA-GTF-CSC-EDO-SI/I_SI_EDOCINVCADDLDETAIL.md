---
name: I_SI_EDOCINVCADDLDETAIL
description: "Invoice Regn Additional Invoice Details"
app_component: CA-GTF-CSC-EDO-SI
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_SI_EDOCINVCADDLDETAIL')/$value
semantic_en: "Invoice Regn Additional Invoice Details"
tags:
  - CA
  - bo:billingdocument
  - CA-GTF
  - CA-GTF-CSC
  - CA-GTF-CSC-EDO
  - CA-GTF-CSC-EDO-SI
  - component:CA-GTF-CSC-EDO-SI
  - interface-view
  - invoice
  - lob:cross_application components
  - metadata-only
---
# I_SI_EDOCINVCADDLDETAIL

**Invoice Regn Additional Invoice Details**

| Property | Value |
|---|---|
| App Component | `CA-GTF-CSC-EDO-SI` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('I_SI_EDOCINVCADDLDETAIL')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `ElectronicDocUUID` |  | |  |  | `CHAR(32)` | eDocument: GUID |
| `SI_ElectronicDocSecurityCode` |  | |  |  | `CHAR(32)` | Security Code |
| `SI_ElectronicDocCustInvcIdn` |  | |  |  | `CHAR(36)` | Unique Invoice Identification |
| `SI_ElectronicDocThreePrtInvcNo` |  | |  |  | `CHAR(200)` | Three-part Invoice Number |
