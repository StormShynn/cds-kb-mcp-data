---
name: I_CABILLGPLNCATEGORY
description: "Cabillgplncategory"
semantic_vi: "Cung cấp danh mục kế hoạch thanh toán khách hàng và chỉ ra xem danh mục có thể chỉnh sửa hay không, được sử dụng trong lập hoá đơn FI‑CA để xác định các kế hoạch thanh toán có thể được người dùng thay đổi."
keywords:
  - "customer billing plan"
  - "kế hoạch thanh toán khách hàng"
  - "fi-ca"
  - "invoicing"
  - "editable flag"
  - "các danh mục"
  - "billing category"
  - "điều chỉnh"
  - "hoá đơn"
semantic_en: "Exposes customer billing plan categories and indicates whether a category is editable, used in FI‑CA invoicing to determine which billing plans can be modified by users."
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
# I_CABILLGPLNCATEGORY

**Cabillgplncategory**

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
| `CABillgPlnCategory` | ✓ | | `_tfk8210` | `bipcat` | `CHAR(5)` | Billing Plan Category |
| `CABillgPlnIsNotEditable` |  | | `_tfk8210` | `xnoedit` | `CHAR(1)` | Changes to Billing Plan in Dialog Not Permitted |
| `_CABillgPlnCategoryText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnCategoryText` | `I_CABillgPlnCategoryText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Typ des Abrechnungsplans'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgPlnCategory',
  sapObjectNodeType.name: 'ContrAcctgBillingPlanCategory',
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
define view entity I_CABillgPlnCategory
  as select from tfk8210 as _tfk8210
  association [0..*] to I_CABillgPlnCategoryText as _CABillgPlnCategoryText on $projection.CABillgPlnCategory = _CABillgPlnCategoryText.CABillgPlnCategory
{
      @ObjectModel.text.association: '_CABillgPlnCategoryText'
  key _tfk8210.bipcat  as CABillgPlnCategory,

      @UI.hidden: true
      _tfk8210.xnoedit as CABillgPlnIsNotEditable,

      _CABillgPlnCategoryText
}
```
