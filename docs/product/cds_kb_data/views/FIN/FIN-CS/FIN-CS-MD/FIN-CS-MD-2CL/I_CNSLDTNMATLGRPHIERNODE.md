---
name: I_CNSLDTNMATLGRPHIERNODE
description: "Cnsldtnmatlgrphiernode"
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
# I_CNSLDTNMATLGRPHIERNODE

**Cnsldtnmatlgrphiernode**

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
| `CnsldtnMaterialGroupHierarchy` | ✓ | |  | `cast( _HierarchyNode.UniversalHierarchy as fincs_materialgrouphierarchy preserving type )` | `CHAR(40)` | Material Group Hierarchy |
| `HierarchyNode` | ✓ | | `_HierarchyNode` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityEndDate` | ✓ | | `_HierarchyNode` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_HierarchyNode` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | | `_HierarchyNode` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNode` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `MaterialGroup` |  | | `_HierarchyNode` | `MaterialGroup` | `CHAR(9)` | Material Group |
| `HierarchyNodeSequence` |  | | `_HierarchyNode` | `HierarchyNodeSequence` | `NUMC(6)` | Consolidation Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | | `_HierarchyNode` | `HierarchyNodeLevel` | `NUMC(6)` | Consolidation Hierarchy Level |
| `NodeType` |  | | `_HierarchyNode` | `NodeType` | `CHAR(1)` | Consolidation Hierarchy Node Type |
| `_MaterialGroup` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_MaterialGroup` | `I_CnsldtnMaterialGroup` | [0..1] |
| `_Hierarchy` | `I_CnsldtnMaterialGroupHier` | [1..1] |
| `_Text` | `I_CnsldtnMatlGrpHierNodeT` | [0..*] |

## Source Code

```abap
@Analytics: {
  dataExtraction.enabled: true,
  technicalName: 'ICSMATERIALGROUPHIERNODE'
}
@Hierarchy.parentChild: [{
  recurse: {
    parent: ['ParentNode'],
    child:  ['HierarchyNode']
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
    sizeCategory: #L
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
  sapObjectNodeType.name: 'CnsldtnMaterialGroupHierNode'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn Material Group - Hierarchy Node'
/*+[hideWarning] { "IDS" : [ "KEY_CHECK" ]  } */
define view entity I_CnsldtnMatlGrpHierNode
  as select from P_CnsldtnUnivHierNode_3(P_HierarchyType : 'CS22', P_MasterDataType : 'MATKL_MM' ) as _HierarchyNode

  association [0..1] to I_CnsldtnMaterialGroup     as _MaterialGroup on  $projection.MaterialGroup = _MaterialGroup.MaterialGroup

  association [1..1] to I_CnsldtnMaterialGroupHier as _Hierarchy     on  $projection.CnsldtnMaterialGroupHierarchy = _Hierarchy.CnsldtnMaterialGroupHierarchy
                                                                     and $projection.ValidityEndDate               = _Hierarchy.ValidityEndDate

  association [0..*] to I_CnsldtnMatlGrpHierNodeT  as _Text          on  $projection.CnsldtnMaterialGroupHierarchy = _Text.CnsldtnMaterialGroupHierarchy // no validity date condition due to limitation in analytic engine
                                                                     and $projection.HierarchyNode                 = _Text.HierarchyNode
                                                                     and $projection.MaterialGroup                 = ''

{

         @Consumption.filter: {
           mandatory : true,
           selectionType : #SINGLE,
           multipleSelections : false
         }
         @ObjectModel: {
           foreignKey.association: '_Hierarchy',
           sapObjectNodeTypeReference: 'CnsldtnMaterialGroupHierarchy'
         }
  key    cast( _HierarchyNode.UniversalHierarchy as fincs_materialgrouphierarchy preserving type ) as CnsldtnMaterialGroupHierarchy,

         @ObjectModel.text.association: '_Text'
  key    _HierarchyNode.HierarchyNode,

         @Consumption.filter: {
           mandatory : true,
           selectionType : #SINGLE,
           multipleSelections : false
         }
         @Semantics.businessDate.to: true
  key    _HierarchyNode.ValidityEndDate,

         @Semantics.businessDate.from: true
         _HierarchyNode.ValidityStartDate,

         _HierarchyNode.ParentNode,

         _HierarchyNode.HierarchyVersion,

         @ObjectModel: {
           foreignKey.association: '_MaterialGroup',
           sapObjectNodeTypeReference: 'CnsldtnMaterialGroup'
         }
         @Consumption.valueHelpDefinition: [{
           entity: {
             name: 'I_CnsldtnMaterialGroupVH',
             element: 'MaterialGroup'}
         }]
         _HierarchyNode.MaterialGroup,

         _HierarchyNode.HierarchyNodeSequence,
         _HierarchyNode.HierarchyNodeLevel,
         _HierarchyNode.NodeType,


         /* associations */
         _Text,
         _MaterialGroup,
         _Hierarchy
};
```
