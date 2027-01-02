---
name: I_CABILLGSUBPROCESSTEXT
description: "Cabillgsubprocesstext"
semantic_vi: "Cung cấp văn bản mô tả địa phương cho một quy trình phụ thanh toán trong thành phần lập hóa đơn FI‑CA, được sử dụng khi hiển thị hoặc in thông tin quy trình phụ cho người dùng cuối."
keywords:
  - "fi-ca"
  - "invoicing"
  - "billing subprocess"
  - "text view"
  - "localized text"
  - "định nghĩa quy trình phụ"
  - "hóa đơn"
  - "fi-ca invoicing"
  - "text"
  - "subprocess"
  - "địa phương"
semantic_en: "Provides the localized description text for a billing sub‑process in the FI‑CA invoicing component, used when displaying or printing sub‑process information to end users."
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
# I_CABILLGSUBPROCESSTEXT

**Cabillgsubprocesstext**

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
| `CABillgSubprocess` | ✓ | | `_tfk8104t` | `subprocess` | `CHAR(4)` | Subprocess of Billing |
| `Language` | ✓ | | `_tfk8104t` | `langu` | `LANG(1)` | Language Key |
| `CABillgSubprocessText` |  | |  | `cast( _tfk8104t.text as subprocess_txt_gfn_kk preserving type )` | `CHAR(50)` | Text for Subprocess of Billing |
| `_CABillgSubprocess` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgSubprocess` | `I_CABillgSubProcess` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Teilprozess der Abrechnung (Texte)'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgSubprocess',
  sapObjectNodeType.name: 'ContrAcctgBillgSubprocessText',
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

define view entity I_CABillgSubProcessText
  as select from tfk8104t as _tfk8104t
  association [0..1] to I_CABillgSubProcess as _CABillgSubprocess on $projection.CABillgSubprocess = _CABillgSubprocess.CABillgSubprocess
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgSubprocess'
  key _tfk8104t.subprocess                                            as CABillgSubprocess,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk8104t.langu                                                 as Language,
      @Semantics.text: true
      cast( _tfk8104t.text as subprocess_txt_gfn_kk preserving type ) as CABillgSubprocessText,
      
      _CABillgSubprocess,
      _Language
}
```
