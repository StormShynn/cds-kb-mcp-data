---
name: I_BR_CNAE
description: "BR Cnae"
semantic_vi: "View I_BR_CNAE cung cấp truy cập vào mã CNAE Brazil, được sử dụng để phân loại doanh nghiệp và hoạt động ở Brazil. Nó có thể được sử dụng để truy xuất và quản lý các mã này trong ứng dụng SAP FI-LOC-LO-BR."
keywords:
  - "sap"
  - "fi-loc-lo-br"
  - "cnae"
  - "brazil"
  - "business classification"
  - "đơn vị kinh doanh"
  - "mã cnae"
  - "fi"
  - "finance"
  - "location"
  - "lob:finance"
semantic_en: "The I_BR_CNAE view provides access to Brazilian CNAE codes, which are used to classify businesses and activities in Brazil. It can be used to retrieve and manage these codes in SAP FI-LOC-LO-BR applications."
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
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_CNAE

**BR Cnae**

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
| `BR_CNAE` | ✓ | | `_BR_CNAE` | `j_1bcnae` | `CHAR(7)` | CNAE |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_CNAEText` | [0..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRCNAE'
@EndUserText.label: 'Brazilian CNAE'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.representativeKey: 'BR_CNAE'
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE, #ANALYTICAL_DIMENSION,#CDS_MODELING_ASSOCIATION_TARGET]
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@AbapCatalog.preserveKey:true 
@Analytics.dataCategory: #DIMENSION 
@Analytics.internalName: #LOCAL
@Search.searchable: true
@Consumption.ranked: true

define view I_BR_CNAE as select from j_1btcnae as _BR_CNAE
    association [0..*] to I_BR_CNAEText as _Text on $projection.BR_CNAE = _Text.BR_CNAE
{
  @ObjectModel.text.association: '_Text'
  @Search.defaultSearchElement:true
  @Search.ranking: #HIGH
  @Search.fuzzinessThreshold: 0.8
  key _BR_CNAE.j_1bcnae as BR_CNAE,
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
  _Text
}
```
