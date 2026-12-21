---
name: I_CNSLDTNFSITEMBYTIMEVERSION
description: "Cnsldtnfsitembytimeversion"
app_component: FIN-CS-MD-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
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
  - item-level
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNFSITEMBYTIMEVERSION

**Cnsldtnfsitembytimeversion**

| Property | Value |
|---|---|
| App Component | `FIN-CS-MD-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `ConsolidationChartOfAccounts` | ✓ | | `_ByTimeVersion` | `ConsolidationChartOfAccounts` | `CHAR(2)` | Consolidation Chart of Accounts |
| `CnsldtnFinancialStatementItem` | ✓ | | `_ByTimeVersion` | `CnsldtnFinancialStatementItem` | `CHAR(10)` | Consolidation Financial Statement Item |
| `ConsolidationVersion` | ✓ | | `_ByTimeVersion` | `ConsolidationVersion` | `CHAR(3)` | Consolidation Version |
| `FromFiscalYearPeriod` | ✓ | | `_ByTimeVersion` | `FromFiscalYearPeriod` | `NUMC(7)` | From Fiscal Year Period |
| `ToFiscalYearPeriod` |  | | `_ByTimeVersion` | `ToFiscalYearPeriod` | `NUMC(7)` | To Fiscal Year Period |
| `CnsldtnFSItemRole` |  | | `_ByTimeVersion` | `CnsldtnFSItemRole` | `CHAR(30)` | FS Item Role |
| `CnsldtnFSItemDataCollection` |  | | `_ByTimeVersion` | `CnsldtnFSItemDataCollection` | `CHAR(30)` | Data Collection Selection Attribute |
| `CnsldtnFSItemCrcyTranslation` |  | | `_ByTimeVersion` | `CnsldtnFSItemCrcyTranslation` | `CHAR(30)` | Currency Translation Selection Attribute |
| `CnsldtnFSItemElimination` |  | | `_ByTimeVersion` | `CnsldtnFSItemElimination` | `CHAR(30)` | Elimination Selection Attribute |
| `CnsldtnFSItemCashFlow` |  | | `_ByTimeVersion` | `CnsldtnFSItemCashFlow` | `CHAR(30)` | Cash Flow Selection Attribute |
| `CnsldtnFSItemScope` |  | | `_ByTimeVersion` | `CnsldtnFSItemScope` | `CHAR(30)` | Scope Selection Attribute |
| `CnsldtnFSItemCustomerSpecific` |  | | `_ByTimeVersion` | `CnsldtnFSItemCustomerSpecific` | `CHAR(30)` | Other Selection Attribute |
| `CnsldtnEliminationTargetFSItem` |  | | `_ByTimeVersion` | `CnsldtnEliminationTargetFSItem` | `CHAR(10)` | Elimination Target |
| `CnsldtnNCITargetFSItem` |  | | `_ByTimeVersion` | `CnsldtnNCITargetFSItem` | `CHAR(10)` | Non-Controlling Interest Target |
| `CnsldtnPlanningTargetFSItem` |  | | `_ByTimeVersion` | `CnsldtnPlanningTargetFSItem` | `CHAR(10)` | Planning Target |
| `CnsldtnOffsettingTargetFSItem` |  | | `_ByTimeVersion` | `CnsldtnOffsettingTargetFSItem` | `CHAR(10)` | Offsetting Target |
| `_CnsldtnElimTargetFSItem` | | ✓ | | | | |
| `_CnsldtnNCITargetFSItem` | | ✓ | | | | |
| `_CnsldtnPlanningTargetFSItem` | | ✓ | | | | |
| `_CnsldtnOffsettingTargetFSItem` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_CnsldtnFSItemByTimeVersion` | [1..1] |
| `_CnsldtnElimTargetFSItem` | `I_CnsldtnFSItem_2` | [0..1] |
| `_CnsldtnNCITargetFSItem` | `I_CnsldtnFSItem_2` | [0..1] |
| `_CnsldtnPlanningTargetFSItem` | `I_CnsldtnFSItem_2` | [0..1] |
| `_CnsldtnOffsettingTargetFSItem` | `I_CnsldtnFSItem_2` | [0..1] |

## Source Code

```abap
@Analytics: {
  internalName: #LOCAL,
  dataExtraction.enabled: true,
  technicalName: 'ICSFSITEMATVD'
}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata:{
  allowExtensions:true,
  ignorePropagatedAnnotations:true
}
@ObjectModel:{
  usageType: {
    dataClass: #CUSTOMIZING,
    serviceQuality: #D,
    sizeCategory: #L},
  representativeKey: 'CnsldtnFinancialStatementItem',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#ANALYTICAL_DIMENSION ,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #CDS_MODELING_DATA_SOURCE
                          ],
  sapObjectNodeType.name: 'CnsldtnFSItemByTimeVersion'
}
@Search.searchable: true
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
  }
@EndUserText.label: 'Consolidation FS Item by Time Version'

define view entity I_CnsldtnFSItemByTimeVersion
  as select from P_CnsldtnFSItemByTimeVersion as _ByTimeVersion

  //do not expose this association in the projection list of the view
  association [1..1] to E_CnsldtnFSItemByTimeVersion as _Extension                     on  _ByTimeVersion.ConsolidationChartOfAccounts  = _Extension.ConsolidationChartOfAccounts
                                                                                       and _ByTimeVersion.CnsldtnFinancialStatementItem = _Extension.CnsldtnFinancialStatementItem
                                                                                       and _ByTimeVersion.CnsldtnFSItemAttributeVersion = _Extension.CnsldtnFSItemAttributeVersion
                                                                                       and _ByTimeVersion.FromFiscalYearPeriod          = _Extension.FromFiscalYearPeriod

  association [0..1] to I_CnsldtnFSItem_2            as _CnsldtnElimTargetFSItem       on  _CnsldtnElimTargetFSItem.ConsolidationChartOfAccounts  = $projection.ConsolidationChartOfAccounts
                                                                                       and _CnsldtnElimTargetFSItem.CnsldtnFinancialStatementItem = $projection.CnsldtnEliminationTargetFSItem

  association [0..1] to I_CnsldtnFSItem_2            as _CnsldtnNCITargetFSItem        on  _CnsldtnNCITargetFSItem.ConsolidationChartOfAccounts  = $projection.ConsolidationChartOfAccounts
                                                                                       and _CnsldtnNCITargetFSItem.CnsldtnFinancialStatementItem = $projection.CnsldtnNCITargetFSItem

  association [0..1] to I_CnsldtnFSItem_2            as _CnsldtnPlanningTargetFSItem   on  _CnsldtnPlanningTargetFSItem.ConsolidationChartOfAccounts  = $projection.ConsolidationChartOfAccounts
                                                                                       and _CnsldtnPlanningTargetFSItem.CnsldtnFinancialStatementItem = $projection.CnsldtnPlanningTargetFSItem

  association [0..1] to I_CnsldtnFSItem_2            as _CnsldtnOffsettingTargetFSItem on  _CnsldtnOffsettingTargetFSItem.ConsolidationChartOfAccounts  = $projection.ConsolidationChartOfAccounts
                                                                                       and _CnsldtnOffsettingTargetFSItem.CnsldtnFinancialStatementItem = $projection.CnsldtnOffsettingTargetFSItem
{
      @ObjectModel: {
        foreignKey.association: '_CnsldtnChartOfAccounts',
        sapObjectNodeTypeReference: 'ConsolidationChartOfAccounts' }
      @Search:{
        ranking: #MEDIUM,
        fuzzinessThreshold: 0.8
      }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnChartOfAccountsVH', element: 'ConsolidationChartOfAccounts' } }]
  key _ByTimeVersion.ConsolidationChartOfAccounts,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem' }
      @Search:{ defaultSearchElement: true, ranking: #HIGH, fuzzinessThreshold: 0.8 }
      @Consumption.valueHelpDefinition: [{ entity:{ name:'I_CnsldtnFSItemVH', element:'CnsldtnFinancialStatementItem'},
        additionalBinding: [ { localElement: 'ConsolidationChartOfAccounts', element: 'ConsolidationChartOfAccounts', usage: #FILTER_AND_RESULT }]
      }]
  key _ByTimeVersion.CnsldtnFinancialStatementItem,

      @ObjectModel:{
        foreignKey.association: '_CnsldtnVersion',
        sapObjectNodeTypeReference: 'ConsolidationVersion' }
      @Search:{ ranking: #MEDIUM, fuzzinessThreshold: 0.8 }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnVersionVH', element: 'ConsolidationVersion' } }]
  key _ByTimeVersion.ConsolidationVersion,

      @Semantics.fiscal.yearPeriod: true
  key _ByTimeVersion.FromFiscalYearPeriod,

      @Semantics.fiscal.yearPeriod: true
      _ByTimeVersion.ToFiscalYearPeriod,

      // selection attributes
      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemRole',
        foreignKey.association: '_CnsldtnFSItemRole' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemRoleVH', element: 'CnsldtnFSItemRole' } }]
      _ByTimeVersion.CnsldtnFSItemRole,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemDataCollection',
        foreignKey.association: '_CnsldtnFSItemDataColl' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemDataCollVH', element: 'CnsldtnFSItemDataCollection' } }]
      _ByTimeVersion.CnsldtnFSItemDataCollection,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemCrcyTranslation',
        foreignKey.association: '_CnsldtnFSItemCrcyTrnsltn' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemCrcyTrnsltnVH', element: 'CnsldtnFSItemCrcyTranslation' } }]
      _ByTimeVersion.CnsldtnFSItemCrcyTranslation,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemElimination',
        foreignKey.association: '_CnsldtnFSItemElimination' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemEliminationVH', element: 'CnsldtnFSItemElimination' } }]
      _ByTimeVersion.CnsldtnFSItemElimination,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemCashFlow',
        foreignKey.association: '_CnsldtnFSItemCashFlow' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemCashFlowVH', element: 'CnsldtnFSItemCashFlow' } }]
      _ByTimeVersion.CnsldtnFSItemCashFlow,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemScope',
        foreignKey.association: '_CnsldtnFSItemScope' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemScopeVH', element: 'CnsldtnFSItemScope' } }]
      _ByTimeVersion.CnsldtnFSItemScope,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnFSItemCustomerSpecific',
        foreignKey.association: '_CnsldtnFSItemCustSpcfc' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnFSItemCustSpcfcVH', element: 'CnsldtnFSItemCustomerSpecific' } }]
      _ByTimeVersion.CnsldtnFSItemCustomerSpecific,

      @ObjectModel: { sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem' }
      @Consumption.valueHelpDefinition: [{ entity:{ name:'I_CnsldtnFSItemVH', element:'CnsldtnFinancialStatementItem'},
        additionalBinding: [ { localElement: 'ConsolidationChartOfAccounts', element: 'ConsolidationChartOfAccounts', usage: #FILTER_AND_RESULT }]
      }]
      _ByTimeVersion.CnsldtnEliminationTargetFSItem,

      @ObjectModel: { sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem' }
      @Consumption.valueHelpDefinition: [{ entity:{ name:'I_CnsldtnFSItemVH', element:'CnsldtnFinancialStatementItem'},
        additionalBinding: [ { localElement: 'ConsolidationChartOfAccounts', element: 'ConsolidationChartOfAccounts', usage: #FILTER_AND_RESULT }]
      }]
      _ByTimeVersion.CnsldtnNCITargetFSItem,

      @ObjectModel: { sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem' }
      @Consumption.valueHelpDefinition: [{ entity:{ name:'I_CnsldtnFSItemVH', element:'CnsldtnFinancialStatementItem'},
        additionalBinding: [ { localElement: 'ConsolidationChartOfAccounts', element: 'ConsolidationChartOfAccounts', usage: #FILTER_AND_RESULT }]
      }]
      _ByTimeVersion.CnsldtnPlanningTargetFSItem,

      @ObjectModel: { sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem' }
      @Consumption.valueHelpDefinition: [{ entity:{ name:'I_CnsldtnFSItemVH', element:'CnsldtnFinancialStatementItem'},
        additionalBinding: [ { localElement: 'ConsolidationChartOfAccounts', element: 'ConsolidationChartOfAccounts', usage: #FILTER_AND_RESULT }]
      }]
      _ByTimeVersion.CnsldtnOffsettingTargetFSItem,


      /* associations */
      _ByTimeVersion._CnsldtnChartOfAccounts,
      _ByTimeVersion._CnsldtnVersion,
      _CnsldtnElimTargetFSItem,
      _CnsldtnNCITargetFSItem,
      _CnsldtnPlanningTargetFSItem,
      _CnsldtnOffsettingTargetFSItem,

      //selection attributes
      _ByTimeVersion._CnsldtnFSItemRole,
      _ByTimeVersion._CnsldtnFSItemDataColl,
      _ByTimeVersion._CnsldtnFSItemCrcyTrnsltn,
      _ByTimeVersion._CnsldtnFSItemElimination,
      _ByTimeVersion._CnsldtnFSItemCashFlow,
      _ByTimeVersion._CnsldtnFSItemScope,
      _ByTimeVersion._CnsldtnFSItemCustSpcfc
}
```
