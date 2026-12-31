---
name: I_FINWBSELEMENTHIERARCHY
description: "Finwbselementhierarchy"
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
# I_FINWBSELEMENTHIERARCHY

**Finwbselementhierarchy**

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
| `ValidityEndDate` | ✓ | |  |  | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | |  |  | `DATS(8)` | Validity Start Date |
| `HierarchyType` |  | |  |  | `CHAR(4)` | Hierarchy Type |
| `LastChangedByUser` |  | |  |  | `CHAR(12)` | Last Changed By |
| `LastChangeDateTime` |  | |  |  | `DEC(15)` | Last Updated At (Timestamp) |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_FinWBSElementHierarchyText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #MANDATORY

@Analytics: { dataCategory: #DIMENSION,
              internalName:#LOCAL,
              dataExtraction.enabled: true }

@VDM.viewType: #COMPOSITE
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@EndUserText.label: 'Fin WBS Element Hierarchy'
@Metadata.allowExtensions: true
@Metadata.ignorePropagatedAnnotations: true

@ObjectModel.usageType: {
  dataClass: #MASTER,
  serviceQuality: #C,
  sizeCategory: #XL
}
@ObjectModel.representativeKey: 'WBSElementHierarchy'
@Analytics.technicalName: 'IFIWBSELEMENTH'
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET, #ANALYTICAL_DIMENSION, #EXTRACTION_DATA_SOURCE ]
@ObjectModel.sapObjectNodeType.name:'FinWBSElementHierarchy'

define view entity I_FinWBSElementHierarchy
  as select from R_FinWBSElementHierarchy
  //     inner join hrrp_node on hrrp_directory.hryid = hrrp_node.hryid and
  //                             hrrp_directory.hryver = hrrp_node.hryver and
  //                             hrrp_directory.hryvalto = hrrp_node.hryvalto and
  //                             hrrp_node.nodetype = 'R'

  association [0..*] to I_FinWBSElementHierarchyText as _Text on $projection.WBSElementHierarchy = _Text.WBSElementHierarchy
{
      @ObjectModel.text.association: '_Text'
  key R_FinWBSElementHierarchy.WBSElementHierarchy,

      @Semantics.businessDate.to: true
  key R_FinWBSElementHierarchy.ValidityEndDate,
      @Semantics.businessDate.from: true
      R_FinWBSElementHierarchy.ValidityStartDate,
      R_FinWBSElementHierarchy.HierarchyType,
      @Semantics.user.lastChangedBy: true
      R_FinWBSElementHierarchy.LastChangedByUser,
      @Semantics.systemDateTime.lastChangedAt: true
      R_FinWBSElementHierarchy.LastChangeDateTime,
      _Text
}
//where
//  hrytyp = '0110'   // WBS Element Hierarchy

union all select from I_SAPClient
association [0..*] to I_FinWBSElementHierarchyText as _Text on $projection.WBSElementHierarchy = _Text.WBSElementHierarchy
{
  key cast('WBSELEMENTHIERARCHY                       ' as hryid preserving type) as WBSElementHierarchy,

  key cast('99991231' as fis_datbi )                                              as ValidityEndDate,

      cast('19000101' as fis_datbi )                                              as ValidityStartDate,
      cast ('0110' as hrytype )                                                   as HierarchyType,
      cast ('SAP         '    as upnam )                                          as LastChangedByUser,
      cast ( tstmp_current_utctimestamp()  as hryupdtime  )                       as LastChangeDateTime,
      _Text
}
```
