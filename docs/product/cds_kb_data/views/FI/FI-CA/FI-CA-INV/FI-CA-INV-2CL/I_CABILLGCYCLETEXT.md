---
name: I_CABILLGCYCLETEXT
description: "Cabillgcycletext"
semantic_vi: "Cung cấp mô tả địa phương của chu kỳ thanh toán được sử dụng trong lập hoá đơn FI‑CA, được khóa theo ID chu kỳ và ngôn ngữ."
keywords:
  - "billing cycle"
  - "fi-ca"
  - "invoicing"
  - "localized text"
  - "chu kỳ thanh toán"
  - "hoá đơn"
  - "fi-ca-inv"
  - "text view"
  - "lịch sử thanh toán"
  - "địa phương"
semantic_en: "Provides the localized description of a billing cycle used in FI‑CA invoicing, keyed by cycle ID and language."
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
# I_CABILLGCYCLETEXT

**Cabillgcycletext**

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
| `CABillgCycle` | ✓ | | `_tfk2607t` | `cycle` | `CHAR(4)` | Billing Cycle |
| `Language` | ✓ | | `_tfk2607t` | `langu` | `LANG(1)` | Language Key |
| `CABillgCycleText` |  | | `_tfk2607t` | `text` | `CHAR(50)` | Name of Billing Cycle |
| `_CABillgCycle` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgCycle` | `I_CABillgCycle` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Bezeichnung des Abrechnungszyklus'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgCycle',
  sapObjectNodeType.name: 'ContrAcctgBillingCycleText',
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

define view entity I_CABillgCycleText
  as select from tfk2607t as _tfk2607t

  association [1..1] to I_CABillgCycle as _CABillgCycle on $projection.CABillgCycle = _CABillgCycle.CABillgCycle
  association [0..1] to I_Language     as _Language     on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgCycle'
  key _tfk2607t.cycle as CABillgCycle,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk2607t.langu as Language,
      @Semantics.text: true
      _tfk2607t.text  as CABillgCycleText,

      _CABillgCycle,
      _Language
}
```
