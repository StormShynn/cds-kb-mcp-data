---
name: I_BR_CTESERVICETYPE
description: "BR Cteservicetype"
semantic_vi: "View BR Cteservicetype hiển thị dữ liệu kinh doanh liên quan đến các loại dịch vụ được sử dụng trong thành phần FI-LOC-LO-BR, cung cấp thông tin có thể được sử dụng để xác định và quản lý các loại dịch vụ."
keywords:
  - "service type"
  - "loại dịch vụ"
  - "fi-loc-lo-br"
  - "finance"
  - "dịch vụ"
  - "loại"
  - "finance component"
  - "thành phần tài chính"
  - "service management"
  - "quản lý dịch vụ"
semantic_en: "The BR Cteservicetype view exposes business data related to service types used in the FI-LOC-LO-BR component, providing information that can be used to identify and manage service types."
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
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_CTESERVICETYPE

**BR Cteservicetype**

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
| `BR_CTeServiceType` | ✓ | |  | `cast( substring(domvalue_l, 1, 1) as logbr_srv_typ_cte preserving type )` | `CHAR(1)` | Service Type |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_CTeServiceTypeText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Brazil CT-e Service Type'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRCTESERVTYPE'
@ObjectModel.representativeKey: 'BR_CTeServiceType'
@ObjectModel.compositionRoot: true
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.resultSet.sizeCategory: #XS
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true


define view I_BR_CTeServiceType
  as select from dd07l
  association [0..*] to I_BR_CTeServiceTypeText as _Text on $projection.BR_CTeServiceType = _Text.BR_CTeServiceType
{
  @ObjectModel.text.association: '_Text'
  key cast( substring(domvalue_l, 1, 1) as logbr_srv_typ_cte preserving type ) as BR_CTeServiceType,  
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
   _Text
}
where domname  = 'J_1BCTE_SERV_TP'
  and as4local = 'A'
```
