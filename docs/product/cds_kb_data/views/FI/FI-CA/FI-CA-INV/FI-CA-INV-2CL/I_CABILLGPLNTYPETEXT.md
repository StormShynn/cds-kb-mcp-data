---
name: I_CABILLGPLNTYPETEXT
description: "Cabillgplntypetext"
semantic_vi: "Cung cấp mô tả văn bản địa phương hóa cho loại kế hoạch lập hóa đơn trong kế toán hợp đồng, cho phép người dùng hiển thị tên kế hoạch lập hóa đơn theo ngôn ngữ phù hợp."
keywords:
  - "billing plan type"
  - "kế hoạch lập hóa đơn"
  - "text view"
  - "điều khoản hóa đơn"
  - "contract accounting"
  - "fi-ca"
  - "invoice"
  - "định dạng văn bản"
  - "ngôn ngữ"
  - "fi-ca-inv-2cl"
semantic_en: "Provides the localized text description for a billing plan type used in contract accounting invoicing, allowing users to display the plan type name in the appropriate language."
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
# I_CABILLGPLNTYPETEXT

**Cabillgplntypetext**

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
| `CABillgPlnType` | ✓ | | `_tfk8211t` | `biptype` | `CHAR(5)` | Billing Plan Type |
| `Language` | ✓ | | `_tfk8211t` | `langu` | `LANG(1)` | Language Key |
| `CABillgPlnTypeText` |  | |  | `cast( _tfk8211t.text as biptype_txt_gfn_kk preserving type )` | `CHAR(50)` | Text for Billing Plan Type |
| `_CABillgPlnType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnType` | `I_CABillgPlnType` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Art des Abrechnungsplans (Texte)'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgPlnType',
  sapObjectNodeType.name: 'ContrAcctgBillingPlanTypeText',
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

define view entity I_CABillgPlnTypeText
  as select from tfk8211t as _tfk8211t
  association [0..1] to I_CABillgPlnType as _CABillgPlnType on $projection.CABillgPlnType = _CABillgPlnType.CABillgPlnType
  association [0..1] to I_Language       as _Language       on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgPlnType'
  key _tfk8211t.biptype                                            as CABillgPlnType,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _tfk8211t.langu                                              as Language,
      @Semantics.text: true
      cast( _tfk8211t.text as biptype_txt_gfn_kk preserving type ) as CABillgPlnTypeText,

      _CABillgPlnType,
      _Language
}
```
