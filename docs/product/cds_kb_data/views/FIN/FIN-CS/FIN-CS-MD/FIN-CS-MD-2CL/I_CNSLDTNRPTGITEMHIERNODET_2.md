---
name: I_CNSLDTNRPTGITEMHIERNODET_2
description: "Cnsldtnrptgitemhiernodet 2"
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
# I_CNSLDTNRPTGITEMHIERNODET_2

**Cnsldtnrptgitemhiernodet 2**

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
| `ConsolidationChartOfAccounts` | ✓ | |  | `cast( left(_HierarchyNodeText.HierarchyNodeClass, 2) as fincs_conschartofaccounts preserving type )` | `CHAR(2)` | Consolidation Chart of Accounts |
| `ConsolidationReportingItemHier` | ✓ | |  | `cast( substring(_HierarchyNodeText.UniversalHierHierarchyID, 9, 10 ) as fincs_reportingitemhierarchy preserving type )` | `CHAR(10)` | Reporting Item Hierarchy |
| `ValidityEndDate` | ✓ | | `_HierarchyNodeText` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `HierarchyNode` | ✓ | | `_HierarchyNodeText` | `HierarchyNode` | `CHAR(50)` | Consolidation Hierarchy Node |
| `ValidityStartDate` |  | | `_HierarchyNodeText` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `ParentNode` |  | | `_HierarchyNodeText` | `ParentNode` | `CHAR(50)` | Consolidation Hierarchy Parent Node |
| `HierarchyVersion` |  | | `_HierarchyNodeText` | `HierarchyVersion` | `NUMC(15)` | Consolidation Hierarchy Version |
| `HierarchyNodeText` |  | | `_HierarchyNodeText` | `HierarchyNodeText` | `CHAR(50)` | Consolidation Hierarchy Node Description |
| `_CnsldtnChartOfAccounts` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CnsldtnChartOfAccounts` | `I_CnsldtnChartOfAccounts` | [1..1] |
| `_Hierarchy` | `I_CnsldtnRptgItemHierarchy_2` | [1..*] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICCRIHIERNODET2',
  preserveKey: true,
  compiler.compareFilter: true
}
@Analytics: {
  dataExtraction.enabled: true
  }
@AccessControl.authorizationCheck: #CHECK
@Metadata:{
  ignorePropagatedAnnotations:true
  }
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #XL
  },
  dataCategory: #TEXT,
  representativeKey: 'HierarchyNode',
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #LANGUAGE_DEPENDENT_TEXT]
}
@VDM.viewType: #BASIC
@EndUserText.label: 'Cnsldtn Reporting Item Hier Node - Text'

/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ]  } */
define view I_CnsldtnRptgItemHierNodeT_2
  as select from P_CnsldtnUnivHierNodeText(P_HierarchyType : 'CS16', P_MasterDataType : 'RITEM' ) as _HierarchyNodeText

  association [1..1] to I_CnsldtnChartOfAccounts     as _CnsldtnChartOfAccounts on  $projection.ConsolidationChartOfAccounts = _CnsldtnChartOfAccounts.ConsolidationChartOfAccounts

  association [1..*] to I_CnsldtnRptgItemHierarchy_2 as _Hierarchy              on  $projection.ConsolidationChartOfAccounts   = _Hierarchy.ConsolidationChartOfAccounts
                                                                                and $projection.ConsolidationReportingItemHier = _Hierarchy.ConsolidationReportingItemHier
  //                                                              and $projection.ValidityEndDate               = _Hierarchy.ValidityEndDate  " HL avoid error in ODPTransientProvider Preview. Similar to Acctg
{
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key _HierarchyNodeText.Language,

      @ObjectModel.foreignKey.association: '_CnsldtnChartOfAccounts'
  key cast( left(_HierarchyNodeText.HierarchyNodeClass, 2) as fincs_conschartofaccounts preserving type )                    as ConsolidationChartOfAccounts,

      @ObjectModel.foreignKey.association: '_Hierarchy'
  key cast( substring(_HierarchyNodeText.UniversalHierHierarchyID, 9, 10 ) as fincs_reportingitemhierarchy preserving type ) as ConsolidationReportingItemHier,

      @Semantics.businessDate.to: true
  key _HierarchyNodeText.ValidityEndDate,

  key _HierarchyNodeText.HierarchyNode,

      @Semantics.businessDate.from: true
      _HierarchyNodeText.ValidityStartDate,

      _HierarchyNodeText.ParentNode,

      _HierarchyNodeText.HierarchyVersion,

      @Semantics.text: true
      _HierarchyNodeText.HierarchyNodeText,


      _CnsldtnChartOfAccounts,
      _Language,
      _Hierarchy
}
where
  // 2108 HL, STS: to be removed if hierarchy is time dependent
     _HierarchyNodeText.ValidityEndDate = '99991231'
  or _HierarchyNodeText.ValidityEndDate = '00000000';
```
