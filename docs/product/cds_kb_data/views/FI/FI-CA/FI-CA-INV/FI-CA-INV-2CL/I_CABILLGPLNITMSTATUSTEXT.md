---
name: I_CABILLGPLNITMSTATUSTEXT
description: "Cabillgplnitmstatustext"
semantic_vi: "Cung cấp mô tả địa phương cho trạng thái mục kế hoạch lập hóa đơn trong lập hóa đơn FI‑CA, cho phép các ứng dụng hiển thị văn bản trạng thái theo ngôn ngữ của người dùng."
keywords:
  - "billing plan"
  - "status text"
  - "fi-ca"
  - "invoicing"
  - "localized text"
  - "mô tả trạng thái"
  - "lập hóa đơn"
  - "fi-ca invoicing"
semantic_en: "Provides the localized description for a billing plan item status in FI‑CA invoicing, enabling applications to display the status text in the user’s language."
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
  - status
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGPLNITMSTATUSTEXT

**Cabillgplnitmstatustext**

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
| `CABillgPlnItemStatus` | ✓ | |  | `cast( substring(dd07t.domvalue_l, 1, 1) as bipitem_status_kk preserving type )` | `CHAR(1)` | Status of Billing Plan Item |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CABillgPlnItmStatusText` |  | |  | `cast( ddtext as bipitem_status_txt_gfn_kk preserving type )` | `CHAR(60)` | Text for Status of Billing Plan Item |
| `_CABillgPlnItmStatus` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnItmStatus` | `I_CABillgPlnItmStatus` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Status der Abrechnungsplanposition Text'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgPlnItemStatus',
  sapObjectNodeType.name: 'ContrAcctgBillgPlnItmStsText',
  supportedCapabilities: [
    #CDS_MODELING_ASSOCIATION_TARGET,
    #CDS_MODELING_DATA_SOURCE,
    #EXTRACTION_DATA_SOURCE,
    #LANGUAGE_DEPENDENT_TEXT,
    #SQL_DATA_SOURCE
  ],
  usageType: {
    dataClass: #META,
    serviceQuality: #A,
    sizeCategory: #S
  }
}
@VDM.viewType: #BASIC

define view entity I_CABillgPlnItmStatusText
  as select from dd07t
  association [0..1] to I_CABillgPlnItmStatus as _CABillgPlnItmStatus on $projection.CABillgPlnItemStatus = _CABillgPlnItmStatus.CABillgPlnItemStatus
  association [0..1] to I_Language            as _Language            on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgPlnItmStatus'
  key cast( substring(dd07t.domvalue_l, 1, 1) as bipitem_status_kk preserving type ) as CABillgPlnItemStatus,

      @ObjectModel.foreignKey.association: '_Language'
      @Semantics.language: true
  key cast( ddlanguage as spras preserving type )                                    as Language,

      @Semantics.text: true
      cast( ddtext as bipitem_status_txt_gfn_kk preserving type )                    as CABillgPlnItmStatusText,

      //Associations
      _CABillgPlnItmStatus,
      _Language
}

where
      domname  = 'BIPITEM_STATUS_KK'
  and as4local = 'A';
```
