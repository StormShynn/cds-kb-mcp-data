---
name: I_PRODUCTGROUPHIERARCHYNODE
description: "Productgrouphierarchynode"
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
  - product
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_PRODUCTGROUPHIERARCHYNODE

**Productgrouphierarchynode**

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
| `ProductGroupHierarchy` | ✓ | |  | `cast(hrrp_node_n.hryid as fis_hryid_productgroup preserving type )` | `CHAR(40)` | Product Hierarchy ID |
| `HierarchyNode` | ✓ | |  | `hrynode` | `CHAR(50)` | Hierarchy node |
| `ValidityEndDate` | ✓ | |  | `cast(hrrp_node_n.hryvalto as fis_datbi preserving type )` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | |  | `cast(hrrp_node_n.hryvalfrom as fis_datab preserving type )` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | |  | `parnode` | `CHAR(50)` | Hierarchy parent node |
| `ProductGroup` |  | |  | `matkl` | `CHAR(9)` | Material Group |
| `HierarchyNodeSequence` |  | |  | `hryseqnbr` | `NUMC(6)` | Hierarchy Sequence Number |
| `HierarchyNodeLevel` |  | |  | `hrylevel` | `NUMC(6)` | Hierarchy Level |
| `NodeType` |  | |  | `nodetype` | `CHAR(1)` | Hierarchy node type |
| `HierarchyNodeVal` |  | |  | `nodevalue` | `CHAR(40)` | Node value |
| `_Hierarchy` | | ✓ | | | | |
| `_ProductGroup` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Hierarchy` | `I_ProductGroupHierarchy` | [1..1] |
| `_ProductGroup` | `I_ProductGroup_2` | [0..1] |
| `_Text` | `I_ProductGroupHierNodeText` | [0..*] |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Product Group Hierarchy Node'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {usageType: {
  dataClass: #MASTER,
  serviceQuality: #A,
  sizeCategory: #L},
  dataCategory: #HIERARCHY
}
@VDM.viewType: #BASIC
@Hierarchy.parentChild:
[{ recurse:          {   parent: ['ParentNode'],   child:  ['HierarchyNode']  },
  siblingsOrder:    [{   by: 'HierarchyNodeSequence' }],
  directory:        '_Hierarchy'
  }]
@Analytics.dataExtraction.enabled: true
@ObjectModel.representativeKey: 'HierarchyNode'
@ObjectModel.sapObjectNodeType.name:'ProductGroupHierarchyNode'
@ObjectModel.modelingPattern: #ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET,#ANALYTICAL_PARENT_CHILD_HIERARCHY_NODE , #EXTRACTION_DATA_SOURCE ]

define view entity I_ProductGroupHierarchyNode
  as select from hrrp_node_n
  association [1..1] to I_ProductGroupHierarchy    as _Hierarchy    on  $projection.ProductGroupHierarchy = _Hierarchy.ProductGroupHierarchy
                                                                    and $projection.ValidityEndDate        = _Hierarchy.ValidityEndDate
  association [0..1] to I_ProductGroup_2           as _ProductGroup on  $projection.ProductGroup           = _ProductGroup.ProductGroup
  association [0..*] to I_ProductGroupHierNodeText as _Text         on  $projection.ProductGroupHierarchy = _Text.ProductGroupHierarchy
                                                                    and $projection.HierarchyNode          = _Text.HierarchyNode
                                                                    and $projection.ProductGroup           = '' // just to show that this association is only to be followed if BillingDocumentType is blank
{
      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
      @ObjectModel.foreignKey.association: '_Hierarchy'
  key cast(hrrp_node_n.hryid as fis_hryid_productgroup preserving type ) as ProductGroupHierarchy,
      @ObjectModel.text.association: '_Text'
  key hrrp_node_n.hrynode                                                as HierarchyNode,
      @Semantics.businessDate.to: true
      @Consumption.filter: {mandatory : true, selectionType : #SINGLE, multipleSelections : false }
  key cast(hrrp_node_n.hryvalto as fis_datbi preserving type )           as ValidityEndDate,
      @Semantics.businessDate.from: true
      cast(hrrp_node_n.hryvalfrom as fis_datab preserving type )         as ValidityStartDate,
      hrrp_node_n.parnode                                                as ParentNode,

      @ObjectModel.foreignKey.association: '_ProductGroup'
      hrrp_node_n.matkl                                                  as ProductGroup,
      hrrp_node_n.hryseqnbr                                              as HierarchyNodeSequence,
      hrrp_node_n.hrylevel                                               as HierarchyNodeLevel,
      hrrp_node_n.nodetype                                               as NodeType,
      hrrp_node_n.nodevalue                                              as HierarchyNodeVal,

      _Text,
      _ProductGroup,
      _Hierarchy
}
where
      hrrp_node_n.nodetype <> 'D'
  and hrrp_node_n.hrytyp   =  'U509'
```
