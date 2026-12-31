---
name: I_CNSLDTNFUNDHIERARCHYNODE
description: "Cnsldtnfundhierarchynode"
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
# I_CNSLDTNFUNDHIERARCHYNODE

**Cnsldtnfundhierarchynode**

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
| `FinancialManagementArea` | ✓ | |  | `cast (left(_HierarchyNode.HierarchyNodeClass, 4 ) as fincs_financialmanagementarea preserving type )` | `CHAR(4)` | Financial Management Area |
| `CnsldtnFundHierarchy` | ✓ | |  | `cast(_HierarchyNode.UniversalHierarchy as fincs_fundhierarchy preserving type )` | `CHAR(40)` | Fund Hierarchy |
| `HierarchyNode` | ✓ | | `_HierarchyNode` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityEndDate` | ✓ | | `_HierarchyNode` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_HierarchyNode` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | | `_HierarchyNode` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNode` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `Fund` |  | |  | `cast (left(_HierarchyNode.UniversalHierarchyLeafValue, 10 ) as fincs_fund preserving type )` | `CHAR(10)` | Fund |
| `HierarchyNodeSequence` |  | | `_HierarchyNode` | `HierarchyNodeSequence` | `NUMC(6)` | Consolidation Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | | `_HierarchyNode` | `HierarchyNodeLevel` | `NUMC(6)` | Consolidation Hierarchy Level |
| `NodeType` |  | | `_HierarchyNode` | `NodeType` | `CHAR(1)` | Consolidation Hierarchy Node Type |
| `_FinancialManagementArea` | | ✓ | | | | |
| `_Fund` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FinancialManagementArea` | `I_CnsldtnFinManagementArea` | [1..1] |
| `_Fund` | `I_CnsldtnFund` | [0..1] |
| `_Hierarchy` | `I_CnsldtnFundHierarchy` | [1..1] |
| `_Text` | `I_CnsldtnFundHierarchyNodeT` | [0..*] |

## Source Code

```abap
@Analytics: {
  dataExtraction.enabled: true
}
@Hierarchy.parentChild: [{
  recurse: {
    parent: ['ParentNode'],
    child:     ['HierarchyNode']
  },
  siblingsOrder: [{
    by: 'HierarchyNodeSequence',
    direction: #ASC
  }],
  directory: '_Hierarchy'
}]
@AccessControl:{
  authorizationCheck: #MANDATORY
}
@Metadata:{
  ignorePropagatedAnnotations: true
}
@ObjectModel: {
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #B,
    sizeCategory: #M
  },
  dataCategory: #HIERARCHY,
  representativeKey: 'HierarchyNode',
  modelingPattern: #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE
                          ],
  sapObjectNodeType.name: 'CnsldtnFundHierarchyNode'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}

@EndUserText.label: 'Consolidation Fund - Hierarchy Node'

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK" ]  } */
define view entity I_CnsldtnFundHierarchyNode
  as select from P_CnsldtnUnivHierNode_3(P_HierarchyType : 'CS25', P_MasterDataType : 'RFUND' ) as _HierarchyNode

  //  prevent exposure of result set in case the assigned business switch is disabled
    inner join   I_CnsldtnBusinessSwitch                                                        as _BusinessSwitch on  _BusinessSwitch.ConsolidationBusinessSwitch    = 'FINCS_ENABLE_PS_FIELDS'
                                                                                                                   and _BusinessSwitch.CnsldtnBusinessSwitchIsEnabled = 'X'

  association [1..1] to I_CnsldtnFinManagementArea  as _FinancialManagementArea on  $projection.FinancialManagementArea = _FinancialManagementArea.FinancialManagementArea


  association [0..1] to I_CnsldtnFund               as _Fund                    on  $projection.FinancialManagementArea = _Fund.FinancialManagementArea
                                                                                and $projection.Fund                    = _Fund.Fund

  association [1..1] to I_CnsldtnFundHierarchy      as _Hierarchy               on  $projection.FinancialManagementArea = _Hierarchy.FinancialManagementArea
                                                                                and $projection.CnsldtnFundHierarchy    = _Hierarchy.CnsldtnFundHierarchy
                                                                                and $projection.ValidityEndDate         = _Hierarchy.ValidityEndDate

  association [0..*] to I_CnsldtnFundHierarchyNodeT as _Text                    on  $projection.FinancialManagementArea = _Text.FinancialManagementArea
                                                                                and $projection.CnsldtnFundHierarchy    = _Text.CnsldtnFundHierarchy
                                                                                and $projection.HierarchyNode           = _Text.HierarchyNode
                                                                                and $projection.Fund                    = ''

{
         @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
         @ObjectModel.foreignKey.association: '_FinancialManagementArea'
         @Consumption.valueHelpDefinition: [{
           entity: {
             name: 'I_CnsldtnFinManagementAreaVH',
             element: 'FinancialManagementArea'
           }
         }]
  key    cast (left(_HierarchyNode.HierarchyNodeClass, 4  ) as fincs_financialmanagementarea preserving type ) as FinancialManagementArea,

         @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
         @ObjectModel: {
           foreignKey.association: '_Hierarchy'
         //sapObjectNodeTypeReference: 'CnsldtnFundHierarchy'
         }
  key    cast(_HierarchyNode.UniversalHierarchy as fincs_fundhierarchy preserving type )                       as CnsldtnFundHierarchy,

         @ObjectModel.text.association: '_Text'
  key    _HierarchyNode.HierarchyNode,

         @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
         @Semantics.businessDate.to: true
  key    _HierarchyNode.ValidityEndDate,

         @Semantics.businessDate.from: true
         _HierarchyNode.ValidityStartDate,

         _HierarchyNode.ParentNode,

         _HierarchyNode.HierarchyVersion,

         @ObjectModel: {
           foreignKey.association: '_Fund'
         //sapObjectNodeTypeReference: 'CnsldtnFund'
         }
         @Consumption.valueHelpDefinition: [{
           entity: {
             name: 'I_CnsldtnFundVH',
             element: 'Fund'},
           additionalBinding: [{ localElement: 'FinancialManagementArea', element: 'FinancialManagementArea', usage: #FILTER_AND_RESULT }]
         }]
         cast (left(_HierarchyNode.UniversalHierarchyLeafValue, 10 ) as fincs_fund preserving type )           as Fund,

         _HierarchyNode.HierarchyNodeSequence,
         _HierarchyNode.HierarchyNodeLevel,
         _HierarchyNode.NodeType,


         /* associations */
         _Text,
         _Fund,
         _Hierarchy,
         _FinancialManagementArea
};
```
