---
name: I_BOPTRIANGULARDEALRELEVANCY
description: "Boptriangulardealrelevancy"
semantic_vi: "View Boptriangulardealrelevancy hiển thị dữ liệu liên quan đến các thỏa thuận tam giác cho các ứng dụng tài chính, thường được sử dụng để phân tích và quản lý các giao dịch tài chính."
keywords:
  - "triangular deal relevancy"
  - "bop triangular deal relevancy"
  - "finance application"
  - "financial transaction"
  - "đoán tính toán"
  - "thỏa thuận tam giác"
  - "dữ liệu tài chính"
  - "giao dịch tài chính"
  - "cds view"
  - "view boptriangulardealrelevancy"
semantic_en: "The Boptriangulardealrelevancy view exposes triangular deal relevancy data for finance applications, typically used to analyze and manage financial transactions."
app_component: FI-LOC-FI
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: no
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-LOC
  - FI-LOC-FI
  - interface-view
  - component:FI-LOC-FI
  - lob:Finance
---
# I_BOPTRIANGULARDEALRELEVANCY

**Boptriangulardealrelevancy**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `BOPTriangularDealRelevancy` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as boptriangulardealrelevancy )` | `CHAR(1)` | BOP Triangular Deal Relevancy |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BOPTriangularDealRelevancyT` | [0..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBOPTRIDEALREL'
@AbapCatalog.preserveKey: true
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@VDM.viewType: #BASIC 
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@EndUserText.label: 'Triangular Deal Relevancy'
@Analytics: { dataCategory: #DIMENSION } 
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.representativeKey: 'BOPTriangularDealRelevancy'
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@AccessControl.personalData.blocking: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE,
                                     #CDS_MODELING_ASSOCIATION_TARGET]

define view I_BOPTriangularDealRelevancy as select from dd07l
association [0..*] to I_BOPTriangularDealRelevancyT as _Text on $projection.BOPTriangularDealRelevancy = _Text.BOPTriangularDealRelevancy
{
  @ObjectModel.text.association: '_Text'
  key cast ( substring( domvalue_l, 1, 1 ) as boptriangulardealrelevancy ) as BOPTriangularDealRelevancy,
  _Text 
}
where domname = 'BOPTRIANGULARDEALRELEVANCY' and as4local = 'A'
```
