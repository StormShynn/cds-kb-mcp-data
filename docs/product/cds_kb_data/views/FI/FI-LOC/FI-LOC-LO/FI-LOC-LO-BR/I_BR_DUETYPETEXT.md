---
name: I_BR_DUETYPETEXT
description: "BR Duetypetext"
semantic_vi: "View I_BR_DUETYPETEXT hiển thị mô tả loại thanh toán chậm cho mối quan hệ kinh doanh, thường được sử dụng khi hiển thị hoặc xử lý các loại thanh toán chậm trong bối cảnh tài chính."
keywords:
  - "due type"
  - "mô tả loại thanh toán chậm"
  - "business relationship"
  - "mối quan hệ kinh doanh"
  - "financial context"
  - "bối cảnh tài chính"
  - "fi"
  - "fi-loc"
  - "fi-loc-lo-br"
  - "interface-view"
  - "text-view"
  - "text"
semantic_en: "The I_BR_DUETYPETEXT view exposes due type descriptions for a business relationship, typically used when displaying or processing due types in a financial context."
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
  - text-view
  - text
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_DUETYPETEXT

**BR Duetypetext**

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
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `BR_DUEType` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_due_type preserving type )` | `CHAR(1)` | Export Declaration Type |
| `BR_DUETypeDesc` |  | |  | `ddtext` | `CHAR(60)` | Short Text for Fixed Values |
| `_BR_DUEType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_DUEType` | `I_BR_DUEType` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRDUETYPET'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@EndUserText.label: 'Brazil Domain for DUE Type - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@ObjectModel.representativeKey: 'BR_DUEType'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@Metadata.ignorePropagatedAnnotations: true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]

/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ]  } */
define view I_BR_DUETypeText as select from dd07t

  association [1..1] to I_BR_DUEType as _BR_DUEType on $projection.BR_DUEType = _BR_DUEType.BR_DUEType
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  @Semantics.language
  key cast( ddlanguage as spras preserving type )              as Language,
  
  @ObjectModel.foreignKey.association: '_BR_DUEType'
  key cast ( substring( domvalue_l, 1, 1 ) as logbr_due_type preserving type ) as BR_DUEType,
  
  @Semantics.text
  ddtext                                                       as BR_DUETypeDesc,
  
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]
  _BR_DUEType, 
  _Language  
  
}

where domname = 'LOGBR_DUE_TYPE' 
  and as4local = 'A'
```
