---
name: I_BR_FREIGHTPAYERTEXT
description: "BR Freightpayertext"
semantic_vi: "View I_BR_FREIGHTPAYERTEXT CDS cung cấp mô tả văn bản cho người trả tiền vận chuyển, cho phép các nhà phát triển truy cập và hiển thị thông tin này trong ứng dụng của họ. Nó được sử dụng khi hiển thị chi tiết người trả tiền vận chuyển."
keywords:
  - "freight payer"
  - "người trả tiền vận chuyển"
  - "text view"
  - "view"
  - "cds view"
  - "fi-loc-lo-br"
  - "finance"
  - "finance component"
  - "freight"
  - "pay"
  - "lob:finance"
semantic_en: "The I_BR_FREIGHTPAYERTEXT CDS view provides text descriptions for freight payers, allowing developers to access and display this information in their applications. It is used when displaying freight payer details."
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
  - freight
  - text
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_FREIGHTPAYERTEXT

**BR Freightpayertext**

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
| `FreightPayer` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_freight_mode preserving type )` | `CHAR(1)` | Freight Mode |
| `FreightPayerDesc` |  | |  | `cast(ddtext as logbr_freightmode preserving type)` | `CHAR(60)` | Freight Mode |
| `_FreightPayer` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FreightPayer` | `I_BR_FreightPayer` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Brazil Freight in Nota Fiscal - Text'
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRFREIGHTPAYERT'
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.representativeKey: 'FreightPayer'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true

define view I_BR_FreightPayerText as select from dd07t
  association [1..1] to I_BR_FreightPayer as _FreightPayer on $projection.FreightPayer = _FreightPayer.FreightPayer
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  @Semantics.language
  key cast( ddlanguage as spras preserving type ) as Language,
  @ObjectModel.foreignKey.association: '_FreightPayer'
  key cast ( substring( domvalue_l, 1, 1 ) as logbr_freight_mode preserving type ) as FreightPayer,  
  @Semantics.text
  cast(ddtext as logbr_freightmode preserving type) as FreightPayerDesc,
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]
  _FreightPayer, 
  _Language 
}
where domname = 'J_1B_FREIGHT_MODE' 
  and as4local = 'A'
```
