---
name: I_CABILLGPLNCATEGORYTEXT
description: "Cabillgplncategorytext"
semantic_vi: "Cung cấp mô tả địa phương của danh mục kế hoạch thanh toán được sử dụng trong hóa đơn kế toán hợp đồng, cho phép người dùng hiển thị tên danh mục theo ngôn ngữ đã chọn."
keywords:
  - "billing plan category"
  - "định danh kế hoạch thanh toán"
  - "text view"
  - "đoạn văn bản"
  - "fi-ca"
  - "hóa đơn hợp đồng"
  - "định danh ngôn ngữ"
  - "định danh văn bản"
semantic_en: "Provides the localized description of a billing plan category used in contract accounting invoices, allowing users to display the category name in the selected language."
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
  - text-view
  - text
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGPLNCATEGORYTEXT

**Cabillgplncategorytext**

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
| `CABillgPlnCategory` | ✓ | | `_tfk8210t` | `bipcat` | `CHAR(5)` | Billing Plan Category |
| `Language` | ✓ | | `_tfk8210t` | `langu` | `LANG(1)` | Language Key |
| `CABillgPlnCategoryText` |  | |  | `cast( _tfk8210t.text as bipcat_txt_gfn_kk preserving type )` | `CHAR(50)` | Text for Billing Plan Category |
| `_CABillgPlnCategory` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnCategory` | `I_CABillgPlnCategory` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Typ des Abrechnungsplans (Texte)'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgPlnCategory',
  sapObjectNodeType.name: 'ContrAcctgBillgPlnCategoryText',
  supportedCapabilities: [
    #CDS_MODELING_ASSOCIATION_TARGET,
    #CDS_MODELING_DATA_SOURCE,
    #EXTRACTION_DATA_SOURCE,
    #LANGUAGE_DEPENDENT_TEXT,
    #SQL_DATA_SOURCE
  ],
  usageType: {
    dataClass: #CUSTOMIZING,
    serviceQuality: #A,
    sizeCategory: #S
  }
}
@VDM.viewType: #BASIC

define view entity I_CABillgPlnCategoryText
  as select from tfk8210t as _tfk8210t
  association [0..1] to I_CABillgPlnCategory as _CABillgPlnCategory on $projection.CABillgPlnCategory = _CABillgPlnCategory.CABillgPlnCategory
  association [0..1] to I_Language           as _Language           on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgPlnCategory'
  key _tfk8210t.bipcat                                            as CABillgPlnCategory,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk8210t.langu                                             as Language,
      @Semantics.text: true
      cast( _tfk8210t.text as bipcat_txt_gfn_kk preserving type ) as CABillgPlnCategoryText,

      _CABillgPlnCategory,
      _Language
}
```
