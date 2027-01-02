---
name: I_CABLLBLEITMSRCETRANSTYPE
description: "Cabllbleitmsrcetranstype"
semantic_vi: "Cung cấp loại giao dịch và đối tượng ngữ nghĩa cho các mục sợi cáp trong thành phần lập hóa đơn FI‑CA, dùng để ánh xạ dữ liệu giao dịch nguồn vào quy trình lập hóa đơn."
keywords:
  - "cableable item"
  - "transaction type"
  - "semantic object"
  - "fi-ca"
  - "invoicing"
  - "source transaction"
  - "cable"
  - "đối tượng ngữ nghĩa"
  - "lập hóa đơn"
  - "fi-ca invoicing"
semantic_en: "Provides the transaction type and semantic object for cableable items in the FI‑CA invoicing component, used to map source transaction data to the invoicing process."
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
# I_CABLLBLEITMSRCETRANSTYPE

**Cabllbleitmsrcetranstype**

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
| `CABllbleItmSourceTransType` | ✓ | | `_tfk8103` | `srctatype` | `CHAR(5)` | Source Transaction Type |
| `CABllbleItmSourceTransSemObj` |  | |  | `semantic_object` | `CHAR(30)` | Semantic Object |
| `_CABllbleItmSrceTransTypeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABllbleItmSrceTransTypeText` | `I_CABllbleItmSrceTransTypeText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Art des Quellvorgangs'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABllbleItmSourceTransType',
  sapObjectNodeType.name: 'CABllbleItmSrceTransType',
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
define view entity I_CABllbleItmSrceTransType
  as select from tfk8103 as _tfk8103
  association [0..*] to I_CABllbleItmSrceTransTypeText as _CABllbleItmSrceTransTypeText on $projection.CABllbleItmSourceTransType = _CABllbleItmSrceTransTypeText.CABllbleItmSourceTransType
{
      @ObjectModel.text.association: '_CABllbleItmSrceTransTypeText'
  key _tfk8103.srctatype as CABllbleItmSourceTransType,

      @UI.hidden: true
      semantic_object    as CABllbleItmSourceTransSemObj,

      _CABllbleItmSrceTransTypeText
}
```
