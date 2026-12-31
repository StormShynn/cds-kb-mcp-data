---
name: I_BR_CTEPARTNERSERVICETAKERT
description: "BR Ctepartnerservicetakert"
semantic_vi: "View này hiển thị dữ liệu kinh doanh về người nhận dịch vụ cho đối tác kinh doanh trong một ngôn ngữ cụ thể, hữu ích cho việc lấy thông tin về mô tả người nhận dịch vụ."
keywords:
  - "service taker"
  - "business partner"
  - "language"
  - "description"
  - "fi-loc-lo-br"
  - "partner service"
  - "sap cds view"
  - "finance"
  - "lob finance"
  - "interface view"
semantic_en: "This view exposes business data about service takers for business partners in a specific language, useful for retrieving information about service taker descriptions."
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
  - service
  - partner
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_CTEPARTNERSERVICETAKERT

**BR Ctepartnerservicetakert**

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
| `BR_CTePartnerServiceTaker` | ✓ | |  | `cast ( cast ( substring( domvalue_l, 1, 1 ) as abap.char( 1 ) ) as logbr_srv_taker_cte preserving type)` | `CHAR(1)` | Service Taker |
| `BR_CTePartnerServiceTakerDesc` |  | |  | `cast ( ddtext as logbr_srv_taker_cte_descr preserving type )` | `CHAR(60)` | Service Taker |
| `_BR_CTePartnerServiceTaker` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_CTePartnerServiceTaker` | `I_BR_CTePartnerServiceTaker` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Brazil CT-e Partner Service Taker - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRCTEPARSRVTAKT'
@ObjectModel.representativeKey: 'BR_CTePartnerServiceTaker'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true


define view I_BR_CTePartnerServiceTakerT as select from dd07t
  association [1..1] to I_BR_CTePartnerServiceTaker as _BR_CTePartnerServiceTaker on $projection.BR_CTePartnerServiceTaker = _BR_CTePartnerServiceTaker.BR_CTePartnerServiceTaker
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  @Semantics.language
  key cast( ddlanguage as spras preserving type) as Language,
  @ObjectModel.foreignKey.association: '_BR_CTePartnerServiceTaker'
  key cast ( cast ( substring( domvalue_l, 1, 1 ) as abap.char( 1 ) ) as logbr_srv_taker_cte preserving type) as BR_CTePartnerServiceTaker,
  @Semantics.text
  cast ( ddtext as logbr_srv_taker_cte_descr preserving type ) as BR_CTePartnerServiceTakerDesc,
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]
  _BR_CTePartnerServiceTaker, 
  _Language
}
where domname = 'J_1BCTE_SERVICE_TAKER' and as4local = 'A'
```
