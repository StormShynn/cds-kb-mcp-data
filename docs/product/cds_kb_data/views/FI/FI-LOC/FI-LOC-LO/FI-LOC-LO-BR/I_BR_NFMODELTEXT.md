---
name: I_BR_NFMODELTEXT
description: "BR Nfmodeltext"
semantic_vi: "View BR NFModelText hiển thị dữ liệu kinh doanh liên quan đến mô hình mô tả trong một ngôn ngữ cụ thể, thường được sử dụng khi truy cập hoặc hiển thị thông tin mô hình trong bối cảnh tài chính."
keywords:
  - "br nfmodeltext"
  - "model description"
  - "language"
  - "financial context"
  - "fi-loc-lo-br"
  - "sap cds view"
  - "interface view"
  - "text view"
  - "finance"
  - "tài chính"
semantic_en: "The BR NFModelText view exposes business data related to model descriptions in a specific language, typically used when accessing or displaying model information in a financial context."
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
# I_BR_NFMODELTEXT

**BR Nfmodeltext**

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
| `BR_NFModel` | ✓ | |  | `cast ( substring( domvalue_l, 1, 2 ) as logbr_model )` | `NUMC(2)` | Nota Fiscal Model |
| `BR_NFModelDesc` |  | |  | `ddtext` | `CHAR(60)` | Short Text for Fixed Values |
| `_BR_NFModel` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFModel` | `I_BR_NFModel` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Brazil Nota Fiscal Model - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRNFMODELT'
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.representativeKey: 'BR_NFModel'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true 
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true

/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ]  } */
define view I_BR_NFModelText as select from dd07t
  association [1..1] to I_BR_NFModel as _BR_NFModel on $projection.BR_NFModel = _BR_NFModel.BR_NFModel
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  @Semantics.language
  key cast( ddlanguage as spras preserving type ) as Language,
  @ObjectModel.foreignKey.association: '_BR_NFModel'
  key cast ( substring( domvalue_l, 1, 2 ) as logbr_model ) as BR_NFModel,
  @Semantics.text
  ddtext as BR_NFModelDesc,
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]
  _BR_NFModel, 
  _Language  
}
where domname = 'J_1BMODEL' 
  and as4local = 'A'
```
