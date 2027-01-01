---
name: I_CABILLGTYPE
description: "Cabillgtype"
semantic_vi: "Cung cấp các mã loại hóa đơn được sử dụng trong thanh toán khách hàng cho kế toán hợp đồng, cho phép các ứng dụng truy xuất loại hóa đơn đã phát hành."
keywords:
  - "billing type"
  - "invoice type"
  - "contract accounting"
  - "fi-ca"
  - "định dạng hóa đơn"
  - "hóa đơn khách hàng"
  - "loại hóa đơn"
  - "sap fi-ca"
  - "invoice"
  - "billing"
  - "contract"
semantic_en: "Provides the billing type codes used in customer billing for contract accounting, enabling applications to retrieve the type of invoice issued."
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
# I_CABILLGTYPE

**Cabillgtype**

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
| `CABillgType` | ✓ | | `_tfk8112` | `bill_type` | `CHAR(4)` | Billing Type |
| `_CABillgTypeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgTypeText` | `I_CABillgTypeText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Abrechnungsarten'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgType',
  sapObjectNodeType.name: 'ContrAcctgBillingType',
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
define view entity I_CABillgType
  as select from tfk8112 as _tfk8112
  association [0..*] to I_CABillgTypeText as _CABillgTypeText on $projection.CABillgType = _CABillgTypeText.CABillgType
{
      @ObjectModel.text.association: '_CABillgTypeText'
  key _tfk8112.bill_type as CABillgType,
      _CABillgTypeText
}
```
