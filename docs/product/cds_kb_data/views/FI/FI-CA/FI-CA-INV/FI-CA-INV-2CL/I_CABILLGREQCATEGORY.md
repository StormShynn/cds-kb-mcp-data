---
name: I_CABILLGREQCATEGORY
description: "Cabillgreqcategory"
semantic_vi: "Cung cấp các danh mục được sử dụng cho yêu cầu lập hóa đơn trong thành phần lập hóa đơn FI‑CA, cho phép các ứng dụng truy xuất hoặc lọc các loại yêu cầu lập hóa đơn theo danh mục."
keywords:
  - "billing request"
  - "category"
  - "fi-ca"
  - "invoicing"
  - "các danh mục"
  - "yêu cầu lập hóa đơn"
  - "fi-ca invoicing"
  - "các loại hóa đơn"
semantic_en: "Exposes the categories used for billing requests in the FI‑CA invoicing component, allowing applications to retrieve or filter billing request types by category."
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
# I_CABILLGREQCATEGORY

**Cabillgreqcategory**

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
| `CABillgReqCategory` | ✓ | |  | `billreqcat` | `CHAR(4)` | Billing Request Category |
| `_CABillgReqCategoryText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgReqCategoryText` | `I_CABillgReqCategoryText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Abrechnungsauftragstypen'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgReqCategory',
  sapObjectNodeType.name: 'ContrAcctgBillgRequestCategory',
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
define view entity I_CABillgReqCategory
  as select from tfk8205c
  association [0..*] to I_CABillgReqCategoryText as _CABillgReqCategoryText on $projection.CABillgReqCategory = _CABillgReqCategoryText.CABillgReqCategory
{   
      @ObjectModel.text.association: '_CABillgReqCategoryText'
  key billreqcat as CABillgReqCategory,
      _CABillgReqCategoryText
}
```
