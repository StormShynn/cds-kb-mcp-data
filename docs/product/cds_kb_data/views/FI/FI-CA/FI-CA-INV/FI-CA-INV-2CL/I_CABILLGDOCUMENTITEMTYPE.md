---
name: I_CABILLGDOCUMENTITEMTYPE
description: "Cabillgdocumentitemtype"
semantic_vi: "Cung cấp loại mặt hàng trong tài liệu thanh toán khách hàng, được sử dụng để phân loại và xử lý dữ liệu thanh toán ở cấp mặt hàng trong FI-CA."
keywords:
  - "billing document"
  - "item type"
  - "customer billing"
  - "fi-ca"
  - "invoice"
  - "hoá đơn"
  - "loại mặt hàng"
  - "tài liệu thanh toán"
  - "fi-ca-inv"
  - "đơn hàng"
  - "hoá đơn khách hàng"
semantic_en: "Provides the type of an item within a customer billing document, used to classify and process item-level billing data in FI-CA."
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
  - document
  - item-level
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGDOCUMENTITEMTYPE

**Cabillgdocumentitemtype**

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
| `CABillgDocumentItemType` | ✓ | |  | `CAInvcgDocumentItemType` | `CHAR(8)` | Type of Billing Item |
| `_CABillgDocumentItemTypeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgDocumentItemTypeText` | `I_CABillgDocumentItemTypeText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Abrechnungspositionsarten'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgDocumentItemType',
  sapObjectNodeType.name: 'ContrAcctgBillgDocItemType',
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

define view entity I_CABillgDocumentItemType
  as select from I_CAInvcgDocItemTypeCust as _CABillgDocumentItemType
  association [0..*] to I_CABillgDocumentItemTypeText as _CABillgDocumentItemTypeText on $projection.CABillgDocumentItemType = _CABillgDocumentItemTypeText.CABillgDocumentItemType
{
      @ObjectModel.text.association: '_CABillgDocumentItemTypeText'
  key CAInvcgDocumentItemType as CABillgDocumentItemType,
      _CABillgDocumentItemTypeText
}
```
