---
name: I_CABILLGPLNITMAMTDETNTYPE
description: "Cabillgplnitmamtdetntype"
semantic_vi: "Cung cấp loại xác định số tiền cho các mục kế hoạch lập hóa đơn trong quy trình lập hóa đơn FI‑CA, được sử dụng để phân loại cách tính số tiền cho mỗi mục trong kế hoạch lập hóa đơn."
keywords:
  - "billing plan"
  - "amount determination"
  - "fi-ca"
  - "invoice"
  - "các mục lập hóa đơn"
  - "tính số tiền"
  - "fi-ca invoicing"
  - "các loại xác định số tiền"
semantic_en: "Provides the type of amount determination for billing plan items in the FI‑CA invoicing process, used to classify how amounts are calculated for each item in a billing plan."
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
# I_CABILLGPLNITMAMTDETNTYPE

**Cabillgplnitmamtdetntype**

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
| `CABillgPlnItemAmountDetnType` | ✓ | |  | `cast ( substring( dd07l.domvalue_l,1,1 ) as bip_amount_det_type_kk preserving type )` | `CHAR(1)` | Type of Amount Determination |
| `_CABillgPlnItmAmtDetnTypeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnItmAmtDetnTypeText` | `I_CABillgPlnItmAmtDetnTypeText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Abr Pln Art der Betragsermittlung'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  resultSet.sizeCategory: #XS,
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgPlnItemAmountDetnType',
  sapObjectNodeType.name: 'CABillgPlnItmAmtDetnType',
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
define view entity I_CABillgPlnItmAmtDetnType
  as select from dd07l

  association [1..*] to I_CABillgPlnItmAmtDetnTypeText as _CABillgPlnItmAmtDetnTypeText on $projection.CABillgPlnItemAmountDetnType = _CABillgPlnItmAmtDetnTypeText.CABillgPlnItemAmountDetnType
{
      @ObjectModel.text.association: '_CABillgPlnItmAmtDetnTypeText'
  key cast ( substring( dd07l.domvalue_l,1,1 ) as bip_amount_det_type_kk preserving type ) as CABillgPlnItemAmountDetnType,
      _CABillgPlnItmAmtDetnTypeText
}
where
      domname  = 'BIP_AMOUNT_DET_TYPE_KK'
  and as4local = 'A'
```
