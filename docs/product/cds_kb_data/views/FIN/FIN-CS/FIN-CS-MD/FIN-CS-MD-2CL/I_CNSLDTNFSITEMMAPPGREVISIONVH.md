---
name: I_CNSLDTNFSITEMMAPPGREVISIONVH
description: "Cnsldtnfsitemmappgrevisionvh"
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
  - item-level
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNFSITEMMAPPGREVISIONVH

**Cnsldtnfsitemmappgrevisionvh**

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
| `ConsolidationChartOfAccounts` | ✓ | | `_Source` | `ConsolidationChartOfAccounts` | `CHAR(2)` | Consolidation Chart of Accounts |
| `ChartOfAccounts` | ✓ | | `_Source` | `ChartOfAccounts` | `CHAR(4)` | G/L Chart of Accounts |
| `CnsldtnFSItemMapping` | ✓ | | `_Source` | `CnsldtnFSItemMapping` | `CHAR(10)` | Financial Statement Item Mapping |
| `CnsldtnFSItemMappingRevision` | ✓ | | `_Source` | `CnsldtnFSItemMappingRevision` | `CHAR(10)` | Financial Statement Item Mapping Revision |
| `CnsldtnFSItemMappgRevisionText` |  | |  | `cast( _Source._Text[1: Language=$session.system_language].CnsldtnFSItemMappgRevisionText as fincs_description_text_60 preserving type )` | `CHAR(60)` | Description |

## Source Code

```abap
@Analytics: {
//  dataExtraction.enabled: true,
  technicalName: 'ICSFSITEMMAPPGREVISIONVH'
}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata:{
  ignorePropagatedAnnotations: true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #S
  },
  representativeKey: 'CnsldtnFSItemMappingRevision',
  dataCategory: #VALUE_HELP,
  modelingPattern: #VALUE_HELP_PROVIDER,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #VALUE_HELP_PROVIDER ]
}
@Search.searchable: true
@VDM.viewType: #COMPOSITE
@Consumption.ranked:true
@EndUserText.label: 'Consolidation FS Item Mapping Revision'
define view entity I_CnsldtnFSItemMappgRevisionVH
  as select from I_CnsldtnFSItemMappingRevision as _Source

{

      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnChartOfAccountsVH',
          element: 'ConsolidationChartOfAccounts'
        }
      }]
  key _Source.ConsolidationChartOfAccounts,

      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_ChartOfAccountsStdVH', // official value help from accounting
          element: 'ChartOfAccounts'
        }
      }]
  key _Source.ChartOfAccounts,

      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnFSItemMappingVH',
          element: 'CnsldtnFSItemMapping'
        }
      }]
  key _Source.CnsldtnFSItemMapping,

      @ObjectModel.text.element: ['CnsldtnFSItemMappgRevisionText']
      @Search:{
        defaultSearchElement: true,
        ranking: #HIGH,
        fuzzinessThreshold: 0.8
      }
  key _Source.CnsldtnFSItemMappingRevision,

      @Semantics.text
      @Search: {
        defaultSearchElement: true,
        ranking: #LOW,
        fuzzinessThreshold: 0.7
      }
      cast( _Source._Text[1: Language=$session.system_language].CnsldtnFSItemMappgRevisionText as fincs_description_text_60 preserving type ) as CnsldtnFSItemMappgRevisionText

}
```
