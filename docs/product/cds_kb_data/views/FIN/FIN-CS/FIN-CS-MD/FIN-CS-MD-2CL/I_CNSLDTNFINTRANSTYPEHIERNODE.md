---
name: I_CNSLDTNFINTRANSTYPEHIERNODE
description: "Cnsldtnfintranstypehiernode"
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
# I_CNSLDTNFINTRANSTYPEHIERNODE

**Cnsldtnfintranstypehiernode**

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
| `CnsldtnFinTransTypeHierarchy` | ✓ | |  | `cast(_HierarchyNode.CnsldtnUniversalHierarchy as fincs_fintransactiontypehier preserving type )` | `CHAR(42)` | Consolidation Transaction Type Hierarchy |
| `HierarchyNode` | ✓ | | `_HierarchyNode` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityEndDate` | ✓ | | `_HierarchyNode` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_HierarchyNode` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | | `_HierarchyNode` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNode` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `FinancialTransactionType` |  | |  | `cast(left( _HierarchyNode.UniversalHierarchyLeafValue, 3 ) as fincs_financialtransactiontype preserving type )` | `CHAR(3)` | Financial Transaction Type |
| `HierarchyNodeSequence` |  | | `_HierarchyNode` | `HierarchyNodeSequence` | `NUMC(6)` | Consolidation Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | | `_HierarchyNode` | `HierarchyNodeLevel` | `NUMC(6)` | Consolidation Hierarchy Level |
| `NodeType` |  | | `_HierarchyNode` | `NodeType` | `CHAR(1)` | Consolidation Hierarchy Node Type |
| `_FinTransType` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FinTransType` | `I_CnsldtnFinTransType` | [0..1] |
| `_Hierarchy` | `I_CnsldtnFinTransTypeHierarchy` | [1..1] |
| `_Text` | `I_CnsldtnFinTransTypeHierNodeT` | [0..*] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCFTTHN',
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
  ignorePropagatedAnnotations: true
}
@ObjectModel: {
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #S},
  dataCategory: #HIERARCHY,
  representativeKey: 'HierarchyNode',
  modelingPattern: #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE,
  supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE,
                           #CDS_MODELING_ASSOCIATION_TARGET,
                           #SQL_DATA_SOURCE,
                           #EXTRACTION_DATA_SOURCE,
                           #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE ],
  sapObjectNodeType.name: 'CnsldtnFinTransTypeHierNode'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn Fin Transaction Type - Hier Node'
/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ]  } */
define view I_CnsldtnFinTransTypeHierNode
  as select from P_CnsldtnUnivHierNode_2(P_HierarchyType : 'CS07', P_MasterDataType : 'RMVCT' ) as _HierarchyNode

  association [0..1] to I_CnsldtnFinTransType          as _FinTransType on  $projection.FinancialTransactionType = _FinTransType.FinancialTransactionType

  association [1..1] to I_CnsldtnFinTransTypeHierarchy as _Hierarchy    on  $projection.CnsldtnFinTransTypeHierarchy = _Hierarchy.CnsldtnFinTransTypeHierarchy
                                                                        and $projection.ValidityEndDate              = _Hierarchy.ValidityEndDate

  association [0..*] to I_CnsldtnFinTransTypeHierNodeT as _Text         on  $projection.CnsldtnFinTransTypeHierarchy = _Text.CnsldtnFinTransTypeHierarchy
                                                                        and $projection.HierarchyNode                = _Text.HierarchyNode
                                                                        and $projection.FinancialTransactionType     = ''
{

      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel: {
        foreignKey.association: '_Hierarchy',
        sapObjectNodeTypeReference: 'CnsldtnFinTransTypeHierarchy' }
  key cast(_HierarchyNode.CnsldtnUniversalHierarchy as fincs_fintransactiontypehier preserving type )                as CnsldtnFinTransTypeHierarchy,

      @ObjectModel.text.association: '_Text'
  key _HierarchyNode.HierarchyNode,

      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @Semantics.businessDate.to: true
  key _HierarchyNode.ValidityEndDate,

      @Semantics.businessDate.from: true
      _HierarchyNode.ValidityStartDate,

      _HierarchyNode.ParentNode,

      _HierarchyNode.HierarchyVersion,

      @ObjectModel: {
        foreignKey.association: '_FinTransType',
        sapObjectNodeTypeReference: 'CnsldtnFinTransactionType' }
      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnFinTransTypeVH',
          element: 'FinancialTransactionType'
        }
      }]
      cast(left( _HierarchyNode.UniversalHierarchyLeafValue, 3 ) as fincs_financialtransactiontype preserving type ) as FinancialTransactionType,

      _HierarchyNode.HierarchyNodeSequence,
      _HierarchyNode.HierarchyNodeLevel,
      _HierarchyNode.NodeType,


      _Text,
      _FinTransType,
      _Hierarchy
};
```
