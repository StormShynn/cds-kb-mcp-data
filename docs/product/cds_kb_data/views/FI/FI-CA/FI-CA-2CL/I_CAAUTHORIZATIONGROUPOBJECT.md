---
name: I_CAAUTHORIZATIONGROUPOBJECT
description: "Caauthorizationgroupobject"
semantic_vi: "Hiển thị bản đồ giữa nhóm quyền truy cập khách hàng và các đối tượng mà nhóm đó kiểm soát trong hệ thống FI‑CA, được sử dụng để xác định các đối tượng mà nhóm có thể truy cập."
keywords:
  - "authorization group"
  - "customer group"
  - "fi-ca"
  - "object mapping"
  - "access control"
  - "nhóm quyền truy cập"
  - "đối tượng"
  - "phân quyền"
semantic_en: "Shows the mapping between customer authorization groups and the objects they control in the FI‑CA system, used to determine which objects a group can access."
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
# I_CAAUTHORIZATIONGROUPOBJECT

**Caauthorizationgroupobject**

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
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CAAuthorizationGroupObjectT` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Authorization Group Object'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CAAuthorizationGroupObject',
                sapObjectNodeType.name: 'ContrAcctgAuthznGroupObject',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAAuthorizationGroupObject
  as select from tfk_bgobj

  association [0..*] to I_CAAuthorizationGroupObjectT as _Text on $projection.CAAuthorizationGroupObject = _Text.CAAuthorizationGroupObject

{
  @ObjectModel.text.association: '_Text'
  key bgobj as CAAuthorizationGroupObject,

  _Text
}
```
