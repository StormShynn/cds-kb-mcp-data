---
name: I_CNSLDTNPROFITCENTERHIERARCHY
description: "CNSLDTNProfit CenterHIERARCHY"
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
  - profit-center
  - component:FIN-CS-MD-2CL
  - lob:Other
  - bo:ProfitCenter
---
# I_CNSLDTNPROFITCENTERHIERARCHY

**CNSLDTNProfit CenterHIERARCHY**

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
| `ControllingArea` | ✓ | |  |  | `CHAR(4)` | Controlling Area |
| `ConsolidationPrftCtrHierarchy` | ✓ | |  | `cast(_Hierarchy.CnsldtnUniversalHierarchy as fincs_profitcenterhierarchy preserving type )` | `CHAR(42)` | Consolidation Profit Center Hierarchy |
| `ValidityEndDate` | ✓ | | `_Hierarchy` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_Hierarchy` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `LastChangedByUser` |  | | `_Hierarchy` | `LastChangedByUser` | `CHAR(12)` | Last Changed By |
| `LastChangeDateTime` |  | | `_Hierarchy` | `LastChangeDateTime` | `DEC(15)` | Last Updated at (Timestamp) |
| `_ControllingArea` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ControllingArea` | `I_CnsldtnControllingArea` | [1..1] |
| `_Text` | `I_CnsldtnProfitCenterHierText` | [1..*] |

## Source Code

```abap
@AbapCatalog: {
  sqlViewName: 'ICCPRFTCTRHNENH',
  compiler.compareFilter: true
  }
@Analytics: {
  dataCategory: #DIMENSION,
  internalName: #LOCAL,
  dataExtraction.enabled: true
  }
@AccessControl:{
  authorizationCheck: #MANDATORY
  }
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata:{
  allowExtensions:true,
  ignorePropagatedAnnotations: true
  }
@ObjectModel: {
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #A,
    sizeCategory: #S},
  representativeKey: 'ConsolidationPrftCtrHierarchy',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #EXTRACTION_DATA_SOURCE,
                          #SQL_DATA_SOURCE,
                          #ANALYTICAL_DIMENSION ],
  sapObjectNodeType.name: 'CnsldtnProfitCenterHierarchy'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
  }
@EndUserText.label: 'Consolidation Profit Center Hierarchy'

/*+[hideWarning] { "IDS" : [ "KEY_CHECK" ]  } */
define view I_CnsldtnProfitCenterHierarchy
  as select from P_CnsldtnUnivHierarchy_3( P_HierarchyType: 'CS04', P_MasterDataType : 'PRCTR' ) as _Hierarchy

  association [1..1] to I_CnsldtnControllingArea      as _ControllingArea on  $projection.ControllingArea = _ControllingArea.ControllingArea

  association [1..*] to I_CnsldtnProfitCenterHierText as _Text            on  $projection.ControllingArea               = _Text.ControllingArea
                                                                          and $projection.ConsolidationPrftCtrHierarchy = _Text.ConsolidationPrftCtrHierarchy

{
        @ObjectModel.foreignKey.association: '_ControllingArea'
        @Consumption.valueHelpDefinition: [{
          entity: {
            name: 'I_CnsldtnControllingAreaVH',
            element: 'ControllingArea'
          }
        }]
        @Hierarchy.notAssignedNode.filter: true
  key   ControllingArea,

        @ObjectModel.text.association: '_Text'
  key   cast(_Hierarchy.CnsldtnUniversalHierarchy as fincs_profitcenterhierarchy preserving type ) as ConsolidationPrftCtrHierarchy,

        @Semantics.businessDate.to: true
  key   _Hierarchy.ValidityEndDate,

        @Semantics.businessDate.from: true
        _Hierarchy.ValidityStartDate,

        @Semantics.user.lastChangedBy: true
        _Hierarchy.LastChangedByUser,

        @Semantics.systemDateTime.lastChangedAt: true
        _Hierarchy.LastChangeDateTime,


        _Text,
        _ControllingArea
};
```
