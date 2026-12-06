---
name: I_CONTROLLINGAREA
description: "Controllingarea"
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
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_CONTROLLINGAREA

**Controllingarea**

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
| `ControllingArea` | ✓ | |  | `cast( tka01.kokrs as fis_kokrs preserving type )` | `CHAR(4)` | Controlling Area |
| `FiscalYearVariant` |  | |  | `cast( tka01.lmona as fis_periv preserving type )` | `CHAR(2)` | Fiscal Year Variant |
| `ControllingAreaName` |  | |  | `cast( tka01.bezei as fis_kokrs_name preserving type )` | `CHAR(25)` | Controlling Area Name |
| `ControllingAreaCurrency` |  | |  | `cast( tka01.waers as fis_kwaer preserving type )` | `CUKY(5)` | Controlling Area Currency |
| `ChartOfAccounts` |  | |  | `cast( tka01.ktopl as fis_ktopl preserving type )` | `CHAR(4)` | Chart of Accounts |
| `CostCenterStandardHierarchy` |  | |  | `cast( tka01.khinr as fis_ksthi preserving type )` | `CHAR(12)` | Cost Center Standard Hierarchy |
| `OperatingConcern` |  | |  | `erkrs` | `CHAR(4)` | Operating Concern |
| `ProfitCenterStandardHierarchy` |  | |  | `cast( tka01.phinr as fis_prctr_std_hier preserving type )` | `CHAR(12)` | Profit Center Standard Hierarchy |
| `BusinessProcessStandardHier` |  | |  | `cast( tka01.bphinr as fis_co_bphinr preserving type )` | `CHAR(12)` | Business Process Standard Hierarchy Area |
| `CreditDownPaymentDefaultGLAcct` |  | |  | `cast( tka01.kstar_fin as fis_kstar_fin preserving type )` | `CHAR(10)` | Default General Ledger Account for Supplier Down Payments |
| `DebitDownPaymentDefaultGLAcct` |  | |  | `cast( tka01.kstar_fid as fis_kstar_fid preserving type )` | `CHAR(10)` | Default General Ledger Account for Customer Down Payments |
| `ControllingAreaCurrencyRole` |  | |  | `cast( tka01.ctyp as fis_co_ctyp preserving type )` | `CHAR(2)` | Currency Type for Controlling Area |
| `FinancialManagementArea` |  | |  | `fikrs` | `CHAR(4)` | Financial Management Area |
| `ControllingAreaResponsibleUser` |  | |  | `cast( tka01.vname as fis_co_vname preserving type )` | `CHAR(12)` | Responsible User of Controlling Area |
| `DefaultProfitCenter` |  | |  | `cast( tka01.defprctr as fis_defprctr preserving type )` | `CHAR(10)` | Default Profit Center for Nonassigned Processes |
| `CtrlgStdFinStatementVersion` |  | |  | `cast( tka01.leading_fsv as fis_leading_fsv preserving type )` | `CHAR(42)` | Leading Controlling Financial Statement Version |
| `ProfitCenterAccountingCurrency` |  | |  | `case tka01.pcacurtp when '20' then cast( tka01.waers as fis_pcacur preserving type ) when '30' then cast( I_SAPClient.GroupCurrency as fis_pcacur preserving type ) else cast( tka01.pcacur as fis_pcacur preserving type ) end` | `CUKY(5)` | Local Currency for Profit Center Accounting |
| `_ChartOfAccountsText` | | ✓ | | | | |
| `_FinancialStatementVersion` | | ✓ | | | | |
| `_FinancialStatementVersionText` | | ✓ | | | | |
| `_Currency` | | ✓ | | | | |
| `_ChartOfAccounts` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_FinancialStatementVersion` | `I_FinancialStatementHier` | [0..*] |
| `_FinancialStatementVersionText` | `I_FinancialStatementHierT` | [0..*] |
| `_Currency` | `I_Currency` | [1] |
| `_ChartOfAccounts` | `I_ChartOfAccounts` | [1] |

## Source Code

```abap
@EndUserText.label: 'Controlling Area'
@Analytics:{
    dataCategory: #DIMENSION,
    dataExtraction: {
        enabled: true,
        delta.changeDataCapture: {
        automatic: true
        }
    }
}
@Analytics.technicalName: 'IFICONTAREA'
@VDM.viewType: #BASIC
@AccessControl.authorizationCheck: #NOT_REQUIRED
@ObjectModel.representativeKey: 'ControllingArea'
@ObjectModel.supportedCapabilities: [ #EXTRACTION_DATA_SOURCE, #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.sapObjectNodeType.name: 'ControllingArea'

@ObjectModel.usageType: {
  dataClass: #CUSTOMIZING,
  serviceQuality: #A,
  sizeCategory: #S
}

@Search.searchable: true

@Metadata.allowExtensions: true
@Metadata.ignorePropagatedAnnotations: true

//--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
//@AccessControl.privilegedAssociations: ['_ChartOfAccountsText']
// ]--GENERATED

define view entity I_ControllingArea
  as select from    tka01
    cross join I_SAPClient as I_SAPClient //on tka01.mandt = I_SAPClient.sapclient


  //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
  association [0..*] to I_ChartOfAccountsText    as _ChartOfAccountsText       on $projection.ChartOfAccounts = _ChartOfAccountsText.ChartOfAccounts
  // ]--GENERATED
  association [0..*] to I_FinancialStatementHier as _FinancialStatementVersion on $projection.CtrlgStdFinStatementVersion = _FinancialStatementVersion.FinancialStatementHierarchy
  association [0..*] to I_FinancialStatementHierT as _FinancialStatementVersionText  on $projection.CtrlgStdFinStatementVersion = _FinancialStatementVersionText.FinancialStatementHierarchy
  
  association [1]    to I_Currency               as _Currency                  on $projection.ControllingAreaCurrency = _Currency.Currency
  association [1]    to I_ChartOfAccounts        as _ChartOfAccounts           on $projection.ChartOfAccounts = _ChartOfAccounts.ChartOfAccounts

{

      @Search.defaultSearchElement: true
      @ObjectModel.text.element: ['ControllingAreaName']
  key cast( tka01.kokrs as fis_kokrs preserving type )              as ControllingArea,
      cast( tka01.lmona as fis_periv preserving type )              as FiscalYearVariant,
      @Semantics.text: true
      cast( tka01.bezei as fis_kokrs_name preserving type )         as ControllingAreaName,
      @ObjectModel.foreignKey.association: '_Currency'
      cast( tka01.waers as fis_kwaer preserving type )              as ControllingAreaCurrency,
      _Currency,
      //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ChartOfAccountsStdVH',
                     element: 'ChartOfAccounts' }
        }]
      @ObjectModel.text.association: '_ChartOfAccountsText'
      // ]--GENERATED
      @ObjectModel.foreignKey.association: '_ChartOfAccounts'
      cast( tka01.ktopl as fis_ktopl preserving type )              as ChartOfAccounts,
      _ChartOfAccounts,
      cast( tka01.khinr as fis_ksthi preserving type )              as CostCenterStandardHierarchy,
      tka01.erkrs                                                   as OperatingConcern,
      cast( tka01.phinr as fis_prctr_std_hier preserving type )     as ProfitCenterStandardHierarchy,
      cast( tka01.bphinr as fis_co_bphinr preserving type )         as BusinessProcessStandardHier,
      cast( tka01.kstar_fin as fis_kstar_fin preserving type )      as CreditDownPaymentDefaultGLAcct,
      cast( tka01.kstar_fid as fis_kstar_fid preserving type )      as DebitDownPaymentDefaultGLAcct,
      cast( tka01.ctyp as fis_co_ctyp preserving type )             as ControllingAreaCurrencyRole,
      tka01.fikrs                                                   as FinancialManagementArea,
      cast( tka01.vname as fis_co_vname preserving type )           as ControllingAreaResponsibleUser,
      cast( tka01.defprctr as fis_defprctr preserving type )        as DefaultProfitCenter,
      @ObjectModel.text.association: '_FinancialStatementVersionText'
      @ObjectModel.foreignKey.association: '_FinancialStatementVersion'
      cast( tka01.leading_fsv as fis_leading_fsv preserving type )  as CtrlgStdFinStatementVersion,
      @Consumption.filter.businessDate.at: true
      _FinancialStatementVersion,
      @Consumption.filter.businessDate.at: true
      _FinancialStatementVersionText,
      //tka01.xwbuk as CoCodeCrcyIsDifferent,

      //t000.mwaer as PCACUR30,
      //tka01.pcacur as PCACUR90,
      //tka01.waers as PCACUR20,
      //tka01.pcacurtp as CurrencyRole

      case
      tka01.pcacurtp
      when '20' then
        cast( tka01.waers as fis_pcacur preserving type )
      when '30' then
        cast( I_SAPClient.GroupCurrency as fis_pcacur preserving type )
      else
        cast( tka01.pcacur as fis_pcacur preserving type )
      end                                                        as ProfitCenterAccountingCurrency,
      //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
      @Consumption.hidden: true
      _ChartOfAccountsText
      // ]--GENERATED


};
```
