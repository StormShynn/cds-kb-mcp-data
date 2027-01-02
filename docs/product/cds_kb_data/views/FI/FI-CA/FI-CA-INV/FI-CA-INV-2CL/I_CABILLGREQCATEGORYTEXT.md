---
name: I_CABILLGREQCATEGORYTEXT
description: "Cabillgreqcategorytext"
semantic_vi: "Cung cấp mô tả địa phương hóa cho danh mục yêu cầu lập hóa đơn trong FI‑CA, cho phép các ứng dụng hiển thị tên danh mục theo ngôn ngữ của người dùng."
keywords:
  - "billing request category"
  - "định danh yêu cầu lập hóa đơn"
  - "fi-ca"
  - "text view"
  - "định danh"
  - "ngôn ngữ"
  - "lịch sử"
  - "định danh văn bản"
semantic_en: "Provides the localized description for a billing request category in FI‑CA, allowing applications to display the category name in the user’s language."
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
# I_CABILLGREQCATEGORYTEXT

**Cabillgreqcategorytext**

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
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `CABillgReqCategoryText` |  | |  | `cast ( billreqcat_txt as billreqcat_txt_gfn_kk preserving type )` | `CHAR(50)` | Text for Billing Request Category |
| `_CABillgReqCategory` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgReqCategory` | `I_CABillgReqCategory` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Abrechnungsauftragstypen (Texte)'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgReqCategory',
  sapObjectNodeType.name: 'ContrAcctgBillgReqCategoryText',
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

define view entity I_CABillgReqCategoryText
  as select from tfk8205ct
  association [0..1] to I_CABillgReqCategory as _CABillgReqCategory on $projection.CABillgReqCategory = _CABillgReqCategory.CABillgReqCategory
  association [0..1] to I_Language           as _Language           on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgReqCategory'
  key billreqcat                                                       as CABillgReqCategory,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key langu                                                            as Language,
      @Semantics.text: true
      cast ( billreqcat_txt as billreqcat_txt_gfn_kk preserving type ) as CABillgReqCategoryText,

      _CABillgReqCategory,
      _Language
}
```
