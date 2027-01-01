---
name: I_CABILLGDOCORIGINPROCESSTEXT
description: "Cabillgdocoriginprocesstext"
semantic_vi: "Cung cấp văn bản địa phương cho quy trình xuất phát tài liệu thanh toán trong FI‑CA, được sử dụng khi hiển thị hoặc chỉnh sửa mô tả quy trình trong giao diện người dùng hoặc báo cáo."
keywords:
  - "fi-ca"
  - "billing document"
  - "origin process"
  - "text view"
  - "đơn thanh toán"
  - "quy trình xuất phát"
  - "địa phương"
  - "reporting"
semantic_en: "Provides the localized text for a billing document origin process in FI‑CA, used when displaying or editing the process description in user interfaces or reports."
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
# I_CABILLGDOCORIGINPROCESSTEXT

**Cabillgdocoriginprocesstext**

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
| `CABillgDocOriginProcess` | ✓ | | `_tfk2641t` | `srcprocess` | `NUMC(4)` | Origin Process of Billing Document |
| `Language` | ✓ | | `_tfk2641t` | `spras` | `LANG(1)` | Language Key |
| `CABillgDocOriginProcessText` |  | |  | `cast( _tfk2641t.srcproctext as srcproctext_gfn_kk preserving type )` | `CHAR(50)` | Text for Origin Process of Billing Document |
| `_CABillgDocOriginProcess` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgDocOriginProcess` | `I_CABillgDocOriginProcess` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.technicalName: 'ICA2641T'
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Herkunftsprozess des Abr.belegs (Texte)'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgDocOriginProcess',
  sapObjectNodeType.name: 'ContrAcctgBillgDocOrignProcTxt',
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

define view entity I_CABillgDocOriginProcessText
  as select from tfk2641t as _tfk2641t
  association [0..1] to I_CABillgDocOriginProcess as _CABillgDocOriginProcess on $projection.CABillgDocOriginProcess = _CABillgDocOriginProcess.CABillgDocOriginProcess
  association [0..1] to I_Language                as _Language                on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgDocOriginProcess'
  key _tfk2641t.srcprocess                                                as CABillgDocOriginProcess,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk2641t.spras                                                     as Language,
      @Semantics.text: true
      cast( _tfk2641t.srcproctext as srcproctext_gfn_kk preserving type ) as CABillgDocOriginProcessText,

      _CABillgDocOriginProcess,
      _Language
}
```
