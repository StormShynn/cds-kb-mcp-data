---
name: I_FINWBSELEMENTHIERARCHYNODE
description: "Finwbselementhierarchynode"
app_component: FI-GL-IS-2CL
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
  - FI
  - FI-GL
  - FI-GL-IS
  - interface-view
  - wbs
  - component:FI-GL-IS-2CL
  - lob:Finance
  - bo:WBS
---
# I_FINWBSELEMENTHIERARCHYNODE

**Finwbselementhierarchynode**

| Property | Value |
|---|---|
| App Component | `FI-GL-IS-2CL` |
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
| `WBSElementHierarchy` | ✓ | |  |  | `CHAR(42)` | Fin WBS Hierarchy |
| `HierarchyNode` | ✓ | |  |  | `CHAR(50)` | Hierarchy node |
| `ValidityEndDate` | ✓ | |  |  | `DATS(8)` | Validity End Date |
| `ParentNode` |  | |  |  | `CHAR(50)` | Hierarchy parent node |
| `HierarchyVersion` |  | |  |  | `NUMC(15)` | Hierarchy version |
| `ValidityStartDate` |  | |  |  | `DATS(8)` | Validity Start Date |
| `WBSElementExternalID` |  | |  |  | `CHAR(24)` | WBS Element External ID |
| `WBSElement` |  | |  |  | `CHAR(24)` | WBS Element |
| `ParentWBSElementExternalID` |  | |  |  | `CHAR(24)` | Parent WBS Element External ID |
| `NodeType` |  | |  |  | `CHAR(1)` | Hierarchy node type |
| `HierarchyNodeSequence` |  | |  |  | `NUMC(6)` | Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | |  |  | `NUMC(6)` | Hierarchy Level |
| `_Hierarchy` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |
| `_WBSElementByExternalID` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_WBSElementBasicData` | `I_WBSElementBasicData` | [0..1] |
| `_Hierarchy` | `I_FinWBSElementHierarchy` | [1..1] |
| `_Text` | `I_FinWBSElementHierarchyNodeT` | [0..*] |
| `_WBSElementByExternalID` | `I_WBSElementByExternalID` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Fin WBS Element Hierarchy Node'
@VDM.viewType: #COMPOSITE
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #MANDATORY
@ObjectModel: { dataCategory: #HIERARCHY }
@ObjectModel.usageType.serviceQuality: #D
@ObjectModel.usageType.sizeCategory: #XL
@ObjectModel.usageType.dataClass: #MASTER
//hierarchy Annotation
//@ObjectModel.representativeKey: 'HierarchyNode'
@Analytics.technicalName: 'IFIWBSELEMENTHN'
@Analytics: { dataExtraction.enabled: true }
@Hierarchy.parentChild:
[{ recurse:          {   parent: ['ParentNode'],   child:  ['HierarchyNode']  },
  siblingsOrder:    [{   by: 'HierarchyNodeSequence',    direction: #ASC   }],
  directory:        '_Hierarchy'
  }]
@Metadata.ignorePropagatedAnnotations: true
//@Analytics.dataExtraction: {enabled:true}
@ObjectModel.modelingPattern: #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET, #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE, #EXTRACTION_DATA_SOURCE ]
@AccessControl.personalData.blocking: #NOT_REQUIRED
@ObjectModel.sapObjectNodeType.name:'FinWBSElementHierarchyNode'

define view entity I_FinWBSElementHierarchyNode
  as select from R_FinWBSElementHierarchyNode
  association [0..1] to I_WBSElementBasicData         as _WBSElementBasicData    on  R_FinWBSElementHierarchyNode.WBSElement = _WBSElementBasicData.WBSElement
  association [1..1] to I_FinWBSElementHierarchy      as _Hierarchy              on  $projection.WBSElementHierarchy = _Hierarchy.WBSElementHierarchy
                                                                                 and $projection.ValidityEndDate     = _Hierarchy.ValidityEndDate
  association [0..*] to I_FinWBSElementHierarchyNodeT as _Text                   on  $projection.WBSElementHierarchy  = _Text.WBSElementHierarchy
                                                                                 and $projection.HierarchyNode        = _Text.HierarchyNode
                                                                                 and $projection.WBSElementExternalID = ''

  association [0..1] to I_WBSElementByExternalID      as _WBSElementByExternalID on  $projection.WBSElementExternalID = _WBSElementByExternalID.WBSElementExternalID


{
      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel.foreignKey.association: '_Hierarchy'
  key R_FinWBSElementHierarchyNode.WBSElementHierarchy,
      @ObjectModel.text.association: '_Text'
  key R_FinWBSElementHierarchyNode.HierarchyNode              as HierarchyNode,
      @Semantics.businessDate.to: true
  key R_FinWBSElementHierarchyNode.ValidityEndDate            as ValidityEndDate,
      R_FinWBSElementHierarchyNode.ParentNode                 as ParentNode,
      R_FinWBSElementHierarchyNode.HierarchyVersion           as HierarchyVersion,
      @Semantics.businessDate.from: true
      R_FinWBSElementHierarchyNode.ValidityStartDate          as ValidityStartDate,
      @ObjectModel.foreignKey.association: '_WBSElementByExternalID'
      R_FinWBSElementHierarchyNode.WBSElementExternalID       as WBSElementExternalID,
      R_FinWBSElementHierarchyNode.WBSElement                 as WBSElement,
      R_FinWBSElementHierarchyNode.ParentWBSElementExternalID as ParentWBSElementExternalID,
      R_FinWBSElementHierarchyNode.NodeType                   as NodeType,
      R_FinWBSElementHierarchyNode.HierarchyNodeSequence      as HierarchyNodeSequence,
      R_FinWBSElementHierarchyNode.HierarchyNodeLevel         as HierarchyNodeLevel,
      _Hierarchy,
      _WBSElementByExternalID,
      _Text
}

union all

select from I_WBSElementStructure
association [0..1] to I_WBSElementBasicData         as _WBSElement             on  I_WBSElementStructure.WBSElementInternalID = _WBSElement.WBSElementInternalID
association [0..1] to I_WBSElementBasicData         as _Parent                 on  I_WBSElementStructure.WBSElementParentInternalID = _Parent.WBSElementInternalID
association [1..1] to I_FinWBSElementHierarchy      as _Hierarchy              on  $projection.WBSElementHierarchy = _Hierarchy.WBSElementHierarchy
                                                                               and $projection.ValidityEndDate     = _Hierarchy.ValidityEndDate
association [0..*] to I_FinWBSElementHierarchyNodeT as _Text                   on  $projection.WBSElementHierarchy  = _Text.WBSElementHierarchy
                                                                               and $projection.HierarchyNode        = _Text.HierarchyNode
                                                                               and $projection.WBSElementExternalID = ''
association [0..1] to I_WBSElementByExternalID      as _WBSElementByExternalID on  $projection.WBSElementExternalID = _WBSElementByExternalID.WBSElementExternalID


{
  key cast('WBSELEMENTHIERARCHY                       ' as hryid preserving type)                 as WBSElementHierarchy,
  key _WBSElement.WBSElement                                                                      as HierarchyNode,
  key cast('99991231' as fis_datbi )                                                              as ValidityEndDate,
      _Parent.WBSElement                                                                          as ParentNode,
      '000000000000001'                                                                           as HierarchyVersion,
      cast('19000101' as fis_datab )                                                              as ValidityStartDate,
      cast(coalesce(_WBSElement.WBSElementExternalID, '') as fis_wbsext_no_conv preserving type ) as WBSElementExternalID,
      _WBSElement.WBSElement                                                                      as WBSElement,
      cast(_Parent.WBSElementExternalID  as fis_parent_wbsext_no_conv preserving type)            as ParentWBSElementExternalID,
      'L'                                                                                         as NodeType,
      cast ('000000' as hryseqnbr preserving type )                                               as HierarchyNodeSequence,
      cast ('000000' as hrylevel preserving type )                                                as HierarchyNodeLevel,
      _Hierarchy,
      _WBSElementByExternalID,
      _Text
}
where
  I_WBSElementStructure.WBSElementParentInternalID is not null
```
