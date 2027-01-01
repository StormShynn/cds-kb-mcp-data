---
name: I_CABLLBLEITMCLASSTEXT
description: "Cabllbleitmclasstext"
semantic_vi: "Cung cấp mô tả địa phương hóa cho lớp mục vật liệu có thể cáp trong hóa đơn kế toán hợp đồng, cho phép người dùng xem tên lớp mục vật liệu theo ngôn ngữ ưu tiên."
keywords:
  - "cableable item class"
  - "text view"
  - "invoice"
  - "contract accounting"
  - "định danh mục"
  - "định danh vật liệu"
  - "định danh hợp đồng"
  - "định danh hóa đơn"
  - "fi-ca"
  - "fi-ca-inv"
  - "text"
  - "ngôn ngữ"
semantic_en: "Provides the localized description for a cableable item class used in contract accounting invoices, enabling users to view the item class name in their preferred language."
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
# I_CABLLBLEITMCLASSTEXT

**Cabllbleitmclasstext**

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
| `CABllbleItmClass` | ✓ | | `_tfk8101t` | `bitcat` | `CHAR(4)` | Billable Item Class |
| `Language` | ✓ | | `_tfk8101t` | `langu` | `LANG(1)` | Language Key |
| `CABllbleItmClassText` |  | | `_tfk8101t` | `bitcat_txt` | `CHAR(50)` | Name of Billable Item Class |
| `_CABllbleItmClass` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABllbleItmClass` | `I_CABllbleItmClass` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Klassen der abr. Positionen (Texte)'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABllbleItmClass',
  sapObjectNodeType.name: 'ContrAcctgBllbleItemClassText',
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

define view entity I_CABllbleItmClassText
  as select from tfk8101t as _tfk8101t
  association [0..1] to I_CABllbleItmClass as _CABllbleItmClass on $projection.CABllbleItmClass = _CABllbleItmClass.CABllbleItmClass
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABllbleItmClass'
  key _tfk8101t.bitcat as CABllbleItmClass,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk8101t.langu as Language,
      @Semantics.text: true
      _tfk8101t.bitcat_txt as CABllbleItmClassText,
      
      _CABllbleItmClass,
      _Language
}
```
