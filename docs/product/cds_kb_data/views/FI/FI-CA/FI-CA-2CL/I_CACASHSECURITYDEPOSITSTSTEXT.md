---
name: I_CACASHSECURITYDEPOSITSTSTEXT
description: "Cacashsecuritydepositststext"
semantic_vi: "Cung cấp mô tả văn bản địa phương hóa cho trạng thái tiền đặt cọc bảo mật tiền mặt trong hệ thống FI‑CA, được sử dụng khi hiển thị hoặc in thông tin trạng thái cho người dùng cuối."
keywords:
  - "fi-ca"
  - "cash security deposit"
  - "status text"
  - "text view"
  - "các trạng thái"
  - "đặt cọc tiền mặt"
  - "fi"
  - "text"
  - "các văn bản"
  - "địa phương hóa"
semantic_en: "Provides the localized text description for a cash security deposit status in the FI‑CA system, used when displaying or printing status information to end users."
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
# I_CACASHSECURITYDEPOSITSTSTEXT

**Cacashsecuritydepositststext**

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
| `CACashSecurityDepositStatus` | ✓ | |  | `cast( left(dd07t.domvalue_l,2 ) as c_status_kk )` | `NUMC(2)` | Cash security deposit status |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CACashSecurityDepositStatusTxt` |  | |  | `cast( ddtext as c_status_text_kk )` | `CHAR(128)` | Status Text of Security Deposit |
| `_CashSecurityDepositStatus` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CashSecurityDepositStatus` | `I_CACashSecurityDepositStatus` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics.technicalName: 'ICACASHSDSTST'

@EndUserText.label: 'Cash Security Deposit Status - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CACashSecurityDepositStatus',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #B,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CACashSecurityDepositStsText
  as select from dd07t

  association [1..1] to I_CACashSecurityDepositStatus as _CashSecurityDepositStatus on $projection.CACashSecurityDepositStatus = _CashSecurityDepositStatus.CACashSecurityDepositStatus
  association [0..1] to I_Language                    as _Language                  on $projection.Language = _Language.Language

{
      @ObjectModel.foreignKey.association: '_CashSecurityDepositStatus'
  key cast( left(dd07t.domvalue_l,2 ) as c_status_kk ) as CACashSecurityDepositStatus,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( ddlanguage as spras preserving type )      as Language,

      @Semantics.text: true
      cast( ddtext as c_status_text_kk )               as CACashSecurityDepositStatusTxt,

      _CashSecurityDepositStatus,
      _Language
}
where
      dd07t.domname  = 'C_STATUS_KK'
  and dd07t.as4local = 'A'
```
