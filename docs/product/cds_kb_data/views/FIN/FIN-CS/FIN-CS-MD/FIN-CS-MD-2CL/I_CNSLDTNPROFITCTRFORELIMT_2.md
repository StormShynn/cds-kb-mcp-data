---
name: I_CNSLDTNPROFITCTRFORELIMT_2
description: "Cnsldtnprofitctrforelimt 2"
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
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNPROFITCTRFORELIMT_2

**Cnsldtnprofitctrforelimt 2**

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
| `Language` | ✓ | |  |  | `LANG(1)` | Language Key |
| `ControllingArea` | ✓ | |  |  | `CHAR(4)` | Controlling Area |
| `ProfitCenter` | ✓ | |  |  | `CHAR(25)` | Consolidation Profit Center for Elimination |
| `ProfitCenterName` |  | |  | `cast( _Source.ProfitCenterName as fincs_elim_profitcentername preserving type )` | `CHAR(50)` | Profit Center for Elimination Description |
| `_ControllingArea` | | ✓ | | | | |
| `_ProfitCenterForElim` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ControllingArea` | `I_CnsldtnControllingArea` | [1..1] |
| `_ProfitCenterForElim` | `I_CnsldtnProfitCenterForElim` | [1..1] |

## Source Code

```abap
@Analytics: {
  dataExtraction.enabled: true,
  technicalName: 'ICCPCFORELIMT2'
}
@AccessControl:{
  authorizationCheck: #MANDATORY
}
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #C,
    sizeCategory: #M
  },
  representativeKey: 'ProfitCenter',
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE,
                           #CDS_MODELING_ASSOCIATION_TARGET,
                           #SQL_DATA_SOURCE,
                           #EXTRACTION_DATA_SOURCE,
                           #LANGUAGE_DEPENDENT_TEXT ],
  sapObjectNodeType.name: 'CnsldtnProfitCenterForElimText'
}
@VDM:{
  viewType: #COMPOSITE,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn Profit Center for Elim - Text'
define view entity I_CnsldtnProfitCtrForElimT_2
  as select from P_CnsldtnPrftCtrForElimT as _Source

  association [1..1] to I_CnsldtnControllingArea     as _ControllingArea     on  $projection.ControllingArea = _ControllingArea.ControllingArea

  association [1..1] to I_CnsldtnProfitCenterForElim as _ProfitCenterForElim on  $projection.ControllingArea = _ProfitCenterForElim.ControllingArea
                                                                             and $projection.ProfitCenter    = _ProfitCenterForElim.ProfitCenter
{
      @ObjectModel.foreignKey.association: '_Language'
      @Semantics.language
  key Language,

      @ObjectModel.foreignKey.association: '_ControllingArea'
      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnControllingAreaVH',
          element: 'ControllingArea'
        }
      }]
  key ControllingArea,

      @ObjectModel.foreignKey.association: '_ProfitCenterForElim'
      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnProfitCenterForElimVH',
          element: 'ProfitCenter'},
        additionalBinding: [{ localElement: 'ControllingArea', element: 'ControllingArea', usage: #FILTER_AND_RESULT }]
      }]
  key ProfitCenter,

      @Semantics.text
      cast( _Source.ProfitCenterName as fincs_elim_profitcentername preserving type ) as ProfitCenterName,


      /* associations */
      _ControllingArea,
      _ProfitCenterForElim,
      _Language
}
```
