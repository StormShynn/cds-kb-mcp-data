---
name: I_CNSLDTNFSITEMHIERNODE_2
description: "Cnsldtnfsitemhiernode 2"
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
  - item-level
  - component:FIN-CS-MD-2CL
  - lob:Other
---
# I_CNSLDTNFSITEMHIERNODE_2

**Cnsldtnfsitemhiernode 2**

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
| `ConsolidationChartOfAccounts` | ✓ | | `_HierarchyNode` | `ConsolidationChartOfAccounts` | `CHAR(2)` | Consolidation Chart of Accounts |
| `CnsldtnFSItemHierarchy` | ✓ | |  | `cast( substring( _HierarchyNode.UniversalHierarchy, 9, 10 ) as fincs_fsitemhierarchy preserving type )` | `CHAR(10)` | Consolidation Financial Statement Item Hierarchy |
| `HierarchyNode` | ✓ | | `_HierarchyNode` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityEndDate` | ✓ | | `_HierarchyNode` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_HierarchyNode` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | | `_HierarchyNode` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNode` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `CnsldtnFinancialStatementItem` |  | | `_HierarchyNode` | `CnsldtnFinancialStatementItem` | `CHAR(10)` | Consolidation FS Item |
| `HierarchyNodeSequence` |  | | `_HierarchyNode` | `HierarchyNodeSequence` | `NUMC(6)` | Consolidation Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | | `_HierarchyNode` | `HierarchyNodeLevel` | `NUMC(6)` | Consolidation Hierarchy Level |
| `NodeType` |  | | `_HierarchyNode` | `NodeType` | `CHAR(1)` | Consolidation Hierarchy Node Type |
| `SignIsInverted` |  | |  | `cast( case when _GlobalSetting.CnsldtnCustomSignLogicIsActive = 'X' then '' else _HierarchyNode.SignIsInverted end as fincs_signisinverted )` | `CHAR(1)` | Sign is Inverted |
| `_FSItem` | | ✓ | | | | |
| `_CnsldtnChartOfAccounts` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FSItem` | `I_CnsldtnFSItem_2` | [0..1] |
| `_CnsldtnChartOfAccounts` | `I_CnsldtnChartOfAccounts` | [1..1] |
| `_Hierarchy` | `I_CnsldtnFSItemHierarchy_2` | [1..1] |
| `_Text` | `I_CnsldtnFSItemHierNodeText_2` | [0..*] |
| `_GlobalSetting` | `I_CnsldtnGlobalSetting` | [1..1] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCFSITMHIER2',
  compiler.compareFilter: true
  }
@Analytics: {
  dataExtraction.enabled: true
  }
@Hierarchy.parentChild: [{
  recurse:          { parent:    ['ParentNode'],
                      child:     ['HierarchyNode']   },
  siblingsOrder:    [{ by:       'HierarchyNodeSequence',
                      direction: #ASC   }],
  directory:        '_Hierarchy'
}]
@AccessControl.authorizationCheck: #MANDATORY
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata:{
  ignorePropagatedAnnotations:true
  }
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #B,
    sizeCategory: #XL},
  dataCategory: #HIERARCHY,
  representativeKey: 'HierarchyNode',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_DIMENSION ],
    sapObjectNodeType.name: 'CnsldtnFSItemHierarchyNode'
  }
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
  }
@EndUserText.label: 'Consolidation FS Item - Hierarchy Node'

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK", "KEY_CHECK" ]  } */
define view I_CnsldtnFSItemHierNode_2
  as select from P_CnsldtnUnivHierNode_3(P_HierarchyType : 'CS15', P_MasterDataType : 'RITEM' ) as _HierarchyNode

  association [0..1] to I_CnsldtnFSItem_2             as _FSItem                 on  $projection.ConsolidationChartOfAccounts  = _FSItem.ConsolidationChartOfAccounts
                                                                                 and $projection.CnsldtnFinancialStatementItem = _FSItem.CnsldtnFinancialStatementItem

  association [1..1] to I_CnsldtnChartOfAccounts      as _CnsldtnChartOfAccounts on  $projection.ConsolidationChartOfAccounts = _CnsldtnChartOfAccounts.ConsolidationChartOfAccounts

  association [1..1] to I_CnsldtnFSItemHierarchy_2    as _Hierarchy              on  $projection.ConsolidationChartOfAccounts = _Hierarchy.ConsolidationChartOfAccounts
                                                                                 and $projection.CnsldtnFSItemHierarchy       = _Hierarchy.CnsldtnFSItemHierarchy
                                                                                 and $projection.ValidityEndDate              = _Hierarchy.ValidityEndDate

  association [0..*] to I_CnsldtnFSItemHierNodeText_2 as _Text                   on  $projection.ConsolidationChartOfAccounts  = _Text.ConsolidationChartOfAccounts
                                                                                 and $projection.CnsldtnFSItemHierarchy        = _Text.CnsldtnFSItemHierarchy
                                                                                 and $projection.HierarchyNode                 = _Text.HierarchyNode
                                                                                 and $projection.CnsldtnFinancialStatementItem = ''

  association [1..1] to I_CnsldtnGlobalSetting        as _GlobalSetting          on  _GlobalSetting.SequenceNumber = '1'

{
      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel: {
        foreignKey.association: '_CnsldtnChartOfAccounts',
        sapObjectNodeTypeReference: 'ConsolidationChartOfAccounts' }
      @Consumption.valueHelpDefinition: [{ entity: { name: 'I_CnsldtnChartOfAccountsVH',
                                                     element: 'ConsolidationChartOfAccounts' } }]
  key _HierarchyNode.ConsolidationChartOfAccounts,

      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel: {
        foreignKey.association: '_Hierarchy',
        sapObjectNodeTypeReference: 'ConsolidationFSItemHierarchy' }
  key cast( substring( _HierarchyNode.UniversalHierarchy, 9, 10 ) as fincs_fsitemhierarchy preserving type ) as CnsldtnFSItemHierarchy,

      @ObjectModel.text.association: '_Text'
  key _HierarchyNode.HierarchyNode,

      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @Semantics.businessDate.to: true
  key _HierarchyNode.ValidityEndDate,

      @Semantics.businessDate.from: true
      _HierarchyNode.ValidityStartDate,

      _HierarchyNode.ParentNode,

      _HierarchyNode.HierarchyVersion,

      @ObjectModel:{
         foreignKey.association: '_FSItem',
         sapObjectNodeTypeReference: 'CnsldtnFinancialStatementItem' }
      @Consumption.valueHelpDefinition: [{
        entity: { name: 'I_CnsldtnFSItemVH',
                  element: 'CnsldtnFinancialStatementItem' },
        additionalBinding: [{ localElement: 'ConsolidationChartOfAccounts', element: 'ConsolidationChartOfAccounts', usage: #FILTER_AND_RESULT }]
      }]
      _HierarchyNode.CnsldtnFinancialStatementItem,

      _HierarchyNode.HierarchyNodeSequence,

      _HierarchyNode.HierarchyNodeLevel,

      _HierarchyNode.NodeType,

      //  CE2011 sign reversal
      @Semantics.signReversalIndicator: true
      cast(
        case when _GlobalSetting.CnsldtnCustomSignLogicIsActive = 'X'
             then ''
             else _HierarchyNode.SignIsInverted 
        end as fincs_signisinverted ) as SignIsInverted,
      
      
      /* associations */
      _Text,
      _FSItem,
      _Hierarchy,
      _CnsldtnChartOfAccounts
};
```
