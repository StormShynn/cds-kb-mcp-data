---
name: I_BR_CTEDOCUMENTTYPE
description: "BR Ctedocumenttype"
semantic_vi: "View I_BR_CTEDOCUMENTTYPE hiển thị dữ liệu kinh doanh liên quan đến loại tài liệu được sử dụng trong hệ thống BR (Brazil), có liên quan khi làm việc với giao dịch tài chính và tài liệu trong thành phần FI-LOC-LO-BR."
keywords:
  - "document type"
  - "tài liệu"
  - "loại tài liệu"
  - "fi-loc-lo-br"
  - "fi"
  - "finance"
  - "br"
  - "brazil"
  - "document"
  - "tài liệu kinh doanh"
  - "transaction"
  - "giao dịch"
semantic_en: "The I_BR_CTEDOCUMENTTYPE view exposes business data related to document types used in the BR (Brazil) system, which is relevant when working with financial transactions and documents in the FI-LOC-LO-BR component."
app_component: FI-LOC-LO-BR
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
  - FI-LOC-LO
  - interface-view
  - document
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_CTEDOCUMENTTYPE

**BR Ctedocumenttype**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-BR` |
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
| `BR_CTeDocumentType` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_type_cte preserving type )` | `CHAR(1)` | CT-e Type |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_CTeDocumentTypeText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Brazil CT-e Document Type'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRCTEDOCTYPE'
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.representativeKey: 'BR_CTeDocumentType'
@ObjectModel.compositionRoot: true
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.resultSet.sizeCategory: #XS
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true

define view I_BR_CTeDocumentType as select from dd07l
  association [0..*] to I_BR_CTeDocumentTypeText as _Text on $projection.BR_CTeDocumentType = _Text.BR_CTeDocumentType
{
  @ObjectModel.text.association: '_Text'
  key cast ( substring( domvalue_l, 1, 1 ) as logbr_type_cte preserving type ) as BR_CTeDocumentType,  
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
  _Text
}
where domname = 'J_1BCTTYPE' and as4local = 'A'
```
