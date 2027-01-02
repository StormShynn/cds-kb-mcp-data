---
name: I_CABUSTRANSPROCESSTEXT
description: "Cabustransprocesstext"
semantic_vi: "Cung cấp tên và mô tả địa phương của một CABusinessTransactionProcess trong FI‑CA, được sử dụng khi hiển thị thông tin quy trình cho người dùng."
keywords:
  - "cabuustransprocesstext"
  - "cabuustransprocess"
  - "fi-ca"
  - "text view"
  - "định danh quy trình"
  - "địa phương hóa"
  - "process name"
  - "process description"
  - "các giao dịch tài chính"
semantic_en: "Provides the localized name and description of a CABusinessTransactionProcess in FI‑CA, used when displaying process information to users."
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
  - text-view
  - text
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSTRANSPROCESSTEXT

**Cabustransprocesstext**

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
| `CABusinessTransactionProcess` | ✓ | |  | `cast( left( dd07t.domvalue_l, 8 ) as evl_proid_kk preserving type )` | `CHAR(8)` | Business Transaction: Process Identification |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CABusTransProcessName` |  | |  | `cast( ddtext as evl_proid_text_kk preserving type )` | `CHAR(60)` | Description for Process Identification of BT |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Transaction Process - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CABusinessTransactionProcess',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusTransProcessText
  as select from dd07t

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  key cast( left( dd07t.domvalue_l, 8 ) as evl_proid_kk preserving type ) as CABusinessTransactionProcess,

      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( ddlanguage as spras preserving type )                         as Language,

      @Semantics.text
      cast( ddtext as evl_proid_text_kk preserving type )                 as CABusTransProcessName,

      _Language
}
where
      domname  = 'EVL_PROID_KK'
  and as4local = 'A'
```
