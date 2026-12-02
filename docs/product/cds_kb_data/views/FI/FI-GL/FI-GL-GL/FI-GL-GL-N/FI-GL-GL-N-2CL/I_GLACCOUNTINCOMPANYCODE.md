---
name: I_GLACCOUNTINCOMPANYCODE
description: "GL AccountINCompany Code"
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
  - company-code
  - gl-account
  - component:FI-GL-GL-N-2CL
  - lob:Finance
  - bo:CompanyCode
---
# I_GLACCOUNTINCOMPANYCODE

**GL AccountINCompany Code**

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
| `GLAccount` | ✓ | |  | `saknr` | `CHAR(10)` | G/L Account Number |
| `CompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `AuthorizationGroup` |  | |  | `begru` | `CHAR(4)` | Authorization Group |
| `AccountingClerk` |  | |  | `busab` | `CHAR(2)` | Accounting Clerk Abbreviation |
| `LastInterestCalcRunDate` |  | |  | `datlz` | `DATS(8)` | Date of Last Interest Calculation Run |
| `CreationDate` |  | |  | `erdat` | `DATS(8)` | Record Created On |
| `CreatedByUser` |  | |  | `ernam` | `CHAR(12)` | Name of Person who Created the Object |
| `LastChangeDateTime` |  | |  | `cast(case when skb1.last_changed_ts = 0 then cast( '19700101010101' as timestamp ) else skb1.last_changed_ts end as timestamp)` | `DEC(15)` | UTC Time Stamp in Short Form (YYYYMMDDhhmmss) |
| `PlanningLevel` |  | |  | `fdlev` | `CHAR(2)` | Planning Level |
| `HouseBank` |  | |  | `hbkid` | `CHAR(5)` | Short Key for a House Bank |
| `HouseBankAccount` |  | |  | `hktid` | `CHAR(5)` | ID for Account Details |
| `ExchRateDifferencesAccountDetn` |  | |  | `kdfsl` | `CHAR(4)` | Key for Exchange Rate Differences in Foreign Currency Accts |
| `ReconciliationAccountType` |  | |  | `mitkz` | `CHAR(1)` | Account Is Reconciliation Account |
| `TaxCategory` |  | |  | `mwskz` | `CHAR(2)` | Tax Category in Account Master Record |
| `InterestCalculationCode` |  | |  | `vzskz` | `CHAR(2)` | Interest Indicator |
| `GLAccountCurrency` |  | |  | `waers` | `CUKY(5)` | Account Currency |
| `ReconciliationAcctIsChangeable` |  | |  | `xmitk` | `CHAR(1)` | Indicator: Reconcil.Acct Ready for Input at Time of Posting? |
| `IsManagedExternally` |  | |  | `cast( substring(skb1.wmeth, 1, 1) as fac_gl_acct_extern_ind )` | `CHAR(1)` | Indicator: account managed in external system |
| `IsAutomaticallyPosted` |  | |  | `xintb` | `CHAR(1)` | Indicator: Is Account only Posted to Automatically? |
| `LineItemDisplayIsEnabled` |  | |  | `xkres` | `CHAR(1)` | Indicator: Can Line Items Be Displayed by Account? |
| `SupplementIsAllowed` |  | |  | `xnkon` | `CHAR(1)` | Indicator: Supplement for Automatic Postings ? |
| `IsOpenItemManaged` |  | |  | `xopvw` | `CHAR(1)` | Indicator: Open Item Management? |
| `InterestCalculationDate` |  | |  | `zindt` | `DATS(8)` | Key Date of Last Interest Calculation |
| `IntrstCalcFrequencyInMonths` |  | |  | `zinrt` | `NUMC(2)` | Interest Calculation Frequency in Months |
| `AcctgDocItmDisplaySequenceRule` |  | |  | `zuawa` | `CHAR(3)` | Key for sorting according to assignment numbers |
| `AlternativeGLAccount` |  | |  | `cast(skb1.altkt as fis_alternativeglaccount preserving type )` | `CHAR(10)` | Alternative G/L Account Number In Company Code |
| `JointVentureRecoveryCode` |  | |  | `recid` | `CHAR(2)` | Recovery Indicator |
| `CommitmentItem` |  | |  | `fipos` | `CHAR(14)` | Commitment Item |
| `CommitmentItemShortID` |  | |  | `cast(skb1.fipos as fmis_ci_internalname preserving type)` | `CHAR(14)` | Commitment Item Short ID |
| `TaxCodeIsRequired` |  | |  | `xmwno` | `CHAR(1)` | Indicator: Tax code is not a required field |
| `BalanceHasLocalCurrency` |  | |  | `xsalh` | `CHAR(1)` | Indicator: Manage Balances in Local Currency Only |
| `ValuationGroup` |  | |  | `bewgp` | `CHAR(10)` | Valuation Group |
| `APARToleranceGroup` |  | |  | `togru` | `CHAR(4)` | Tolerance Group for G/L Accounts |
| `AccountIsBlockedForPosting` |  | |  | `xspeb` | `CHAR(1)` | Indicator: Is Account Blocked for Posting? |
| `AccountIsMarkedForDeletion` |  | |  | `xloeb` | `CHAR(1)` | Indicator: Account Marked for Deletion? |
| `ClearingIsLedgerGroupSpecific` |  | |  | `xlgclr` | `CHAR(1)` | Open Item Management by Ledger Group |
| `CashPlanningGroup` |  | |  | `fdgrv` | `CHAR(10)` | Planning Group |
| `IsCashFlowAccount` |  | |  | `xgkon` | `CHAR(1)` | Cash Receipt Account / Cash Disbursement Account |
| `GLAcctInflationKey` |  | |  | `infky` | `CHAR(8)` | Inflation Key |
| `FieldStatusGroup` |  | |  | `fstag` | `CHAR(4)` | Field status group |
| `MultiCurrencyAccountingCode` |  | |  | `mcakey` | `CHAR(5)` | MCA Key |
| `IsExtendedOpenItemManaged` |  | |  | `x_uj_clr` | `CHAR(1)` | Extended Open Item Management |
| `_CompanyCode` | | ✓ | | | | |
| `_Text` | | ✓ | | | | |
| `_User` | | ✓ | | | | |
| `_Reconciliationaccttype` | | ✓ | | | | |
| `_JointVentureRecovery` | | ✓ | | | | |
| `_MultiCurrencyAccounting` | | ✓ | | | | |
| `_TaxCategory` | | ✓ | | | | |
| `_GLAcctInCoCodeStatus` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CompanyCode` | `I_CompanyCode` | [0..1] |
| `_Text` | `I_GlAccountTextInCompanycode` | [0..*] |
| `_User` | `I_User` | [1..1] |
| `_Reconciliationaccttype` | `I_Reconciliationaccttype` | [0..1] |
| `_JointVentureRecovery` | `I_JointVentureRecovery` | [0..1] |
| `_MultiCurrencyAccounting` | `I_MultiCurrencyAccounting` | [0..1] |
| `_TaxCategory` | `I_TaxCategory` | [0..1] |
| `_GLAcctInCoCodeStatus` | `I_GLAcctInCoCodeImplementStat` | [0..1] |
| `_CommitmentItemShortID` | `I_CommitmentItemShortID` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'General Ledger Account in Company Code'
@Analytics: {dataCategory: #DIMENSION, 
             dataExtraction: {
                                enabled: true,
                                delta.changeDataCapture: {
                                                           automatic: true        
                                                         }
                             }
             }
@VDM.viewType: #BASIC

@AbapCatalog: {
                 sqlViewName:      'IFIGLACCINCCODE',
                 preserveKey:      true,
                 buffering.status: #NOT_ALLOWED
              }

@ObjectModel: {
                 entityChangeStateId: 'LastChangeDateTime',
                 representativeKey: 'GLAccount',
                 sapObjectNodeType.name: 'OperatingGeneralLedgerAccount',
                 supportedCapabilities:[#CDS_MODELING_DATA_SOURCE,#SEARCHABLE_ENTITY,#EXTRACTION_DATA_SOURCE],
                 usageType: {
                                sizeCategory: #M,
                                dataClass:  #MASTER,
                                serviceQuality: #C
                            }
              }


@ClientHandling.algorithm: #SESSION_VARIABLE

@AccessControl.authorizationCheck: #CHECK

@Metadata.ignorePropagatedAnnotations: true
@Metadata.allowExtensions: true

@Search.searchable: true


define view I_GLAccountInCompanyCode 
  as select from skb1

  association [0..1] to I_CompanyCode                 as _CompanyCode             on  $projection.CompanyCode = _CompanyCode.CompanyCode
  association [0..*] to I_GlAccountTextInCompanycode  as _Text                    on  $projection.CompanyCode = _Text.CompanyCode
                                                                                  and $projection.GLAccount   = _Text.GLAccount
  association [1..1] to I_User                        as _User                    on  $projection.CreatedByUser = _User.UserID
  association [0..1] to I_Reconciliationaccttype      as _Reconciliationaccttype  on  $projection.ReconciliationAccountType = _Reconciliationaccttype.ReconciliationAccountType
  association [0..1] to I_JointVentureRecovery        as _JointVentureRecovery    on  $projection.CompanyCode              = _JointVentureRecovery.CompanyCode
                                                                                  and $projection.JointVentureRecoveryCode = _JointVentureRecovery.JointVentureRecoveryCode
  association [0..1] to I_MultiCurrencyAccounting     as _MultiCurrencyAccounting on  $projection.MultiCurrencyAccountingCode = _MultiCurrencyAccounting.MultiCurrencyAccountingCode

  association [0..1] to I_TaxCategory                 as _TaxCategory             on  $projection.CompanyCode = _TaxCategory.CompanyCode
                                                                                  and $projection.TaxCategory = _TaxCategory.TaxCategory

  association [0..1] to I_GLAcctInCoCodeImplementStat as _GLAcctInCoCodeStatus      on  $projection.CompanyCode  = _GLAcctInCoCodeStatus.CompanyCode
                                                                                  and $projection.GLAccount    = _GLAcctInCoCodeStatus.GLAccount
    
  association [0..1] to I_CommitmentItemShortID        as _CommitmentItemShortID  on  $projection.CommitmentItemShortID = _CommitmentItemShortID.CommitmentItemShortID
{
      @ObjectModel.text.association: '_Text'
      @Search.defaultSearchElement:true
      @Search.fuzzinessThreshold:0.8
      @Search.ranking:#HIGH
  key skb1.saknr                                                    as GLAccount,
      @ObjectModel.foreignKey.association: '_CompanyCode' //Inserted by VDM CDS Suite Plugin
  key skb1.bukrs                                                    as CompanyCode,
      skb1.begru                                                    as AuthorizationGroup,
      skb1.busab                                                    as AccountingClerk,
      skb1.datlz                                                    as LastInterestCalcRunDate,
      skb1.erdat                                                    as CreationDate,
      skb1.ernam                                                    as CreatedByUser,
      cast(case
        when skb1.last_changed_ts    = 0 then cast( '19700101010101' as timestamp )
        else skb1.last_changed_ts
      end as timestamp)                                             as LastChangeDateTime,
      skb1.fdlev                                                    as PlanningLevel,
      skb1.hbkid                                                    as HouseBank,
      skb1.hktid                                                    as HouseBankAccount,
      skb1.kdfsl                                                    as ExchRateDifferencesAccountDetn,
      @ObjectModel.foreignKey.association: '_Reconciliationaccttype'
      skb1.mitkz                                                    as ReconciliationAccountType,
      @ObjectModel.foreignKey.association: '_TaxCategory'
      skb1.mwskz                                                    as TaxCategory,
      skb1.vzskz                                                    as InterestCalculationCode,
      skb1.waers                                                    as GLAccountCurrency,
      skb1.xmitk                                                    as ReconciliationAcctIsChangeable,
      //skb1.wmeth as IsManagedExternally,
      cast( substring(skb1.wmeth, 1, 1) as fac_gl_acct_extern_ind ) as IsManagedExternally,
      skb1.xintb                                                    as IsAutomaticallyPosted,
      skb1.xkres                                                    as LineItemDisplayIsEnabled,
      skb1.xnkon                                                    as SupplementIsAllowed,
      skb1.xopvw                                                    as IsOpenItemManaged,
      skb1.zindt                                                    as InterestCalculationDate,
      skb1.zinrt                                                    as IntrstCalcFrequencyInMonths,
      skb1.zuawa                                                    as AcctgDocItmDisplaySequenceRule,
      cast(skb1.altkt as fis_alternativeglaccount preserving type ) as AlternativeGLAccount,
      skb1.recid                                                    as JointVentureRecoveryCode,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor: 'CommitmentItemShortID'
      skb1.fipos                                                    as CommitmentItem,
      cast(skb1.fipos as fmis_ci_internalname preserving type)      as CommitmentItemShortID,
      skb1.xmwno                                                    as TaxCodeIsRequired,
      skb1.xsalh                                                    as BalanceHasLocalCurrency,
      skb1.bewgp                                                    as ValuationGroup,
      skb1.togru                                                    as APARToleranceGroup,
      skb1.xspeb                                                    as AccountIsBlockedForPosting,
      skb1.xloeb                                                    as AccountIsMarkedForDeletion,
      skb1.xlgclr                                                   as ClearingIsLedgerGroupSpecific,
      skb1.fdgrv                                                    as CashPlanningGroup,
      skb1.xgkon                                                    as IsCashFlowAccount,
      skb1.infky                                                    as GLAcctInflationKey,
      skb1.fstag                                                    as FieldStatusGroup,
      skb1.mcakey                                                   as MultiCurrencyAccountingCode,
      skb1.x_uj_clr                                                 as IsExtendedOpenItemManaged,
      _User,
      _CompanyCode,
      _Text,
      @ObjectModel.association.boundFields.dataMatchesSourceAndTargetTypes: true
      _Reconciliationaccttype,
      _JointVentureRecovery,
      _MultiCurrencyAccounting,
      _TaxCategory,
      _GLAcctInCoCodeStatus
};
```
