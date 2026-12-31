---
name: I_CNSLDTNRPTGITEMHIERARCHY_2
description: "Cnsldtnrptgitemhierarchy 2"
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
# I_CNSLDTNRPTGITEMHIERARCHY_2

**Cnsldtnrptgitemhierarchy 2**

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
| `ConsolidationChartOfAccounts` | ✓ | |  | `cast( left( _Hierarchy.HierarchyClass, 2) as fincs_conschartofaccounts preserving type )` | `CHAR(2)` | Consolidation Chart of Accounts |
| `ConsolidationReportingItemHier` | ✓ | |  | `cast( substring( _Hierarchy.UniversalHierHierarchyID, 9, 10 ) as fincs_reportingitemhierarchy preserving type )` | `CHAR(10)` | Reporting Item Hierarchy |
| `ValidityEndDate` | ✓ | | `_Hierarchy` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_Hierarchy` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `LastChangedByUser` |  | | `_Hierarchy` | `LastChangedByUser` | `CHAR(12)` | Last Changed By |
| `LastChangeDateTime` |  | | `_Hierarchy` | `LastChangeDateTime` | `DEC(15)` | Last Updated at (Timestamp) |
| `_CnsldtnChartOfAccounts` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CnsldtnChartOfAccounts` | `I_CnsldtnChartOfAccounts` | [1..1] |
| `_Text` | `I_CnsldtnRptgItemHierarchyT_2` | [0..*] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCRIHIERDIR2',
  compiler.compareFilter: true
  }
@Analytics: {
  dataCategory: #DIMENSION,
  internalName: #LOCAL,
  dataExtraction.enabled: true
  }
@AccessControl.authorizationCheck: #CHECK
@Metadata:{
  allowExtensions:true,
  ignorePropagatedAnnotations:true
  }
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel: {
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #S },
  representativeKey: 'ConsolidationReportingItemHier',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_DIMENSION ],
  sapObjectNodeType.name: 'CnsldtnRptgItemHierarchy'
  }
@VDM.viewType: #BASIC
@EndUserText.label: 'Reporting Item Hierarchy'

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK", "KEY_CHECK" ]  } */
define view I_CnsldtnRptgItemHierarchy_2
  as select from P_CnsldtnUnivHierarchy(P_HierarchyType : 'CS16', P_MasterDataType : 'RITEM' ) as _Hierarchy

  association [1..1] to I_CnsldtnChartOfAccounts      as _CnsldtnChartOfAccounts on  $projection.ConsolidationChartOfAccounts = _CnsldtnChartOfAccounts.ConsolidationChartOfAccounts

  association [0..*] to I_CnsldtnRptgItemHierarchyT_2 as _Text                   on  $projection.ConsolidationChartOfAccounts   = _Text.ConsolidationChartOfAccounts
                                                                                 and $projection.ConsolidationReportingItemHier = _Text.ConsolidationReportingItemHier
  //                                                                                  and $projection.ValidityEndDate              = _Text.ValidityEndDate HL: analytic engine
{
      @ObjectModel:{
        foreignKey.association: '_CnsldtnChartOfAccounts',
        sapObjectNodeTypeReference: 'ConsolidationChartOfAccounts' }
      @Hierarchy.notAssignedNode.filter: true
  key cast( left( _Hierarchy.HierarchyClass, 2) as fincs_conschartofaccounts preserving type )                        as ConsolidationChartOfAccounts,

      @ObjectModel.text.association: '_Text'
  key cast( substring( _Hierarchy.UniversalHierHierarchyID, 9, 10 ) as fincs_reportingitemhierarchy preserving type ) as ConsolidationReportingItemHier,

      @Semantics.businessDate.to: true
  key _Hierarchy.ValidityEndDate,

      @Semantics.businessDate.from: true
      _Hierarchy.ValidityStartDate,

      @Semantics.user.lastChangedBy: true
      _Hierarchy.LastChangedByUser,

      @Semantics.systemDateTime.lastChangedAt: true
      _Hierarchy.LastChangeDateTime,


      _Text,
      _CnsldtnChartOfAccounts
}
where
  // 2108 HL, STS: to be removed if hierarchy is time dependent
     _Hierarchy.ValidityEndDate = '99991231'
  or _Hierarchy.ValidityEndDate = '00000000';
```
