---
name: I_CABLLBLEITMDISCOUNTKEYTEXT
description: "Cabllbleitmdiscountkeytext"
semantic_vi: "Cung cấp văn bản địa phương hóa cho khóa giảm giá mặt hàng có thể hủy, được sử dụng trong xử lý hoá đơn khách hàng, cho phép người dùng xem mô tả của khóa giảm giá theo ngôn ngữ đã chọn."
keywords:
  - "cancellable item discount key"
  - "discount key text"
  - "invoice processing"
  - "đơn hoá đơn"
  - "điều kiện giảm giá"
  - "các ngôn ngữ"
  - "text view"
  - "fi-ca"
  - "fi-ca-inv"
  - "lịch sử giảm giá"
semantic_en: "Provides the localized text for a cancellable item discount key used in customer invoice processing, allowing users to view the description of a discount key in the selected language."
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
# I_CABLLBLEITMDISCOUNTKEYTEXT

**Cabllbleitmdiscountkeytext**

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
| `CABllbleItmDiscountKey` | ✓ | | `_tfk8117t` | `disckey` | `CHAR(8)` | Discount/Charge Key |
| `Language` | ✓ | | `_tfk8117t` | `langu` | `LANG(1)` | Language Key |
| `CABllbleItmDiscountKeyText` |  | |  | `cast(_tfk8117t.text as disckey_txt_gfn_kk preserving type )` | `CHAR(80)` | Text for Discount/Charge Key |
| `_CABllbleItmDiscountKey` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABllbleItmDiscountKey` | `I_CABllbleItmDiscountKey` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Rabatt-/Zuschlagschlüssel abr. Pos. - Text'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABllbleItmDiscountKey',
  sapObjectNodeType.name: 'ContrAcctgBllbleItmDiscKeyText',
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

define view entity I_CABllbleItmDiscountKeyText
  as select from tfk8117t as _tfk8117t
  association [0..1] to I_CABllbleItmDiscountKey as _CABllbleItmDiscountKey on $projection.CABllbleItmDiscountKey = _CABllbleItmDiscountKey.CABllbleItmDiscountKey
  association [0..1] to I_Language               as _Language               on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABllbleItmDiscountKey'
  key _tfk8117t.disckey                                           as CABllbleItmDiscountKey,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk8117t.langu                                             as Language,
      @Semantics.text: true
      cast(_tfk8117t.text as disckey_txt_gfn_kk preserving type ) as CABllbleItmDiscountKeyText,

      _CABllbleItmDiscountKey,
      _Language
}
```
