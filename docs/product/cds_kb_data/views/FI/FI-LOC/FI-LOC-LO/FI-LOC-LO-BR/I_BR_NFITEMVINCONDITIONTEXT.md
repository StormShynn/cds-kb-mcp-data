---
name: I_BR_NFITEMVINCONDITIONTEXT
description: "BR Nfitemvinconditiontext"
semantic_vi: "Chứa thông tin văn bản điều kiện giá bán hàng theo số nhận dạng xe (VIN) trong mối quan hệ kinh doanh. Sử dụng để lấy thông tin văn bản điều kiện cho điều kiện VIN cụ thể trong mối quan hệ kinh doanh."
keywords:
  - "pricing condition"
  - "item-level"
  - "business relationship"
  - "vin condition"
  - "text view"
  - "fi-loc-lo-br"
  - "finance"
  - "lob:finance"
  - "fi"
  - "fi-loc"
  - "fi-loc-lo"
  - "interface-view"
semantic_en: "Exposes item-level pricing condition text for vehicle identification number (VIN) conditions in a business relationship. Used to retrieve condition text for specific VIN conditions in a business relationship."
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
  - pricing-condition
  - text
  - item-level
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFITEMVINCONDITIONTEXT

**BR Nfitemvinconditiontext**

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
| `BR_NFItemVINCondition` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_vehicleconditionvin preserving type )` | `CHAR(1)` | Vehicle VIN Condition |
| `BR_NFItemVINConditionDesc` |  | |  | `cast( ddtext as logbr_vehicleconditionvindesc preserving type )` | `CHAR(60)` | Vehicle VIN Condition Description |
| `_BR_NFItemVINCondition` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFItemVINCondition` | `I_BR_NFItemVINCondition` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFVINTXT'
@EndUserText.label: 'Brazil VIN Condition Indicator - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.representativeKey: 'BR_NFItemVINCondition'
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]

define view I_BR_NFItemVINConditionText
  as select from dd07t
  association [1..1] to I_BR_NFItemVINCondition as _BR_NFItemVINCondition on $projection.BR_NFItemVINCondition = _BR_NFItemVINCondition.BR_NFItemVINCondition
  association [0..1] to I_Language              as _Language              on $projection.Language = _Language.Language
{
  @Semantics.language
  key cast( ddlanguage as spras preserving type) as Language,
  @ObjectModel.foreignKey.association: '_BR_NFItemVINCondition'
  key cast ( substring( domvalue_l, 1, 1 ) as logbr_vehicleconditionvin preserving type ) as BR_NFItemVINCondition,  
  @Semantics.text
  cast( ddtext as logbr_vehicleconditionvindesc preserving type ) as BR_NFItemVINConditionDesc,
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]
  _BR_NFItemVINCondition,
  _Language
}
where domname  = 'J_1B_VIN_COND'
  and as4local = 'A'
```
