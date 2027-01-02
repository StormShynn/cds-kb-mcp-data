---
name: I_CABLLBLEITMCOSTTYPE
description: "Cabllbleitmcosttype"
semantic_vi: "Cung cấp loại chi phí phân loại cho các mục dòng cáp trong quy trình lập hoá đơn FI-CA, được sử dụng để xác định cách ghi nhận và báo cáo chi phí cáp."
keywords:
  - "cable cost type"
  - "line item cost"
  - "fi-ca invoicing"
  - "cable"
  - "chi phí cáp"
  - "định loại chi phí"
  - "lập hoá đơn"
  - "fi-ca"
semantic_en: "Provides the cost type classification for cable line items in the FI-CA invoicing process, used to determine how cable costs are recorded and reported."
app_component: FI-CA-INV-2CL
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
  - FI-CA
  - FI-CA-INV
  - interface-view
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABLLBLEITMCOSTTYPE

**Cabllbleitmcosttype**

| Property | Value |
|---|---|
| App Component | `FI-CA-INV-2CL` |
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
| `CABllbleItmCostType` | ✓ | |  | `cast(co_type as co_type_gfn_kk preserving type)` | `CHAR(8)` | Billable Item Cost Type |
| `_CABllbleItmCostTypeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABllbleItmCostTypeText` | `I_CABllbleItmCostTypeText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}

@EndUserText.label: 'Kostenunterart der abr Pos'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABllbleItmCostType',
  sapObjectNodeType.name: 'ContrAcctgBillableItemCostType',
  supportedCapabilities: [
    #ANALYTICAL_DIMENSION,
    #CDS_MODELING_ASSOCIATION_TARGET,
    #CDS_MODELING_DATA_SOURCE,
    #EXTRACTION_DATA_SOURCE,
    #SQL_DATA_SOURCE
  ],
  usageType: {
    dataClass: #CUSTOMIZING,
    serviceQuality: #A,
    sizeCategory: #S
  }
}

@VDM.viewType: #BASIC

define view entity I_CABllbleItmCostType
  as select from tfk8260 as _tfk2604
  association [1..*] to I_CABllbleItmCostTypeText as _CABllbleItmCostTypeText on $projection.CABllbleItmCostType = _CABllbleItmCostTypeText.CABllbleItmCostType
{
      @ObjectModel.text.association: '_CABllbleItmCostTypeText'
  key cast(co_type as co_type_gfn_kk preserving type) as CABllbleItmCostType,
      _CABllbleItmCostTypeText
}
```
