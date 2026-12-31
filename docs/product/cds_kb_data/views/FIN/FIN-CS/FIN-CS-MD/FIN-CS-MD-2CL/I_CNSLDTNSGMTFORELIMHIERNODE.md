---
name: I_CNSLDTNSGMTFORELIMHIERNODE
description: "Cnsldtnsgmtforelimhiernode"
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
# I_CNSLDTNSGMTFORELIMHIERNODE

**Cnsldtnsgmtforelimhiernode**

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
| `ConsolidationSegmentHierarchy` | ✓ | |  | `cast(_HierNode.CnsldtnUniversalHierarchy as fincs_segmenthierarchy preserving type )` | `CHAR(42)` | Consolidation Segment Hierarchy |
| `HierarchyNode` | ✓ | | `_HierNode` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityEndDate` | ✓ | | `_HierNode` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ParentNode` |  | | `_HierNode` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierNode` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `ValidityStartDate` |  | | `_HierNode` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_SegmentForElim` | `I_CnsldtnSegmentForElim` | [0..1] |
| `_Hierarchy` | `I_CnsldtnSegmentHierarchy` | [1..1] |
| `_Text` | `I_CnsldtnSegmentHierNodeT` | [0..*] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCSEGFORELIMHN',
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
@AccessControl:{
  authorizationCheck: #MANDATORY
}
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata:{
  ignorePropagatedAnnotations: true
}
@ObjectModel:{
  usageType:{
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #S
  },
  dataCategory: #HIERARCHY,
  representativeKey: 'HierarchyNode',
  modelingPattern: #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE,
  supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE,
                           #CDS_MODELING_ASSOCIATION_TARGET,
                           #SQL_DATA_SOURCE,
                           #EXTRACTION_DATA_SOURCE,
                           #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE ],
  sapObjectNodeType.name: 'CnsldtnSgmtForElimHierNode'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn Segment for Elim - Hier Node'

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK", "KEY_CHECK" ]  } */
define view I_CnsldtnSgmtForElimHierNode
  as select from P_CnsldtnUnivHierNodeElim_2(P_HierarchyType: 'CS01', P_MasterDataType: 'SEGMENT') as _HierNode

  association [0..1] to I_CnsldtnSegmentForElim   as _SegmentForElim on  $projection.Segment = _SegmentForElim.Segment

  association [1..1] to I_CnsldtnSegmentHierarchy as _Hierarchy      on  $projection.ConsolidationSegmentHierarchy = _Hierarchy.ConsolidationSegmentHierarchy
                                                                     and $projection.ValidityEndDate               = _Hierarchy.ValidityEndDate

  association [0..*] to I_CnsldtnSegmentHierNodeT as _Text           on  $projection.ConsolidationSegmentHierarchy = _Text.ConsolidationSegmentHierarchy
                                                                     and $projection.HierarchyNode                 = _Text.HierarchyNode
                                                                     and $projection.Segment                       = ''
{
      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel:{
        sapObjectNodeTypeReference: 'CnsldtnSegmentHierarchy',
        foreignKey.association: '_Hierarchy' }
  key cast(_HierNode.CnsldtnUniversalHierarchy as fincs_segmenthierarchy preserving type ) as ConsolidationSegmentHierarchy,

      @ObjectModel.text.association: '_Text'
  key _HierNode.HierarchyNode,

      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @Semantics.businessDate.to: true
  key _HierNode.ValidityEndDate,

      _HierNode.ParentNode,

      _HierNode.HierarchyVersion,

      @Semantics.businessDate.from: true
      _HierNode.ValidityStartDate,

      @ObjectModel: {
        sapObjectNodeTypeReference: 'CnsldtnSegmentForElimination',
        foreignKey.association: '_SegmentForElim' }
      cast ( case _HierNode.NodeType
        when 'L' then
          case replace(replace(replace(replace(replace(replace(replace(replace(replace(replace(left( UniversalHierarchyLeafValue, 10 ),
                   '0', ''), '1', ''), '2', ''), '3', ''), '4', ''), '5', ''), '6', ''), '7', ''), '8', ''), '9', '')
          when  ''
            then lpad(left( UniversalHierarchyLeafValue, 10 ), 25, '0')
            else left( UniversalHierarchyLeafValue, 10 )
          end
        when '
  then left(_HierNode.HierarchyNodeVal, 25)` | `when '

## Associations

> Source code not yet loaded. Run enrichment script with SAP system access to populate associations.

## Source Code

> Source code not yet loaded. Connect SAP system MCP and run enrichment script.
  then left(_HierNode.HierarchyNodeVal, 25)` |
| `else  ''` | `else  ''` |
| `fincs_elim_segment preserving type )` | `end` |
| `_HierNode.HierarchyNodeSequence` | *Association* |
| `_HierNode.HierarchyNodeLevel` | *Association* |
| `_HierNode.NodeType` | *Association* |
| `_Text` | *Association* |
| `_SegmentForElim` | *Association* |
| `_Hierarchy` | *Association* |

## Associations

> Source code not yet loaded. Run enrichment script with SAP system access to populate associations.

## Source Code

> Source code not yet loaded. Connect SAP system MCP and run enrichment script.
  then left(_HierNode.HierarchyNodeVal, 25)
        else  ''
        end as fincs_elim_segment preserving type )                                        as Segment,

      _HierNode.HierarchyNodeSequence,
      _HierNode.HierarchyNodeLevel,
      _HierNode.NodeType,


      _Text,
      _SegmentForElim,
      _Hierarchy
};
```
  then left(_HierNode.HierarchyNodeVal, 25)` | `when '

## Associations

> Source code not yet loaded. Run enrichment script with SAP system access to populate associations.

## Source Code

> Source code not yet loaded. Connect SAP system MCP and run enrichment script.
  then left(_HierNode.HierarchyNodeVal, 25)` |
| `else  ''` | `else  ''` |
| `fincs_elim_segment preserving type )` | `end` |
| `_HierNode.HierarchyNodeSequence` | *Association* |
| `_HierNode.HierarchyNodeLevel` | *Association* |
| `_HierNode.NodeType` | *Association* |
| `_Text` | *Association* |
| `_SegmentForElim` | *Association* |
| `_Hierarchy` | *Association* |

## Associations

> Source code not yet loaded. Run enrichment script with SAP system access to populate associations.

## Source Code

> Source code not yet loaded. Connect SAP system MCP and run enrichment script.
