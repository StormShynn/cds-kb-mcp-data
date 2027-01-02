---
name: I_PLANNINGLEVEL
description: "Planninglevel"
app_component: FIN-FSCM-CLM-FQM-2CL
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
  - FIN
  - FIN-FSCM
  - FIN-FSCM-CLM
  - interface-view
  - component:FIN-FSCM-CLM-FQM-2CL
  - lob:Other
---
# I_PLANNINGLEVEL

**Planninglevel**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-CLM-FQM-2CL` |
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
| `PlanningLevel` | ✓ | |  | `ebene` | `CHAR(2)` | Planning Level |
| `PlanningLevelSourceSymbol` |  | |  | `orign` | `CHAR(3)` | Source Symbol |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_PlanningLevelText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Planning Level' //same as DDL description
@Analytics.dataCategory: #DIMENSION //or #CUBE or #FACT
@VDM.viewType: #BASIC
@Search.searchable: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@AbapCatalog.sqlViewName: 'IPLANNINGLEVEL' //must start with "I"
@ObjectModel.representativeKey: 'PlanningLevel'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #META
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.sapObjectNodeType.name: 'CashFlowPlanningLevel'
@ObjectModel.supportedCapabilities:[ #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET ]
@ObjectModel.modelingPattern:[ #ANALYTICAL_CUBE ]
define view I_PlanningLevel //must start with "I_"; same as DDL source name in upper-camelcase notation
as select from t036
association[0..*] to I_PlanningLevelText as _Text on $projection.PlanningLevel = _Text.PlanningLevel
{
   @Search.defaultSearchElement: true
   @ObjectModel.text.association: '_Text'
   key ebene as PlanningLevel,
   //orign as ResourceSectionType, // add by Shiwei 2017.8.10
   orign as PlanningLevelSourceSymbol,
   _Text
}
```
