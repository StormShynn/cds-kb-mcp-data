---
name: I_CAALTVEXCHANGERATESETCODET
description: "CAALTVExchange RateSETCODET"
semantic_vi: "Cung cấp mô tả địa phương cho mã bộ sưu tập tỷ giá trong FI‑CA, cho phép các ứng dụng hiển thị văn bản mã theo ngôn ngữ của người dùng."
keywords:
  - "exchange rate set code"
  - "mã bộ sưu tập tỷ giá"
  - "localized description"
  - "địa phương hóa"
  - "fi-ca"
  - "tỷ giá"
  - "mã tỷ giá"
  - "định nghĩa mã"
  - "text description"
  - "mô tả văn bản"
semantic_en: "Provides the localized description for exchange‑rate set codes used in FI‑CA, enabling applications to display the code text in the user’s language."
app_component: FI-CA-2CL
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
  - interface-view
  - exchange-rate
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CAALTVEXCHANGERATESETCODET

**CAALTVExchange RateSETCODET**

| Property | Value |
|---|---|
| App Component | `FI-CA-2CL` |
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
| `CAAltvExchangeRateSetCode` | ✓ | |  | `cast( left( dd07t.domvalue_l, 1 ) as xdexr_kk preserving type )` | `CHAR(1)` | Alternative Exchange Rate for Tax Items |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CAAltvExchangeRateSetCodeText` |  | |  | `cast( ddtext as xdexr_text_kk preserving type )` | `CHAR(60)` | Description for Alternative Exchange Rate for Tax Items |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Altv Exchange Rate Set Code - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CAAltvExchangeRateSetCode',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAAltvExchangeRateSetCodeT
  as select from dd07t

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  key cast( left( dd07t.domvalue_l, 1 ) as xdexr_kk preserving type ) as CAAltvExchangeRateSetCode,

      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( ddlanguage as spras preserving type )                     as Language,
      @Semantics.text
      cast( ddtext as xdexr_text_kk preserving type )                 as CAAltvExchangeRateSetCodeText,

      _Language
}
where
      domname  = 'XDEXR_KK'
  and as4local = 'A'
```
