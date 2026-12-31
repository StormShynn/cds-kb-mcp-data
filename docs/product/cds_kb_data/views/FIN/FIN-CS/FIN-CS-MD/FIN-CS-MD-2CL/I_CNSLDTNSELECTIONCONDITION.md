---
name: I_CNSLDTNSELECTIONCONDITION
description: "Cnsldtnselectioncondition"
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
  - pricing-condition
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNSELECTIONCONDITION

**Cnsldtnselectioncondition**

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
| `ConsolidationSelection` | ✓ | |  | `cast(left(_Source.FinancialSelection, 20) as fincs_consolidationselection preserving type)` | `CHAR(20)` | Consolidation Selection |
| `FinSelectionConditionSequence` | ✓ | | `_Source` | `FinSelectionConditionSequence` | `NUMC(4)` | Selection Condition Sequence |
| `FinSelectionConditionDimension` |  | | `_Source` | `FinSelectionConditionDimension` | `CHAR(30)` | Selection Condition Dimension |
| `FinSelCndnDimensionAccessPath` |  | | `_Source` | `FinSelCndnDimensionAccessPath` | `CHAR(255)` | Selection Condition Dimension Access Path |
| `FinSelCndnDimensionAccessType` |  | | `_Source` | `FinSelCndnDimensionAccessType` | `CHAR(1)` | Selection Condition Dimension Access Type |
| `FinSelectionConditionRangeSign` |  | | `_Source` | `FinSelectionConditionRangeSign` | `CHAR(1)` | Selection Condition Range Sign |
| `FinSelConditionRangeOption` |  | | `_Source` | `FinSelConditionRangeOption` | `CHAR(2)` | Selection Condition Range Option |
| `FinSelConditionRangeLowValue` |  | | `_Source` | `FinSelConditionRangeLowValue` | `CHAR(100)` | Selection Condition Range Low Value |
| `FinSelConditionRangeHighValue` |  | | `_Source` | `FinSelConditionRangeHighValue` | `CHAR(100)` | Selection Condition Range High Value |
| `FinancialSelection` |  | | `_Source` | `FinancialSelection` | `CHAR(32)` | Selection |
| `_Selection` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Selection` | `I_CnsldtnSelection` | [1..1] |

## Source Code

```abap
@Analytics: {
  technicalName: 'ICNSLDTNSELECTIONCONDITION',
  dataExtraction.enabled: true
}
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Metadata:{
  allowExtensions:true,
  ignorePropagatedAnnotations: true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #M },
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE ],
  sapObjectNodeType.name: 'CnsldtnSelectionCondition'
}
@Search.searchable: true
@VDM: {
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Consolidation Selection Condition'

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK" ]  } */
define view entity I_CnsldtnSelectionCondition
  as select from I_FinancialSelectionCondition as _Source

    inner join   I_FinancialSelection          as _Main
      on  _Main.FinancialSelection             = _Source.FinancialSelection
      and _Main.FinancialSelectionCategory     = 'CS_SEL'
      and _Main.FinancialSelectionIsActive     = 'X'
      and _Main.FinancialSelectionIsGenerated is initial

  association [1..1] to I_CnsldtnSelection as _Selection on $projection.ConsolidationSelection = _Selection.ConsolidationSelection

{
      @Consumption.valueHelpDefinition: [ { entity: { name: 'I_CnsldtnSelectionVH', element: 'ConsolidationSelection' } } ]
      @ObjectModel.foreignKey.association: '_Selection'
  key cast(left(_Source.FinancialSelection, 20) as fincs_consolidationselection preserving type) as ConsolidationSelection,

  key _Source.FinSelectionConditionSequence,

      _Source.FinSelectionConditionDimension,
      _Source.FinSelCndnDimensionAccessPath,
      _Source.FinSelCndnDimensionAccessType,
      _Source.FinSelectionConditionRangeSign,
      _Source.FinSelConditionRangeOption,
      _Source.FinSelConditionRangeLowValue,
      _Source.FinSelConditionRangeHighValue,

      @Analytics.hidden: true
      @Consumption.hidden: true
      @Search.defaultSearchElement: true
      @Search.fuzzinessThreshold: 0.8
      @Search.ranking: #HIGH
      _Source.FinancialSelection,

      /* Associations */
      _Selection
}

where _Source.FinancialSelectionCategory = 'CS_SEL';
```
