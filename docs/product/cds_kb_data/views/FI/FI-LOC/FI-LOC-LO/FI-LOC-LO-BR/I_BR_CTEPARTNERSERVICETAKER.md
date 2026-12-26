---
name: I_BR_CTEPARTNERSERVICETAKER
description: "BR Ctepartnerservicetaker"
semantic_vi: "View I_BR_CTEPARTNERSERVICETAKER hiển thị dữ liệu kinh doanh về người nhận dịch vụ cho đối tác kinh doanh trong bối cảnh tài chính, thường được sử dụng khi quản lý dịch vụ đối tác."
keywords:
  - "business partner"
  - "service taker"
  - "financial context"
  - "partner service"
  - "service receiver"
  - "đối tác kinh doanh"
  - "người nhận dịch vụ"
  - "bối cảnh tài chính"
  - "dịch vụ đối tác"
  - "sự phục vụ"
semantic_en: "The BR Ctepartnerservicetaker view exposes business data about service takers for business partners in a financial context, typically used when managing partner services."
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
# I_BR_CTEPARTNERSERVICETAKER

**BR Ctepartnerservicetaker**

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
| `BR_CTePartnerServiceTaker` | ✓ | |  | `cast ( cast ( substring( domvalue_l, 1, 1 ) as abap.char( 1 ) ) as logbr_srv_taker_cte preserving type)` | `CHAR(1)` | Service Taker |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_CTePartnerServiceTakerT` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Brazil CT-e Partner Service Taker'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRCTEPARTSRVTAK'
@ObjectModel.representativeKey: 'BR_CTePartnerServiceTaker'
@ObjectModel.compositionRoot: true
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.resultSet.sizeCategory: #XS
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true

define view I_BR_CTePartnerServiceTaker as select from dd07l
  association [0..*] to I_BR_CTePartnerServiceTakerT as _Text on $projection.BR_CTePartnerServiceTaker = _Text.BR_CTePartnerServiceTaker
{
  @ObjectModel.text.association: '_Text'
  key cast ( cast ( substring( domvalue_l, 1, 1 ) as abap.char( 1 ) ) as logbr_srv_taker_cte preserving type) as BR_CTePartnerServiceTaker,
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
  _Text
}
where domname = 'J_1BCTE_SERVICE_TAKER' and as4local = 'A'
```
