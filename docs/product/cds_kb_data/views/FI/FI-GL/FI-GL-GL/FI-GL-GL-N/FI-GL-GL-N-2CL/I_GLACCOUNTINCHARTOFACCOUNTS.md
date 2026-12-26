---
name: I_GLACCOUNTINCHARTOFACCOUNTS
description: "GL AccountINCHARTOFACCOUNTS"
app_component: FI-GL-GL-N-2CL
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
  - FI-GL-GL
  - interface-view
  - gl-account
  - component:FI-GL-GL-N-2CL
  - lob:Finance
---
# I_GLACCOUNTINCHARTOFACCOUNTS

**GL AccountINCHARTOFACCOUNTS**

| Property | Value |
|---|---|
| App Component | `FI-GL-GL-N-2CL` |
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
| `ChartOfAccounts` | ✓ | |  | `ktopl` | `CHAR(4)` | Chart of Accounts |
| `GLAccount` | ✓ | |  | `saknr` | `CHAR(10)` | G/L Account Number |
| `IsBalanceSheetAccount` |  | |  | `cast( ska1.xbilk as isbalancesheetaccount )` | `CHAR(1)` | Is Balance Sheet Account |
| `GLAccountGroup` |  | |  | `ktoks` | `CHAR(4)` | G/L Account Group |
| `CorporateGroupChartOfAccounts` |  | | `_ChartOfAccounts` | `CorporateGroupChartOfAccounts` | `CHAR(4)` | Group Chart of Accts |
| `CorporateGroupAccount` |  | |  | `bilkt` | `CHAR(10)` | Group Account Number |
| `ProfitLossAccountType` |  | |  | `gvtyp` | `CHAR(2)` | P&L statement account type |
| `SampleGLAccount` |  | |  | `mustr` | `CHAR(10)` | Number of the Sample Account |
| `AccountIsMarkedForDeletion` |  | |  | `xloev` | `CHAR(1)` | Indicator: Account Marked for Deletion? |
| `AccountIsBlockedForCreation` |  | |  | `xspea` | `CHAR(1)` | Indicator: Account Is Blocked for Creation ? |
| `AccountIsBlockedForPosting` |  | |  | `xspeb` | `CHAR(1)` | Indicator: Is Account Blocked for Posting? |
| `AccountIsBlockedForPlanning` |  | |  | `xspep` | `CHAR(1)` | Indicator: Account Blocked for Planning ? |
| `PartnerCompany` |  | |  | `vbund` | `CHAR(6)` | Company ID of Trading Partner |
| `FunctionalArea` |  | |  | `func_area` | `CHAR(16)` | Functional Area |
| `CreationDate` |  | |  | `erdat` | `DATS(8)` | Record Created On |
| `CreatedByUser` |  | |  | `ernam` | `CHAR(12)` | Name of Person who Created the Object |
| `LastChangeDateTime` |  | |  | `last_changed_ts` | `DEC(15)` | UTC Time Stamp in Short Form (YYYYMMDDhhmmss) |
| `GLAccountType` |  | |  | `glaccount_type` | `CHAR(1)` | Type of a General Ledger Account |
| `GLAccountSubtype` |  | |  | `glaccount_subtype` | `CHAR(1)` | Subtype of a GL Account |
| `GLAccountExternal` |  | |  | `cast( ska1.sakan as fac_sakan )` | `CHAR(10)` | G/L Account Number |
| `BankReconciliationAccount` |  | |  | `main_saknr` | `CHAR(10)` | Bank Reconciliation Account |
| `IsProfitLossAccount` |  | |  | `cast(case when ska1.xbilk = 'X' then ' ' else 'X' end as xbilk)` | `CHAR(1)` | Indicator: Account is a balance sheet account? |
| `_ChartOfAccountsText` | | ✓ | | | | |
| `_GLAccountGroupText` | | ✓ | | | | |
| `_ChartOfAccounts` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |
| `_GLAccountType` | | ✓ | | | | |
| `_GLAccountSubtype` | | ✓ | | | | |
| `_RetainedEarningsGLAccount` | | ✓ | | | | |
| `_GLAccountHierarchyNode` | | ✓ | | | | |
| `_FunctionalArea` | | ✓ | | | | |
| `_User` | | ✓ | | | | |
| `_GlobalCompany` | | ✓ | | | | |
| `_GLAccountGroup` | | ✓ | | | | |
| `_GLAcctInChartOfAcctsProdn` | | ✓ | | | | |
| `_GLAcctInChartOfAcctsStatus` | | ✓ | | | | |
| `_PublicSector` | | ✓ | | | | |
| `_CorporateGroupChartOfAccounts` | | ✓ | | | | |
| `_CorporateGroupAccount` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_ChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_GLAccountGroupText` | `I_GLAccountGroupText` | [0..*] |
| `_ChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_Text` | `I_GLAccountText` | [0..*] |
| `_GLAccountType` | `I_GLAccountType` | [0..1] |
| `_GLAccountSubtype` | `I_GLAccountSubtype` | [0..1] |
| `_RetainedEarningsGLAccount` | `I_RetainedEarningsGLAccount` | [0..1] |
| `_GLAccountHierarchyNode` | `I_GLAccountHierarchyNode` | [0..*] |
| `_FunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_User` | `I_User` | [1..1] |
| `_GlobalCompany` | `I_Globalcompany` | [1..1] |
| `_GLAccountGroup` | `I_GLAccountGroup` | [0..1] |
| `_GLAcctInChartOfAcctsProdn` | `I_GLAcctInChartOfAcctsProdn` | [0..1] |
| `_GLAcctInChartOfAcctsStatus` | `I_GLAcctInCOAImplementStat` | [0..1] |
| `_PublicSector` | `I_GLAccountForPublicSector` | [0..1] |
| `_CorporateGroupChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_CorporateGroupAccount` | `I_GLAccountInChartOfAccounts` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'G/L Account In Chart Of Accounts'

@Analytics: {
dataCategory: #DIMENSION,
    dataExtraction: {
    enabled: true,
        delta.changeDataCapture: {
        mapping:
            [ { table: 'SKA1',
                role: #MAIN,
                viewElement: ['ChartOfAccounts', 'GLAccount'],
                tableElement: ['ktopl', 'saknr']
            },
            { table: 'T004',
            role: #LEFT_OUTER_TO_ONE_JOIN,
            viewElement: ['CorporateGroupChartOfAccounts'],
            tableElement: ['ktopl']
            } ]
        }
    }
}

@ObjectModel: {representativeKey: 'GLAccount',
               sapObjectNodeType.name: 'GeneralLedgerAccount', //BS
               supportedCapabilities:[#CDS_MODELING_DATA_SOURCE,#SEARCHABLE_ENTITY,#EXTRACTION_DATA_SOURCE],
               entityChangeStateId: 'LastChangeDateTime',
               usageType: {
                            dataClass: #MASTER,
                            serviceQuality: #B,
                            sizeCategory: #M
                           }
              } 
              
@VDM.viewType: #BASIC 
@AbapCatalog.sqlViewName: 'IFIGLACCINCOA'

//@AccessControl.authorizationCheck: #CHECK
@AbapCatalog.buffering.status: #NOT_ALLOWED

@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@AccessControl.authorizationCheck: #CHECK
@Search.searchable: true
@Metadata.allowExtensions: true
@AbapCatalog.preserveKey:true
//--[ GENERATED:012:29JlHNUf7jY4ip0dSlCN8W
@AccessControl.privilegedAssociations: ['_ChartOfAccountsText','_GLAccountGroupText']
// ]--GENERATED

define view I_GLAccountInChartOfAccounts
  as select from ska1
  
  
  //--[ GENERATED:012:29JlHNUf7jY4ip0dSlCN8W
  association [0..*] to I_ChartOfAccountsText      as _ChartOfAccountsText on   $projection.ChartOfAccounts = _ChartOfAccountsText.ChartOfAccounts
  association [0..*] to I_GLAccountGroupText      as _GLAccountGroupText on   $projection.GLAccountGroup = _GLAccountGroupText.GLAccountGroup
                                                                                 and   $projection.ChartOfAccounts = _GLAccountGroupText.ChartOfAccounts
  // ]--GENERATED
  association [0..1] to I_ChartOfAccounts           as _ChartOfAccounts           on  $projection.ChartOfAccounts = _ChartOfAccounts.ChartOfAccounts

  association [0..*] to I_GLAccountText             as _Text                      on  $projection.ChartOfAccounts = _Text.ChartOfAccounts
                                                                                  and $projection.GLAccount       = _Text.GLAccount

  association [0..1] to I_GLAccountType             as _GLAccountType             on  $projection.GLAccountType = _GLAccountType.GLAccountType
  
  association [0..1] to I_GLAccountSubtype          as _GLAccountSubtype          on  $projection.GLAccountSubtype = _GLAccountSubtype.GLAccountSubtype
  
  association [0..1] to I_RetainedEarningsGLAccount as _RetainedEarningsGLAccount on  $projection.ChartOfAccounts       = _RetainedEarningsGLAccount.ChartOfAccounts
                                                                                  and $projection.ProfitLossAccountType = _RetainedEarningsGLAccount.ProfitLossAccountType


  association [0..*] to I_GLAccountHierarchyNode    as _GLAccountHierarchyNode    on  $projection.GLAccount       = _GLAccountHierarchyNode.GLAccount
                                                                                  and $projection.ChartOfAccounts = _GLAccountHierarchyNode.ChartOfAccounts

  association [0..1] to I_FunctionalArea            as _FunctionalArea            on  $projection.FunctionalArea = _FunctionalArea.FunctionalArea

  association [1..1] to I_User                      as _User                      on  $projection.CreatedByUser = _User.UserID

  association [1..1] to I_Globalcompany             as _GlobalCompany             on  $projection.PartnerCompany = _GlobalCompany.Company

  association [0..1] to I_GLAccountGroup            as _GLAccountGroup            on  $projection.GLAccountGroup  = _GLAccountGroup.GLAccountGroup
                                                                                  and $projection.ChartOfAccounts = _GLAccountGroup.ChartOfAccounts
                                                                                  
  association [0..1] to I_GLAcctInChartOfAcctsProdn as _GLAcctInChartOfAcctsProdn on  $projection.ChartOfAccounts  = _GLAcctInChartOfAcctsProdn.ChartOfAccounts
                                                                                  and $projection.GLAccount        = _GLAcctInChartOfAcctsProdn.GLAccount

  association [0..1] to I_GLAcctInCOAImplementStat as _GLAcctInChartOfAcctsStatus   on  $projection.ChartOfAccounts  = _GLAcctInChartOfAcctsStatus.ChartOfAccounts
                                                                                  and $projection.GLAccount        = _GLAcctInChartOfAcctsStatus.GLAccount
                                                                                                                                                                                                                           
  association [0..1] to I_GLAccountForPublicSector as _PublicSector               on  $projection.ChartOfAccounts = _PublicSector.ChartOfAccounts
                                                                                  and $projection.GLAccount       = _PublicSector.GLAccount                                                                                        

  association [0..1] to I_ChartOfAccounts            as _CorporateGroupChartOfAccounts on  $projection.CorporateGroupChartOfAccounts = _CorporateGroupChartOfAccounts.ChartOfAccounts
  association [0..1] to I_GLAccountInChartOfAccounts as _CorporateGroupAccount         on  $projection.CorporateGroupChartOfAccounts = _CorporateGroupAccount.ChartOfAccounts
                                                                                       and $projection.CorporateGroupAccount         = _CorporateGroupAccount.GLAccount


{
      //--[ GENERATED:012:29JlHNUf7jY4ip0dSlCN8W
      @Consumption.valueHelpDefinition: [ 
        { entity:  { name:    'I_ChartOfAccountsStdVH',
                     element: 'ChartOfAccounts' }
        }]
      @ObjectModel.text.association: '_ChartOfAccountsText'
      // ]--GENERATED
      @ObjectModel.foreignKey.association: '_ChartOfAccounts' //Inserted by VDM CDS Suite Plugin
      @Search.defaultSearchElement:true
      @Search.fuzzinessThreshold:0.8
      @Search.ranking:#HIGH 
  key ska1.ktopl                                     as ChartOfAccounts,
      @ObjectModel.text.association: '_Text'
      @ObjectModel.hierarchy.association: '_GLAccountHierarchyNode'
  key ska1.saknr                                     as GLAccount,
      cast( ska1.xbilk as isbalancesheetaccount )    as IsBalanceSheetAccount,
      //--[ GENERATED:012:29JlHNUf7jY4ip0dSlCN8W
      @Consumption.valueHelpDefinition: [ 
        { entity:  { name:    'I_GLAccountGroupStdVH',
                     element: 'GLAccountGroup' },
          additionalBinding: [{ localElement: 'ChartOfAccounts',
                                element: 'ChartOfAccounts' }]
        }]
      @ObjectModel.text.association: '_GLAccountGroupText'
      // ]--GENERATED
      @ObjectModel.foreignKey.association: '_GLAccountGroup'
      ska1.ktoks                                     as GLAccountGroup,
      @ObjectModel.foreignKey.association: '_CorporateGroupChartOfAccounts'
      _ChartOfAccounts.CorporateGroupChartOfAccounts as CorporateGroupChartOfAccounts,
      @ObjectModel.foreignKey.association: '_CorporateGroupAccount'
      ska1.bilkt                                     as CorporateGroupAccount,
      ska1.gvtyp                                     as ProfitLossAccountType,
      ska1.mustr                                     as SampleGLAccount,
      ska1.xloev                                     as AccountIsMarkedForDeletion,
      ska1.xspea                                     as AccountIsBlockedForCreation,
      ska1.xspeb                                     as AccountIsBlockedForPosting,
      ska1.xspep                                     as AccountIsBlockedForPlanning,
      @ObjectModel.foreignKey.association: '_GlobalCompany'
      ska1.vbund                                     as PartnerCompany,
      @ObjectModel.foreignKey.association: '_FunctionalArea' //Inserted by VDM CDS Suite Plugin
      ska1.func_area                                 as FunctionalArea,
      @Semantics.systemDate.createdAt: true
      ska1.erdat                                     as CreationDate,
      ska1.ernam                                     as CreatedByUser,
      @Semantics.systemDateTime.lastChangedAt: true
      ska1.last_changed_ts                           as LastChangeDateTime,
      @ObjectModel.foreignKey.association: '_GLAccountType' //Inserted by VDM CDS Suite Plugin
      ska1.glaccount_type                            as GLAccountType,
      @ObjectModel.foreignKey.association: '_GLAccountSubtype'
      ska1.glaccount_subtype                         as GLAccountSubtype,
      cast( ska1.sakan as fac_sakan )                as GLAccountExternal,
      ska1.main_saknr                                as BankReconciliationAccount,
      //ska1.sakan                                     as GLAccountExternal,
      @EndUserText.label: 'Profit Loss Account'
      cast(case when ska1.xbilk = 'X' then
          ' '
      else
          'X'
      end as xbilk)                                  as IsProfitLossAccount,
      _User,
      _ChartOfAccounts,
      _Text,
      _GLAccountHierarchyNode,
      _FunctionalArea,
      _RetainedEarningsGLAccount,
      _GLAccountType,
      _GLAccountSubtype,
      _GLAccountGroup,
      _GlobalCompany,
      _GLAcctInChartOfAcctsProdn,
      _GLAcctInChartOfAcctsStatus,
      _PublicSector,
      //--[ GENERATED:012:29JlHNUf7jY4ip0dSlCN8W
      @Consumption.hidden: true
      _ChartOfAccountsText,
      @Consumption.hidden: true
      _GLAccountGroupText,
      // ]--GENERATED
      _CorporateGroupChartOfAccounts,
      _CorporateGroupAccount      

};
```
