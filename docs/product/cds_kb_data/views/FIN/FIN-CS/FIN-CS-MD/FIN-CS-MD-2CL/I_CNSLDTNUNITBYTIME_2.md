---
name: I_CNSLDTNUNITBYTIME_2
description: "Cnsldtnunitbytime 2"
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
# I_CNSLDTNUNITBYTIME_2

**Cnsldtnunitbytime 2**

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
| `ConsolidationUnit` | ✓ | |  | `cast(ConsolidationUnit as fincs_consolidationunit preserving type )` | `CHAR(18)` | Consolidation Unit |
| `FromFiscalYearPeriod` | ✓ | |  | `cast(FromFiscalYearPeriod as fincs_fromfiscalyearperiod)` | `NUMC(7)` | From Fiscal Year Period |
| `ToFiscalYearPeriod` |  | |  | `cast(ToFiscalYearPeriod as fincs_tofiscalyearperiod)` | `NUMC(7)` | To Fiscal Year Period |
| `ConsolidationUnitLocalCurrency` |  | |  | `cast(ConsolidationUnitLocalCurrency as fincs_unitlocalcurrency preserving type )` | `CUKY(5)` | Consolidation Local Currency |
| `Company` |  | |  | `cast(Company as fincs_company preserving type )` | `CHAR(6)` | Company |
| `_Currency` | | ✓ | | | | |
| `_Company` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Currency` | `I_Currency` | [0..1] |
| `_Company` | `I_CnsldtnCompany` | [0..1] |

## Source Code

```abap
@Analytics: {
  internalName: #LOCAL,
  dataExtraction.enabled: true,
  technicalName: 'ICSCONSUNITATD2'
}
@AccessControl.authorizationCheck: #MANDATORY
@Metadata:{
  ignorePropagatedAnnotations: true,
  allowExtensions: true
}
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #C,
    sizeCategory: #S},
  representativeKey: 'ConsolidationUnit',
  modelingPattern: #ANALYTICAL_DIMENSION,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #SQL_DATA_SOURCE,
                          #EXTRACTION_DATA_SOURCE,
                          #ANALYTICAL_DIMENSION ],
  sapObjectNodeType.name: 'ConsolidationUnitByTime'
}
@Search.searchable: true
@VDM.viewType: #BASIC
@EndUserText.label: 'Consolidation Unit by Time'

/*+[hideWarning] { "IDS" : [ "KEY_CHECK" ]  } */
define view entity I_CnsldtnUnitByTime_2
  as select from P_CnsldtnUnitByTime

  association [0..1] to I_Currency       as _Currency on $projection.ConsolidationUnitLocalCurrency = _Currency.Currency

  association [0..1] to I_CnsldtnCompany as _Company  on $projection.Company = _Company.Company

{
      @ObjectModel:{
        sapObjectNodeTypeReference: 'ConsolidationUnit' }
      @Search:{ defaultSearchElement: true, ranking: #HIGH, fuzzinessThreshold: 0.8 }
      @Consumption.valueHelpDefinition: [{ entity:{ name: 'I_CnsldtnUnitVH', element: 'ConsolidationUnit' } }]
  key cast(ConsolidationUnit as fincs_consolidationunit preserving type )              as ConsolidationUnit,

      @Semantics.fiscal.yearPeriod: true
  key cast(FromFiscalYearPeriod as fincs_fromfiscalyearperiod)                         as FromFiscalYearPeriod,

      @Semantics.fiscal.yearPeriod: true
      cast(ToFiscalYearPeriod   as fincs_tofiscalyearperiod)                           as ToFiscalYearPeriod,

      @ObjectModel: {
        foreignKey.association: '_Currency',
        sapObjectNodeTypeReference: 'Currency'
        }
      @Consumption.valueHelpDefinition: [{ entity:{ name: 'I_CurrencyStdVH', element: 'Currency' } }]
      cast(ConsolidationUnitLocalCurrency as fincs_unitlocalcurrency preserving type ) as ConsolidationUnitLocalCurrency,

      @ObjectModel: {
        foreignKey.association: '_Company',
        sapObjectNodeTypeReference: 'Company'
        }
      // 2302: I_GlobalCompany and I_CnsldtnCompany are equivalent. Future: replace by I_CnsldtnCompanyVH
      @Consumption.valueHelpDefinition: [{ entity:{ name: 'I_Globalcompany', element: 'Company' } }]
      cast(Company as fincs_company preserving type )                                  as Company,


      _Currency,
      _Company
}
```
