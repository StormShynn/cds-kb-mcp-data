---
name: I_CNSLDTNPROFITCENTERT
description: "CNSLDTNProfit CenterT"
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
  - profit-center
  - component:FIN-CS-MD-2CL
  - lob:Other
  - bo:ProfitCenter
---
# I_CNSLDTNPROFITCENTERT

**CNSLDTNProfit CenterT**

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
| `Language` | ✓ | | `_Source` | `Language` | `LANG(1)` | Language Key |
| `ProfitCenter` | ✓ | |  | `cast( _Source.ProfitCenter as fincs_profitcenter preserving type )` | `CHAR(10)` | Profit Center |
| `ControllingArea` | ✓ | |  | `cast( _Source.ControllingArea as fincs_controllingarea preserving type )` | `CHAR(4)` | Controlling Area |
| `AdditionalMasterDataSource` |  | |  | `cast( _Source.AdditionalMasterDataSource as fincs_masterdatasource preserving type )` | `CHAR(10)` | Consolidation Additional Master Data Source |
| `AdditionalMasterDataText` |  | |  | `cast( _Source.ProfitCenterName as fincs_description_text_20 preserving type )` | `CHAR(20)` | Description |
| `ProfitCenterName` |  | |  | `cast( _Source.ProfitCenterName as fincs_profitcenter_name preserving type )` | `CHAR(20)` | Profit Center Name |
| `CnsldtnIsAdditionalMasterData` |  | |  | `cast( _Source.CnsldtnIsAdditionalMasterData as fincs_isadditionalmasterdata preserving type )` | `CHAR(1)` | Is Additional Master Data |
| `_Language` | | ✓ | | | | |
| `_ControllingArea` | | ✓ | | | | |
| `_ProfitCenter` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [1..1] |
| `_ControllingArea` | `I_CnsldtnControllingArea` | [1..1] |
| `_ProfitCenter` | `I_CnsldtnProfitCenter` | [1..1] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICSPROFITCENTERT'
  }
@Analytics: {
  dataExtraction.enabled: true
}
@AccessControl:{
  authorizationCheck: #MANDATORY
  }
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true

@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #C,
    sizeCategory: #L},
  representativeKey: 'ProfitCenter',
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #LANGUAGE_DEPENDENT_TEXT ],
  sapObjectNodeType.name: 'CnsldtnProfitCenterText'                        
}
@VDM: {
  viewType: #COMPOSITE,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn Combined Profit Center - Text'

define view I_CnsldtnProfitCenterT
  as select distinct from P_CnsldtnProfitCenterT as _Source

    inner join            I_CnsldtnProfitCenter  as _Main on  _Main.ControllingArea               = _Source.ControllingArea
                                                          and _Main.ProfitCenter                  = _Source.ProfitCenter
                                                          and _Main.CnsldtnIsAdditionalMasterData = _Source.CnsldtnIsAdditionalMasterData

  association [1..1] to I_Language               as _Language        on  $projection.Language = _Language.Language

  association [1..1] to I_CnsldtnControllingArea as _ControllingArea on  $projection.ControllingArea = _ControllingArea.ControllingArea

  association [1..1] to I_CnsldtnProfitCenter    as _ProfitCenter    on  $projection.ControllingArea = _ProfitCenter.ControllingArea
                                                                     and $projection.ProfitCenter    = _ProfitCenter.ProfitCenter
{

      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
  key _Source.Language,

      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnProfitCenterVH',
          element: 'ProfitCenter'},
        additionalBinding: [{ localElement: 'ControllingArea', element: 'ControllingArea', usage: #FILTER_AND_RESULT }]
      }]
  key cast( _Source.ProfitCenter as fincs_profitcenter preserving type )                            as ProfitCenter,

      @ObjectModel.foreignKey.association: '_ControllingArea'
      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnControllingAreaVH',
          element: 'ControllingArea'
        }
      }]
  key cast( _Source.ControllingArea as fincs_controllingarea preserving type )                      as ControllingArea,

      @API.element: {releaseState: #DEPRECATED, successor: 'CnsldtnIsAdditionalMasterData'}
      @VDM.lifecycle: {status: #DEPRECATED, successor: 'CnsldtnIsAdditionalMasterData' }
      cast( _Source.AdditionalMasterDataSource as fincs_masterdatasource preserving type )          as AdditionalMasterDataSource,

      @Semantics.text
      @API.element: {releaseState: #DEPRECATED, successor: 'ProfitCenterName'}
      @VDM.lifecycle: {status: #DEPRECATED, successor: 'ProfitCenterName' }
      cast( _Source.ProfitCenterName as fincs_description_text_20 preserving type )                 as AdditionalMasterDataText,

      @Semantics.text
      cast( _Source.ProfitCenterName as fincs_profitcenter_name preserving type )                   as ProfitCenterName,

      cast( _Source.CnsldtnIsAdditionalMasterData as fincs_isadditionalmasterdata preserving type ) as CnsldtnIsAdditionalMasterData,


      /* associations */
      _Language,
      _ControllingArea,
      _ProfitCenter
}
where
  _Source.Language is not null
```
