---
name: I_CABILLGPLNITMPRCDATETYPETEXT
description: "Cabillgplnitmprcdatetypetext"
semantic_vi: "Cung cấp mô tả văn bản cho kiểu ngày giá của mục kế hoạch lập hóa đơn trong lĩnh vực lập hóa đơn FI‑CA, được sử dụng khi hiển thị hoặc in chi tiết kế hoạch lập hóa đơn trong khu vực tài khoản khách hàng."
keywords:
  - "billing plan"
  - "price date type"
  - "text view"
  - "fi-ca"
  - "invoice"
  - "kế hoạch lập hóa đơn"
  - "ngày giá"
  - "mô tả văn bản"
  - "customer account"
  - "định dạng văn bản"
semantic_en: "Provides the text description for a billing plan item price date type in the FI‑CA invoicing domain, used when displaying or printing billing plan details in the customer account area."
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
# I_CABILLGPLNITMPRCDATETYPETEXT

**Cabillgplnitmprcdatetypetext**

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
| `CABillgPlnItemPriceDateType` | ✓ | |  | `cast ( substring( dd07t.domvalue_l,1,1 ) as bip_price_date_type_kk preserving type )` | `CHAR(1)` | Type of Pricing Date |
| `Language` | ✓ | |  | `cast ( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CABillgPlnItmPrcDateTypeText` |  | |  | `cast ( ddtext as bip_price_date_type_txt_gfn_kk preserving type )` | `CHAR(60)` | Text for Type of Pricing Date |
| `_CABillgPlnItmPrcDateType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnItmPrcDateType` | `I_CABillgPlnItmPrcDateType` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@Analytics.technicalName: 'ICABIPITMPRCDAT'
@EndUserText.label: 'Abr Pln Art Preisfindungsdatums - Txt'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgPlnItemPriceDateType',
  sapObjectNodeType.name: 'CABillgPlnItmPrcDateTypeTxt',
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

define view entity I_CABillgPlnItmPrcDateTypeText
  as select from dd07t
  association [1..1] to I_CABillgPlnItmPrcDateType as _CABillgPlnItmPrcDateType on $projection.CABillgPlnItemPriceDateType = _CABillgPlnItmPrcDateType.CABillgPlnItemPriceDateType
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgPlnItmPrcDateType'
  key cast ( substring( dd07t.domvalue_l,1,1 ) as bip_price_date_type_kk preserving type ) as CABillgPlnItemPriceDateType,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast ( ddlanguage as spras preserving type )                                         as Language,
      @Semantics.text: true
      cast ( ddtext as bip_price_date_type_txt_gfn_kk preserving type )                    as CABillgPlnItmPrcDateTypeText,
      
      _CABillgPlnItmPrcDateType,
      _Language
}
where
      domname  = 'BIP_PRICE_DATE_TYPE_KK'
  and as4local = 'A'
```
