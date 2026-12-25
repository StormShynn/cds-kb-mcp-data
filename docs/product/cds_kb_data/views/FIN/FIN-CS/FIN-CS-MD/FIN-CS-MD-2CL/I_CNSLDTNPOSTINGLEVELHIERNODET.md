---
name: I_CNSLDTNPOSTINGLEVELHIERNODET
description: "Cnsldtnpostinglevelhiernodet"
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
# I_CNSLDTNPOSTINGLEVELHIERNODET

**Cnsldtnpostinglevelhiernodet**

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
| `Language` | ✓ | | `_HierarchyNodeText` | `Language` | `LANG(1)` | Language Key |
| `ConsolidationPostgLevelHier` | ✓ | |  | `cast( _HierarchyNodeText.UniversalHierarchy as fincs_postinglevelhierarchy preserving type )` | `CHAR(40)` | Consolidation Posting Level Hierarchy |
| `HierarchyNode` | ✓ | | `_HierarchyNodeText` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ParentNode` |  | | `_HierarchyNodeText` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNodeText` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `HierarchyNodeText` |  | | `_HierarchyNodeText` | `HierarchyNodeText` | `CHAR(50)` | Consolidation Hierarchy Node Description |
| `_Hierarchy` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Hierarchy` | `I_CnsldtnPostingLevelHierarchy` | [1..1] |

## Source Code

```abap
@Analytics: {
//  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL,
  technicalName: 'ICSPOSTINGLEVELHIERNODET'

}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata:{
  ignorePropagatedAnnotations: true,
  allowExtensions : true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #B,
    sizeCategory: #L
  },
  dataCategory: #TEXT,
  representativeKey: 'HierarchyNode',
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #LANGUAGE_DEPENDENT_TEXT],
  sapObjectNodeType.name: 'CnsldtnPostgLevelHierNodeText'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Cnsldtn Posting Level Hier Node - Text'

/*+[hideWarning] { "IDS" : [ "KEY_CHECK" ]  } */
define view entity I_CnsldtnPostingLevelHierNodeT
  as select from P_CnsldtnUnivHierNodeText_3(P_HierarchyType : 'CS21', P_MasterDataType : 'PLEVL' ) as _HierarchyNodeText

  association [1..1] to I_CnsldtnPostingLevelHierarchy as _Hierarchy on $projection.ConsolidationPostgLevelHier = _Hierarchy.ConsolidationPostgLevelHier

{
       @Semantics.language: true
       @ObjectModel.foreignKey.association: '_Language'
  key  _HierarchyNodeText.Language,

       @ObjectModel.foreignKey.association: '_Hierarchy'
  key  cast( _HierarchyNodeText.UniversalHierarchy as fincs_postinglevelhierarchy preserving type  ) as ConsolidationPostgLevelHier,

  key  _HierarchyNodeText.HierarchyNode,

       _HierarchyNodeText.ParentNode,

       _HierarchyNodeText.HierarchyVersion,

       @Semantics.text: true
       _HierarchyNodeText.HierarchyNodeText,


       _Language,
       _Hierarchy
}
```
