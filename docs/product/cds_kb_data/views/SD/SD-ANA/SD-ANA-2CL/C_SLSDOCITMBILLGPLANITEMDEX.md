---
name: C_SLSDOCITMBILLGPLANITEMDEX
description: "This CDS view is app-independent, and is available for external consumers who want to extract billing plan item data in a sales document item to SAP Business Warehouse (SAP BW) or other external systems. To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views."
app_component: SD-ANA-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
system_type: S/4HANA Cloud Public Edition
source_available: false
source_url: https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('C_SLSDOCITMBILLGPLANITEMDEX')/$value
semantic_en: "This CDS view is app-independent, and is available for external consumers who want to extract billing plan item data in a sales document item to SAP Business Warehouse (SAP BW) or other external systems. To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views."
tags:
  - SD
  - billing
  - bo:billingdocument
  - component:SD-ANA-2CL
  - consumption-view
  - document
  - lob:sales & distribution
  - plan
  - SD-ANA
  - SD-ANA-2CL
  - metadata-only
---
# C_SLSDOCITMBILLGPLANITEMDEX

**This CDS view is app-independent, and is available for external consumers who want to extract billing plan item data in a sales document item to SAP Business Warehouse (SAP BW) or other external systems. To help you decide which CDS view to use for your purposes, SAP has introduced the annotation ObjectModel.supportedCapabilities that indicates the most appropriate use cases for each CDS view. To find out what use cases are best supported by this CDS view, access the entry of the CDS view in the View Browser app and find the values for this annotation under the Annotation tab. For more information, see Supported Capabilities for CDS Views.**

| Property | Value |
|---|---|
| App Component | `SD-ANA-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-mcp-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |
| Source | [View Hub catalog entry](https://api.sap.com/odata/1.0/catalog.svc/CdsViewsContent.CdsViews('C_SLSDOCITMBILLGPLANITEMDEX')/$value) |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `BillingPlan` |  | |  |  | `CHAR(10)` | Billing/Invoicing Plan Number |
| `BillingPlanItem` |  | |  |  | `NUMC(6)` | Item for billing plan/invoice plan/payment cards |
| `SalesDocument` |  | |  |  | `CHAR(10)` | Sales Document |
| `SalesDocumentItem` |  | |  |  | `NUMC(6)` | Sales Document Item |
| `BillingPlanBillingDate` |  | |  |  | `DATS(8)` | Billing Date |
| `BillingPlanAmount` |  | |  |  | `CURR(15)` | Value to be billed/calc. on date in billing/invoice plan |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Currency Key |
| `BillingBlockReason` |  | |  |  | `CHAR(2)` | Billing Block for Billing/Invoicing Plan Date |
| `BillingPlanRelatedBillgStatus` |  | |  |  | `CHAR(1)` | Billing Status for Billing/Invoicing Plan Date |
| `BillingPlanType` |  | |  |  | `CHAR(2)` | Billing/Invoicing Plan Type |
| `BillingPlanDateCategory` |  | |  |  | `CHAR(2)` | Date Category |
| `CustomerPaymentTerms` |  | |  |  | `CHAR(4)` | Key for Terms of Payment |
| `ProposedBillingDocumentType` |  | |  |  | `CHAR(4)` | Proposed Billing Type for an Order-Related Billing Document |
| `BillingPlanBillingRule` |  | |  |  | `CHAR(1)` | Rule in billing plan/invoice plan |
| `BillingPlanDateDescriptionCode` |  | |  |  | `CHAR(4)` | Date Description |
| `BillingPlanAmountPercent` |  | |  |  | `DEC(5)` | Percentage of value to be invoiced |
| `EnterpriseProjectMilestoneUUID` |  | |  |  | `RAW(16)` | Project Milestone UUID |
| `EnterpriseProjectMilestone` |  | |  |  | `CHAR(24)` | Project Milestone ID |
| `SalesDocumentType` |  | |  |  | `CHAR(4)` | Sales Document Type |
| `SalesOrganization` |  | |  |  | `CHAR(4)` | Sales Organization |
| `DistributionChannel` |  | |  |  | `CHAR(2)` | Distribution Channel |
| `OrganizationDivision` |  | |  |  | `CHAR(2)` | Division |
