---
name: I_CABILLGPLNTYPE
description: "Cabillgplntype"
semantic_vi: "Cung cấp các loại kế hoạch lập hóa đơn và danh mục của chúng cho thành phần lập hóa đơn FI‑CA, cho biết liệu loại kế hoạch có thể được chỉnh sửa hay không. Nó được sử dụng khi cấu hình hoặc xác thực các kế hoạch lập hóa đơn trong kế toán khách hàng."
keywords:
  - "billing plan"
  - "kế hoạch lập hóa đơn"
  - "fi-ca"
  - "invoicing"
  - "cấu hình"
  - "validating"
  - "customer accounting"
  - "loại kế hoạch"
  - "điều chỉnh"
  - "editable"
  - "category"
semantic_en: "Provides billing plan types and their categories for the FI‑CA invoicing component, indicating whether a plan type can be edited. It is used when configuring or validating billing plans in customer accounting."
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
# I_CABILLGPLNTYPE

**Cabillgplntype**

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
| `CABillgPlnType` | ✓ | | `_tfk8211` | `biptype` | `CHAR(5)` | Billing Plan Type |
| `CABillgPlnCategory` |  | | `_tfk8211` | `bipcat` | `CHAR(5)` | Billing Plan Category |
| `CABillgPlnIsNotEditable` |  | | `_tfk8211` | `xnoedit` | `CHAR(1)` | Changes to Billing Plan in Dialog Not Permitted |
| `_CABillgPlnTypeText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnTypeText` | `I_CABillgPlnTypeText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Art des Abrechnungsplans'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgPlnType',
  sapObjectNodeType.name: 'ContrAcctgBillingPlanType',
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
define view entity I_CABillgPlnType
  as select from tfk8211 as _tfk8211
  association [0..*] to I_CABillgPlnTypeText as _CABillgPlnTypeText on $projection.CABillgPlnType = _CABillgPlnTypeText.CABillgPlnType
{
      @ObjectModel.text.association: '_CABillgPlnTypeText'
      @Consumption.filter.hidden: true
  key _tfk8211.biptype as CABillgPlnType,
      _CABillgPlnTypeText,

      @Consumption.filter.hidden: true
      _tfk8211.bipcat  as CABillgPlnCategory,

      @UI.hidden: true
      _tfk8211.xnoedit as CABillgPlnIsNotEditable
}
```
