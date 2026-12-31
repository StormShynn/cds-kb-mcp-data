---
name: I_CNSLDTNFUNDHIERARCHYT
description: "Cnsldtnfundhierarchyt"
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
# I_CNSLDTNFUNDHIERARCHYT

**Cnsldtnfundhierarchyt**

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
| `Language` | ✓ | | `_HierarchyText` | `Language` | `LANG(1)` | Language Key |
| `FinancialManagementArea` | ✓ | |  | `cast (left(_HierarchyText.HierarchyClass, 4 ) as fincs_financialmanagementarea preserving type )` | `CHAR(4)` | Financial Management Area |
| `CnsldtnFundHierarchy` | ✓ | |  | `cast(_HierarchyText.UniversalHierarchy as fincs_fundhierarchy preserving type )` | `CHAR(40)` | Fund Hierarchy |
| `ValidityEndDate` | ✓ | | `_HierarchyText` | `ValidityEndDate` | `DATS(8)` | Validity End Date |
| `ValidityStartDate` |  | | `_HierarchyText` | `ValidityStartDate` | `DATS(8)` | Validity Start Date |
| `CnsldtnFundHierarchyText` |  | |  | `cast(_HierarchyText.UniversalHierarchyText as fincs_fundhierarchytext preserving type )` | `CHAR(50)` | Fund Hierarchy Text |
| `_FinancialManagementArea` | | ✓ | | | | |
| `_Hierarchy` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_FinancialManagementArea` | `I_CnsldtnFinManagementArea` | [1..1] |
| `_Hierarchy` | `I_CnsldtnFundHierarchy` | [1..1] |

## Source Code

```abap
@Analytics: {
//  dataCategory: #DIMENSION, // cannot be set for a text view entity
  internalName: #LOCAL,
  dataExtraction.enabled: true
}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata:{
  ignorePropagatedAnnotations:true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #B,
    sizeCategory: #M
  },
  representativeKey: 'CnsldtnFundHierarchy',
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #LANGUAGE_DEPENDENT_TEXT,
                          #EXTRACTION_DATA_SOURCE,
                          #SQL_DATA_SOURCE ],
  sapObjectNodeType.name: 'CnsldtnFundHierarchyText'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Consolidation Fund Hierarchy - Text'

/*+[hideWarning] { "IDS" : [ "CALCULATED_FIELD_CHECK" ]  } */
define view entity I_CnsldtnFundHierarchyT
  as select from P_CnsldtnUnivHierarchyText_3(P_HierarchyType : 'CS25', P_MasterDataType : 'RFUND' ) as _HierarchyText
  //  prevent exposure of result set in case the assigned business switch is disabled
    inner join   I_CnsldtnBusinessSwitch                                                             as _BusinessSwitch on  _BusinessSwitch.ConsolidationBusinessSwitch    = 'FINCS_ENABLE_PS_FIELDS'
                                                                                                                        and _BusinessSwitch.CnsldtnBusinessSwitchIsEnabled = 'X'
  association [1..1] to I_CnsldtnFinManagementArea as _FinancialManagementArea on  $projection.FinancialManagementArea = _FinancialManagementArea.FinancialManagementArea
  
  association [1..1] to I_CnsldtnFundHierarchy     as _Hierarchy               on  $projection.FinancialManagementArea = _Hierarchy.FinancialManagementArea
                                                                               and $projection.CnsldtnFundHierarchy    = _Hierarchy.CnsldtnFundHierarchy
                                                                               and $projection.ValidityEndDate         = _Hierarchy.ValidityEndDate

{

        @Semantics.language
        @ObjectModel.foreignKey.association: '_Language'
  key   _HierarchyText.Language                                                                           as Language,

        @Consumption.valueHelpDefinition: [{
                   entity: {
                     name: 'I_CnsldtnFinManagementAreaVH',
                     element: 'FinancialManagementArea'
                   }
                 }]
        @ObjectModel.foreignKey.association: '_FinancialManagementArea'
  key   cast (left(_HierarchyText.HierarchyClass, 4 ) as fincs_financialmanagementarea preserving type ) as FinancialManagementArea,

  key   cast(_HierarchyText.UniversalHierarchy as fincs_fundhierarchy preserving type )                   as CnsldtnFundHierarchy,

        @Semantics.businessDate.to: true
  key   _HierarchyText.ValidityEndDate,

        @Semantics.businessDate.from: true
        _HierarchyText.ValidityStartDate,

        @Semantics.text: true
        cast(_HierarchyText.UniversalHierarchyText as fincs_fundhierarchytext preserving type )           as CnsldtnFundHierarchyText,


        /* associations */
        _HierarchyText._Language,
        _FinancialManagementArea,
        _Hierarchy
};
```
