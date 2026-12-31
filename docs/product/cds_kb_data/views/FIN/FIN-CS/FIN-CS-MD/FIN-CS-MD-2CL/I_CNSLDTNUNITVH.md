---
name: I_CNSLDTNUNITVH
description: "Cnsldtnunitvh"
app_component: FIN-CS-MD-2CL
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
  - FIN-CS
  - FIN-CS-MD
  - interface-view
  - value-help
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNUNITVH

**Cnsldtnunitvh**

| Property | Value |
|---|---|
| App Component | `FIN-CS-MD-2CL` |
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
| `ConsolidationUnit` | ✓ | | `_CnsldtnUnit` | `ConsolidationUnit` | `CHAR(18)` | Consolidation Unit |

## Source Code

```abap
@AccessControl : {
  authorizationCheck: #MANDATORY
}
@Consumption.ranked:true 
@Metadata : {
  ignorePropagatedAnnotations: true
}
@ObjectModel : {
  dataCategory: #VALUE_HELP,
  representativeKey: 'ConsolidationUnit',
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #B,
    sizeCategory: #L
  },
  modelingPattern: #VALUE_HELP_PROVIDER,
  supportedCapabilities: [
    #VALUE_HELP_PROVIDER,
    #CDS_MODELING_DATA_SOURCE,
    #CDS_MODELING_ASSOCIATION_TARGET
  ]
}
@Search : {
  searchable: true
}
@VDM : {
  viewType: #COMPOSITE
}
@EndUserText : {
  label: 'Consolidation Unit'
}
define view entity I_CnsldtnUnitVH
  as select from I_CnsldtnUnit_4 as _CnsldtnUnit

{
      @ObjectModel : {
        text : {
          element: ['ConsolidationUnitText']
        }
      }
      @Search: {
        defaultSearchElement: true,
        fuzzinessThreshold: 0.8,
        ranking: #HIGH
      }
  key _CnsldtnUnit.ConsolidationUnit,


      @Semantics : {
        text: true
      }
      @Search: {
        defaultSearchElement: true,
        fuzzinessThreshold: 0.7,
        ranking: #MEDIUM
      }
      _CnsldtnUnit._Text[1: Language=$session.system_language].ConsolidationUnitText

}
```
