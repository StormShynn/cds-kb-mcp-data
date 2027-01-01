---
name: I_CAAUTHORIZATIONGROUPOBJECTT
description: "Caauthorizationgroupobjectt"
semantic_vi: "Cung cấp văn bản địa phương hóa cho đối tượng nhóm quyền truy cập tài khoản khách hàng, được sử dụng trong FI‑CA để hiển thị tên có thể đọc được cho các nhóm quyền trong giao diện người dùng và báo cáo."
keywords:
  - "authorization group"
  - "customer account"
  - "fi-ca"
  - "localized text"
  - "đối tượng nhóm quyền"
  - "tài khoản khách hàng"
  - "địa phương hóa"
  - "bảng văn bản"
semantic_en: "Provides the localized text for a customer account authorization group object, used in FI‑CA to display readable names for authorization groups in user interfaces and reports."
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
# I_CAAUTHORIZATIONGROUPOBJECTT

**Caauthorizationgroupobjectt**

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
| `CAAuthorizationGroupObject` | ✓ | |  | `bgobj` | `CHAR(10)` | Authorization Group Object |
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `CAAuthorizationGroupObjectText` |  | |  | `text` | `CHAR(50)` | Description of Authorization Group Object |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics.technicalName: 'ICAAUGRPOBJT'

@EndUserText.label: 'Authorization Group Object - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CAAuthorizationGroupObject',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAAuthorizationGroupObjectT
  as select from tfk_bgobjt

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  key bgobj as CAAuthorizationGroupObject,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key langu as Language,

      @Semantics.text
      text  as CAAuthorizationGroupObjectText,

      _Language
}
```
