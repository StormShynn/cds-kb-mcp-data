---
name: I_CABILLGPLNITMEXCPTNREASON
description: "Cabillgplnitmexcptnreason"
semantic_vi: "Lý do ngoại lệ cho các mục kế hoạch lập hóa đơn trong quy trình lập hóa đơn FI‑CA, được sử dụng để xác định và phân tích lý do tại sao một mục kế hoạch lập hóa đơn bị đánh dấu là ngoại lệ."
keywords:
  - "billing plan"
  - "exception reason"
  - "fi-ca"
  - "invoicing"
  - "công nợ"
  - "đơn hàng"
  - "lập hóa đơn"
  - "điều kiện ngoại lệ"
  - "lịch sử ngoại lệ"
semantic_en: "Exception reasons for billing plan items in the FI‑CA invoicing process, used to identify and analyze why a billing plan item was marked as exceptional."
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
# I_CABILLGPLNITMEXCPTNREASON

**Cabillgplnitmexcptnreason**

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
| `CABillgPlnItmExcptnReason` | ✓ | |  | `item_excreason` | `CHAR(2)` | Reason for Adjusting a Billing Plan Item |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CABillgPlnItmExcptnRsnText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Billing Plan Item Exception Reason'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgPlnItmExcptnReason',
  sapObjectNodeType.name: 'ContrAcctgBillgPlnItmExcptnRsn',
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
define view entity I_CABillgPlnItmExcptnReason
  as select from tfk8205e
  association [0..*] to I_CABillgPlnItmExcptnRsnText as _Text on $projection.CABillgPlnItmExcptnReason = _Text.CABillgPlnItmExcptnReason
{
       @ObjectModel.text.association: '_Text'
  key  item_excreason as CABillgPlnItmExcptnReason,
       _Text
}
```
