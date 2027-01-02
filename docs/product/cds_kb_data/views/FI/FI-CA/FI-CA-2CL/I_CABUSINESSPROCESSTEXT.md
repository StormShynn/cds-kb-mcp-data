---
name: I_CABUSINESSPROCESSTEXT
description: "Cabusinessprocesstext"
semantic_vi: "Cung cấp tên địa phương của quy trình kinh doanh tài khoản khách hàng trong FI-CA, được sử dụng khi hiển thị hoặc báo cáo tiêu đề quy trình trong giao diện người dùng."
keywords:
  - "fi-ca"
  - "customer account"
  - "business process"
  - "localized text"
  - "tên quy trình"
  - "địa phương"
  - "reporting"
  - "display"
  - "process title"
  - "các quy trình"
  - "tài khoản khách hàng"
semantic_en: "Provides the localized name of a customer account business process for FI-CA, used when displaying or reporting process titles in the user interface."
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
# I_CABUSINESSPROCESSTEXT

**Cabusinessprocesstext**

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
| `Language` | ✓ | |  | `spras` | `LANG(1)` | Language Key |
| `CABusinessProcessName` |  | |  | `ptext` | `CHAR(40)` | Language-Dependent Text in System Settings |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Lock Process - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CABusinessProcess',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, 
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT, 
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusinessProcessText
  as select from tfk080ft

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  key proid as CABusinessProcess,

      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key spras as Language,

      @Semantics.text: true
      ptext as CABusinessProcessName,

      _Language
}
```
