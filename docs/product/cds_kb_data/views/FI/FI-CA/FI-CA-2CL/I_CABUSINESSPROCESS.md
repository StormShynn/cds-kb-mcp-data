---
name: I_CABUSINESSPROCESS
description: "Cabusinessprocess"
semantic_vi: "Cung cấp các mã định danh quy trình kinh doanh trong lĩnh vực kế toán hợp đồng và vùng ứng dụng tương ứng cho mục đích báo cáo và tích hợp."
keywords:
  - "contract accounting"
  - "business process"
  - "application area"
  - "fi-ca"
  - "fi"
  - "kế toán hợp đồng"
  - "quy trình kinh doanh"
  - "lĩnh vực tài chính"
semantic_en: "Provides contract accounting business process identifiers and their application areas for reporting and integration purposes."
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
# I_CABUSINESSPROCESS

**Cabusinessprocess**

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
| `CABusinessProcess` | ✓ | |  | `proid` | `CHAR(2)` | Process Code (Example: Dunning, Payment) |
| `CAApplicationArea` |  | |  | `cast( applkc as applk_kk preserving type )` | `CHAR(1)` | Application Area |
| `_Text` | | ✓ | | | | |
| `_ApplArea` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CABusinessProcessText` | [0..*] |
| `_ApplArea` | `I_CAApplicationArea` | [1..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Lock Process'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CABusinessProcess',
                sapObjectNodeType.name: 'ContrAcctgBusinessProcess',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusinessProcess
  as select from tfk080f

  association [0..*] to I_CABusinessProcessText as _Text     on $projection.CABusinessProcess = _Text.CABusinessProcess
  association [1..1] to I_CAApplicationArea     as _ApplArea on $projection.CAApplicationArea = _ApplArea.CAApplicationArea

{
      @ObjectModel.text.association: '_Text'
  key proid                                      as CABusinessProcess,

      @ObjectModel.foreignKey.association: '_ApplArea'
      cast( applkc as applk_kk preserving type ) as CAApplicationArea,

      _Text,
      _ApplArea
}
```
