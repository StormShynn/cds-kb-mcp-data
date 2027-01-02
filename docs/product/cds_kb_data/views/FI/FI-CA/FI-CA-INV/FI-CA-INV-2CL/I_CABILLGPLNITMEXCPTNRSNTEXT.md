---
name: I_CABILLGPLNITMEXCPTNRSNTEXT
description: "Cabillgplnitmexcptnrsntext"
semantic_vi: "Cung cấp văn bản địa phương hóa cho lý do ngoại lệ mục kế hoạch thanh toán trong lập hóa đơn FI‑CA, cho phép người dùng hiển thị mô tả lý do theo ngôn ngữ đã chọn."
keywords:
  - "billing plan"
  - "exception reason"
  - "text view"
  - "fi-ca"
  - "invoice"
  - "điều kiện ngoại lệ"
  - "định nghĩa văn bản"
  - "lịch sử hóa đơn"
semantic_en: "Provides the localized text for a billing plan item exception reason used in FI‑CA invoicing, allowing users to display the reason description in the selected language."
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
# I_CABILLGPLNITMEXCPTNRSNTEXT

**Cabillgplnitmexcptnrsntext**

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
| `CABillgPlnItmExcptnReason` | ✓ | |  | `item_excreason` | `CHAR(2)` | Reason for Adjusting a Billing Plan Item |
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `CABillgPlnItmExcptnRsnText` |  | |  | `cast(text as bip_item_excreason_txt_gfn_kk preserving type )` | `CHAR(50)` | Text for Adjustment Reason for Billing Plan Item |
| `_CABillgPlnItmExcptnReason` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnItmExcptnReason` | `I_CABillgPlnItmExcptnReason` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Billing Plan Item Exception Reason - Txt'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgPlnItmExcptnReason',
  sapObjectNodeType.name: 'CABillgPlnItmExcptnRsnTxt',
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

define view entity I_CABillgPlnItmExcptnRsnText
  as select from tfk8205et
  association [0..1] to I_CABillgPlnItmExcptnReason as _CABillgPlnItmExcptnReason on $projection.CABillgPlnItmExcptnReason = _CABillgPlnItmExcptnReason.CABillgPlnItmExcptnReason
  association [0..1] to I_Language                  as _Language                  on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgPlnItmExcptnReason'
  key item_excreason                                               as CABillgPlnItmExcptnReason,
      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
  key langu                                                        as Language,
      @Semantics.text
      cast(text as bip_item_excreason_txt_gfn_kk preserving type ) as CABillgPlnItmExcptnRsnText,
      
      _CABillgPlnItmExcptnReason,
      _Language

}
```
