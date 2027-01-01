---
name: I_CABUSPRTNADDLLOCKEXSTCCODET
description: "Cabusprtnaddllockexstccodet"
semantic_vi: "Cung cấp mô tả văn bản của các mã ngoại lệ khóa bổ sung cho đối tác kinh doanh khách hàng trong FI‑CA, được dịch sang ngôn ngữ được chọn. Nó được sử dụng khi hiển thị hoặc xử lý các mã ngoại lệ khóa trong các kịch bản lập hóa đơn hoặc hợp đồng khách hàng."
keywords:
  - "fi-ca"
  - "customer"
  - "business partner"
  - "lock exception"
  - "additional lock"
  - "code text"
  - "đối tác kinh doanh"
  - "mã ngoại lệ"
  - "định nghĩa"
  - "định danh"
  - "định dạng"
semantic_en: "Provides the text description of additional lock exception codes for customer business partners in FI‑CA, translated into the selected language. It is used when displaying or processing lock exception codes in customer billing or contract scenarios."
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
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSPRTNADDLLOCKEXSTCCODET

**Cabusprtnaddllockexstccodet**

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
| `CABusPartnerAddlLockExstcCode` | ✓ | |  | `cast( left( dd07t.domvalue_l, 1 ) as bpl_xaddl_kk preserving type )` | `CHAR(1)` | Business Partner Lock for Dunning / Payment |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CABusPrtnAddlLockExstcCodeText` |  | |  | `cast( ddtext as bpl_xaddl_text_kk preserving type )` | `CHAR(60)` | Description Business Partner Lock for Dunning / Payment |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics.technicalName : 'ICABPADDLOCKECT'

@EndUserText.label: 'BP Additional Lock Existence Code - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CABusPartnerAddlLockExstcCode',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusPrtnAddlLockExstcCodeT
  as select from dd07t

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  key cast( left( dd07t.domvalue_l, 1 ) as bpl_xaddl_kk preserving type ) as CABusPartnerAddlLockExstcCode,

      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( ddlanguage as spras preserving type )                         as Language,
      @Semantics.text
      cast( ddtext as bpl_xaddl_text_kk preserving type )                 as CABusPrtnAddlLockExstcCodeText,

      _Language
}
where
      domname  = 'BPL_XADDL_KK'
  and as4local = 'A'
```
