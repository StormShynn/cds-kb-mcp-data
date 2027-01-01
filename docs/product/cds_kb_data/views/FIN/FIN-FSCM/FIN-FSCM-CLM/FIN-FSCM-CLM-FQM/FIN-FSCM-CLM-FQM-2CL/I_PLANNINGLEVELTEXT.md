---
name: I_PLANNINGLEVELTEXT
description: "Planningleveltext"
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
  - text-view
  - text
  - component:FIN-FSCM-CLM-FQM-2CL
  - lob:Other
---
# I_PLANNINGLEVELTEXT

**Planningleveltext**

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
| `Language` | ✓ | |  | `spras` | `LANG(1)` | Language Key |
| `PlanningLevelDescription` |  | |  | `cast( ltext as fclm_pl_desc preserving type )` | `CHAR(30)` | Planning Level Description |
| `PlanningLevelName` |  | |  | `cast( ktext as fclm_pl_name preserving type )` | `CHAR(10)` | Planning Level Name |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Planning Level - Text' //same as DDL description
@ObjectModel.dataCategory:#TEXT
@VDM.viewType: #BASIC
@AccessControl.authorizationCheck: #NOT_REQUIRED //or #CHECK
@AbapCatalog.sqlViewName: 'IPLANNINGLEVELT'
@ObjectModel.representativeKey: 'PlanningLevel'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #META
@Metadata.ignorePropagatedAnnotations: true
@Search.searchable: true
@ObjectModel.sapObjectNodeType.name: 'CashFlowPlanningLevel'  
@ObjectModel.supportedCapabilities:[ #LANGUAGE_DEPENDENT_TEXT ]
@ObjectModel.modelingPattern:[ #ANALYTICAL_CUBE ]
define view I_PlanningLevelText //must start with "I_"; same as DDL source name in upper-camelcase notation
as select from  t036t as a
association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{   
    @Search.defaultSearchElement: true
    key ebene as PlanningLevel,
    @Semantics.language: true
    @ObjectModel.foreignKey.association: '_Language' //Inserted by VDM CDS Suite Plugin
    key spras as Language,
    // Display long text instead of short text
    @Semantics.text: true
    @Search: {
      defaultSearchElement: true,
      ranking: #LOW,
      fuzzinessThreshold: 0.8
    }
    cast( ltext as fclm_pl_desc preserving type ) as PlanningLevelDescription,
    @Semantics.text: true
    cast( ktext as fclm_pl_name preserving type ) as PlanningLevelName,
    _Language
}
```
