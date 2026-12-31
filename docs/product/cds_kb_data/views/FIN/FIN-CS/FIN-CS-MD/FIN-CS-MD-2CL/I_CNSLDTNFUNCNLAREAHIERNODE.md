---
name: I_CNSLDTNFUNCNLAREAHIERNODE
description: "Cnsldtnfuncnlareahiernode"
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
# I_CNSLDTNFUNCNLAREAHIERNODE

**Cnsldtnfuncnlareahiernode**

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
| `CnsldtnFunctionalAreaHierarchy` | ✓ | |  | `cast(_HierarchyNode.CnsldtnUniversalHierarchy as fincs_functionalareahierarchy preserving type )` | `CHAR(42)` | Consolidation Functional Area Hierarchy |
| `HierarchyNode` | ✓ | | `_HierarchyNode` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityEndDate` | ✓ | | `_HierarchyNode` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_HierarchyNode` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | | `_HierarchyNode` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNode` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `FunctionalArea` |  | |  | `cast(left(_HierarchyNode.UniversalHierarchyLeafValue, 16) as fincs_functionalarea preserving type )` | `CHAR(16)` | Functional Area |
| `HierarchyNodeSequence` |  | | `_HierarchyNode` | `HierarchyNodeSequence` | `NUMC(6)` | Consolidation Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | | `_HierarchyNode` | `HierarchyNodeLevel` | `NUMC(6)` | Consolidation Hierarchy Level |
| `NodeType` |  | | `_HierarchyNode` | `NodeType` | `CHAR(1)` | Consolidation Hierarchy Node Type |
| `_FunctionalArea` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FunctionalArea` | `I_CnsldtnFunctionalArea` | [0..1] |
| `_Hierarchy` | `I_CnsldtnFuncnlAreaHierarchy` | [1..1] |
| `_Text` | `I_CnsldtnFuncnlAreaHierNodeT` | [0..*] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCFAHN',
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
    sizeCategory: #M}, // same size as dimension
  dataCategory: #HIERARCHY,
  representativeKey: 'HierarchyNode',
  modelingPattern: #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE
                          ],
  sapObjectNodeType.name: 'CnsldtnFuncnlAreaHierarchyNode'
  }
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
  }
@EndUserText.label: 'Cnsldtn Functional Area - Hier Node'

/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ]  } */
define view I_CnsldtnFuncnlAreaHierNode
  as select from P_CnsldtnUnivHierNode_3(P_HierarchyType : 'CS05', P_MasterDataType : 'RFAREA' ) as _HierarchyNode

  association [0..1] to I_CnsldtnFunctionalArea      as _FunctionalArea on  $projection.FunctionalArea = _FunctionalArea.FunctionalArea

  association [1..1] to I_CnsldtnFuncnlAreaHierarchy as _Hierarchy      on  $projection.CnsldtnFunctionalAreaHierarchy = _Hierarchy.CnsldtnFunctionalAreaHierarchy
                                                                        and $projection.ValidityEndDate                = _Hierarchy.ValidityEndDate

  association [0..*] to I_CnsldtnFuncnlAreaHierNodeT as _Text           on  $projection.CnsldtnFunctionalAreaHierarchy = _Text.CnsldtnFunctionalAreaHierarchy
                                                                        and $projection.HierarchyNode                  = _Text.HierarchyNode
                                                                        and $projection.FunctionalArea                 = ''
{

      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel: {
        foreignKey.association: '_Hierarchy',
        sapObjectNodeTypeReference: 'CnsldtnFuncnlAreaHierarchy' }
  key cast(_HierarchyNode.CnsldtnUniversalHierarchy as fincs_functionalareahierarchy preserving type )    as CnsldtnFunctionalAreaHierarchy,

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
        foreignKey.association: '_FunctionalArea',
        sapObjectNodeTypeReference: 'CnsldtnFunctionalArea' }
      @Consumption.valueHelpDefinition: [{
        entity: {
          name: 'I_CnsldtnFunctionalAreaVH',
          element: 'FunctionalArea'
        }
      }]
      cast(left(_HierarchyNode.UniversalHierarchyLeafValue, 16) as fincs_functionalarea preserving type ) as FunctionalArea,

      _HierarchyNode.HierarchyNodeSequence,

      _HierarchyNode.HierarchyNodeLevel,

      _HierarchyNode.NodeType,


      _Text,
      _Hierarchy,
      _FunctionalArea
};
```
