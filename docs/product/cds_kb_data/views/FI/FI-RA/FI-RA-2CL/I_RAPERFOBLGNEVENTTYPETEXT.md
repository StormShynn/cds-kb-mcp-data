---
name: I_RAPERFOBLGNEVENTTYPETEXT
description: "Raperfoblgneventtypetext"
app_component: FI-RA-2CL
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
  - FI-RA
  - interface-view
  - text-view
  - text
  - component:FI-RA-2CL
  - lob:Finance
---
# I_RAPERFOBLGNEVENTTYPETEXT

**Raperfoblgneventtypetext**

| Property | Value |
|---|---|
| App Component | `FI-RA-2CL` |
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
| `Language` | ✓ | |  | `language` | `LANG(1)` | Language Key |
| `PerfOblgnEventType` | ✓ | |  | `event_type` | `CHAR(2)` | Event Type |
| `PerfOblgnEventTypeText` |  | |  | `cast(description as farr_cds_event_type_name preserving type)` | `CHAR(60)` | Event Type Name |
| `_RAPerfOblgnEventType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_RAPerfOblgnEventType` | `I_RAPerfObligationEventType` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics.technicalName: 'IRAEVENTTYPETEXT'

@EndUserText.label: 'Event Type - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel.dataCategory: #TEXT
@ObjectModel.representativeKey: 'PerfOblgnEventType'
@ObjectModel.supportedCapabilities: [ #LANGUAGE_DEPENDENT_TEXT,
                                      #SQL_DATA_SOURCE,
                                      #CDS_MODELING_DATA_SOURCE,
                                      #CDS_MODELING_ASSOCIATION_TARGET ]
@ObjectModel.usageType: { serviceQuality: #A, sizeCategory: #S, dataClass: #META }

@VDM.viewType: #BASIC

define view entity I_RAPerfOblgnEventTypeText
  as select from farr_c_evnt_ty_t

  association [1..1] to I_RAPerfObligationEventType as _RAPerfOblgnEventType
    on $projection.PerfOblgnEventType = _RAPerfOblgnEventType.PerfOblgnEventType

  association [0..1] to I_Language                  as _Language
    on $projection.Language = _Language.Language

{
      @ObjectModel.foreignKey.association: '_Language'
      @Semantics.language: true
  key language                                                      as Language,

      @ObjectModel.foreignKey.association: '_RAPerfOblgnEventType'
  key event_type                                                    as PerfOblgnEventType,

      @Semantics.text: true
      cast(description as farr_cds_event_type_name preserving type) as PerfOblgnEventTypeText,

      _Language,
      _RAPerfOblgnEventType

}
```
