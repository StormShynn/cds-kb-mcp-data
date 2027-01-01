---
name: I_CABILLGPLNITMCAT
description: "Cabillgplnitmcat"
semantic_vi: "Cung cấp các danh mục mục kế hoạch thanh toán được sử dụng trong lập hóa đơn kế toán hợp đồng, cho phép người dùng lọc hoặc nhóm hóa đơn theo loại mục."
keywords:
  - "billing plan"
  - "item category"
  - "contract accounting"
  - "invoice"
  - "fi-ca"
  - "định danh mục"
  - "hóa đơn"
  - "kế hoạch thanh toán"
semantic_en: "Provides the categories of billing plan items used in contract accounting invoicing, enabling users to filter or group invoices by item type."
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
# I_CABILLGPLNITMCAT

**Cabillgplnitmcat**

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
| `CABillgPlnItmCat` | ✓ | |  | `bipitemcat` | `CHAR(5)` | Billing Plan Item Category |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CABillgPlnItmCatText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Typ der Abrechnungsplanposition'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgPlnItmCat',
  sapObjectNodeType.name: 'ContrAcctgBillgPlnItmCategory',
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
  },
  resultSet.sizeCategory: #XS
}
@VDM.viewType: #BASIC
define view entity I_CABillgPlnItmCat as select from tfk8212 
association [0..*] to I_CABillgPlnItmCatText as _Text on $projection.CABillgPlnItmCat = _Text.CABillgPlnItmCat  
{
  @ObjectModel.text.association: '_Text'
  key  bipitemcat as CABillgPlnItmCat,
  _Text
}
```
