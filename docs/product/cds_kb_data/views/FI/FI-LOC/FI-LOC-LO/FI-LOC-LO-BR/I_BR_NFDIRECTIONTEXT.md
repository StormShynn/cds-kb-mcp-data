---
name: I_BR_NFDIRECTIONTEXT
description: "BR Nfdirectiontext"
semantic_vi: "View BR Nfdirectiontext cung cấp mô tả văn bản cho các hướng tham chiếu kinh doanh trong bối cảnh tài chính, hữu ích khi hiển thị hoặc báo cáo về các hướng này."
keywords:
  - "business reference direction"
  - "direction text"
  - "financial context"
  - "language"
  - "description"
  - "fi-loc-lo-br"
  - "nfdirection"
  - "nfdirectiondesc"
  - "sap fi-loc-lo-br"
  - "finance"
  - "tài chính"
  - "hướng tham chiếu kinh doanh"
semantic_en: "The BR Nfdirectiontext view provides text descriptions for business reference directions in a financial context, useful when displaying or reporting on these directions."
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
# I_BR_NFDIRECTIONTEXT

**BR Nfdirectiontext**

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
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type)` | `LANG(1)` | Language Key |
| `BR_NFDirection` | ✓ | |  | `cast( substring(domvalue_l, 1, 1) as logbr_nfdirection preserving type )` | `CHAR(1)` | Movement Direction |
| `BR_NFDirectionDesc` |  | |  | `cast(ddtext as logbr_direction preserving type)` | `CHAR(60)` | Nota Fiscal Direction Description |
| `_BR_NFDirection` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFDirection` | `I_BR_NFDirection` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Brazil Nota Fiscal Direction - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRNFDIRT'
@ObjectModel.representativeKey: 'BR_NFDirection'
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true 

define view I_BR_NFDirectionText as select from dd07t
  association [1..1] to I_BR_NFDirection as _BR_NFDirection on $projection.BR_NFDirection = _BR_NFDirection.BR_NFDirection
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  @Semantics.language
  key cast( ddlanguage as spras  preserving type) as Language,
  @ObjectModel.foreignKey.association: '_BR_NFDirection'
  key cast( substring(domvalue_l, 1, 1) as logbr_nfdirection preserving type ) as BR_NFDirection,   
  @Semantics.text
  cast(ddtext as logbr_direction preserving type) as BR_NFDirectionDesc,
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]    
  _BR_NFDirection, 
  _Language  
}
where domname = 'J_1BDIRECT'
  and as4local = 'A'
```
