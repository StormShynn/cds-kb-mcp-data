---
name: I_CAADJUSTMENTREQUESTREASONT
description: "Caadjustmentrequestreasont"
semantic_vi: "Cung cấp danh sách lý do yêu cầu điều chỉnh cho tài khoản hợp đồng, bao gồm mã lý do và tên địa phương, được sử dụng khi tạo hoặc chỉnh sửa yêu cầu điều chỉnh trong FI‑CA."
keywords:
  - "adjustment request"
  - "reason code"
  - "contract accounts"
  - "fi-ca"
  - "localized name"
  - "caadjustmentrequestreason"
  - "điều chỉnh"
  - "lý do"
  - "tài khoản hợp đồng"
  - "sap fi-ca"
semantic_en: "Provides a list of adjustment request reasons for contract accounts, including reason code and localized name, used when creating or editing adjustment requests in FI‑CA."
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
# I_CAADJUSTMENTREQUESTREASONT

**Caadjustmentrequestreasont**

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
| `CAAdjustmentRequestReason` | ✓ | |  | `argrd` | `CHAR(2)` | Adjustment Request Reason |
| `Language` | ✓ | |  | `spras` | `LANG(1)` | Language Key |
| `CAAdjustmentRequestReasonName` |  | |  | `artxt` | `CHAR(50)` | Name of Adjustment Request Reason |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Adjustment Request Reason - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CAAdjustmentRequestReason',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAAdjustmentRequestReasonT
  as select from tfk069t

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  key argrd as CAAdjustmentRequestReason,
      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
  key spras as Language,

      @Semantics.text
      artxt as CAAdjustmentRequestReasonName,

      _Language
}
```
