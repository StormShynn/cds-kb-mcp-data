---
name: I_REVENUEACCOUNTINGCONTRACT
description: "Revenueaccountingcontract"
app_component: FI-RA-2CL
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
  - FI-RA
  - interface-view
  - contract
  - component:FI-RA-2CL
  - lob:Finance
---
# I_REVENUEACCOUNTINGCONTRACT

**Revenueaccountingcontract**

| Property | Value |
|---|---|
| App Component | `FI-RA-2CL` |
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
| `RevenueAccountingContract` | ✓ | |  | `cast(contract_id as farr_cds_contract_id preserving type)` | `CHAR(14)` | Revenue Contract |
| `CompanyCode` |  | |  | `company_code` | `CHAR(4)` | Company Code |
| `RevnAcctgContractDescription` |  | |  | `description` | `CHAR(60)` | Description of Revenue Accounting Items |
| `TotContractualPrcInSlsDocCrcy` |  | |  | `cast(trx_price as farr_cds_contractual_price preserving type)` | `CURR(25)` | Contractual Price |
| `RevnAcctgContractCategory` |  | |  | `contract_cat` | `CHAR(4)` | Contract Category |
| `RevnAcctgSalesOrganization` |  | |  | `sales_org` | `CHAR(20)` | Sales Organization for Revenue Accounting |
| `AllocEffctAmountInSalesDocCrcy` |  | |  | `cast(alloc_differ as farr_corr_amt preserving type)` | `CURR(23)` | Allocation Effect |
| `AccountingPrinciple` |  | |  | `acct_principle` | `CHAR(4)` | Accounting Principle |
| `NumberOfPerformanceObligations` |  | |  | `cast(num_of_pob as farr_cds_num_of_pobs preserving type)` | `INT4(10)` | Number of Performance Obligations |
| `SalesDocumentCurrency` |  | |  | `cast(trx_price_curk as waerk preserving type)` | `CUKY(5)` | SD Document Currency |
| `BusinessPartner` |  | |  | `partner` | `CHAR(10)` | Business Partner Number |
| `Customer` |  | |  | `customer_id` | `CHAR(10)` | Customer Number |
| `CustomerGroup` |  | |  | `customer_grp` | `CHAR(10)` | Group Key |
| `RAContractHasAllocationEffect` |  | |  | `cast(price_adjusted as farr_cds_has_alloc_effect preserving type)` | `CHAR(1)` | Has Allocation Effect |
| `RAContrBalanceDerivationRule` |  | |  | `liab_method` | `CHAR(1)` | Contract Balance Presentation |
| `RAPostLevelOfContractBalance` |  | |  | `liability_post_mode` | `CHAR(1)` | Level for Posting Liabilities and Assets to Posting Table |
| `RevnAcctgContractStatus` |  | |  | `status` | `CHAR(1)` | Contract Status |
| `RAContractCompletionDate` |  | |  | `cast(completion_date as farr_cds_contr_completion_date preserving type)` | `DATS(8)` | Contract Completion Date |
| `RevnContrAssetsImpairmentDate` |  | |  | `cast(asset_impairment_date as farr_cds_asset_impairment_date preserving type)` | `DATS(8)` | Date on which the Contract was Terminated Early |
| `RAContractHasAssetsImpairment` |  | |  | `cast(case asset_impairment_date when '00000000' then ' ' else 'X' end as farr_cds_has_impair_of_assets preserving type)` | `CHAR(1)` | Contract was Terminated Early |
| `RevnAcctgContractCreatedByUser` |  | |  | `cast(created_by as fis_cc_erfnm preserving type)` | `CHAR(12)` | Created By |
| `RevnAcctgContractCreationDate` |  | |  | `cast(created_on as farr_cds_created_on preserving type)` | `DATS(8)` | Created On |
| `RAContractLastChangedByUsr` |  | |  | `cast(last_changed_by as fis_aufaenam preserving type)` | `CHAR(12)` | Last Changed By |
| `RAContractIsSoftDeleted` |  | |  | `soft_deleted` | `CHAR(1)` | Soft Deleted |
| `RAContractLastChangeDate` |  | |  | `last_changed_on` | `DATS(8)` | Last Changed On |
| `RAContractLastSavedDateTime` |  | |  | `last_saved_on` | `DEC(21)` | UTC Time Stamp in Long Form (YYYYMMDDhhmmssmmmuuun) |
| `RAContractReceivableAdjmtAcct` |  | |  | `recei_adj_account` | `CHAR(10)` | Receivable Adjustment Account |
| `RAContractAssetAccount` |  | |  | `asset_account` | `CHAR(10)` | Contract Asset Account |
| `RAContractLiabilityAccount` |  | |  | `liability_account` | `CHAR(10)` | Contract Liability Account |
| `RAContractIsManuallyChanged` |  | |  | `manual_changed` | `CHAR(1)` | Manually Changed |
| `RAContractIsManuallyAllocated` |  | |  | `cast(manual_allocated as farr_cds_manual_price_alloc preserving type)` | `CHAR(1)` | Price was allocated manually on the Contract |
| `RAContrHasMnlPrcAllocConflict` |  | |  | `cast(manual_price_alloc_conflict as farr_cds_has_alloc_conflict preserving type)` | `CHAR(1)` | Contract has a manual price allocation conflict |
| `FinancialValuationObjectType` |  | |  | `cast('RARC' as val_obj_type preserving type)` | `CHAR(4)` | Type of the Financial Valuation Object |
| `FinancialValuationObject` |  | |  | `cast(contract_id as val_obj_id)` | `CHAR(32)` | Identifier of the Financial Valuation Object |
| `FinancialValuationSubobject` |  | |  | `cast(' ' as val_subobj_id preserving type)` | `CHAR(32)` | Identifier of the Financial Valuation Subobject |
| `RAContractIsCreatedByContrMgr` |  | |  | `rar_version_code` | `CHAR(1)` | RAR version code |
| `IsBusinessPurposeCompleted` |  | |  | `is_blocked` | `CHAR(1)` | Is Blocked |
| `RAContractTransformRecnclnKey` |  | |  | `ccm_ocm_recon_key` | `CHAR(14)` | Reconciliation Key for a Contract in a Revenue Acctg. Period |
| `RAContractPostingMode` |  | |  | `posting_mode` | `CHAR(1)` | Posting Mode |
| `RAContractIsUniversal` |  | |  | `universal_rev_contr` | `CHAR(1)` | Universal Revenue Recognition Contract |
| `_BusinessPartner` | | ✓ | | | | |
| `_Customer` | | ✓ | | | | |
| `_CustomerGroup` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_AccountingPrinciple` | | ✓ | | | | |
| `_RAContractCategory` | | ✓ | | | | |
| `_Currency` | | ✓ | | | | |
| `_SalesOrganization` | | ✓ | | | | |
| `_BalanceDerivationRule` | | ✓ | | | | |
| `_PostLevel` | | ✓ | | | | |
| `_RAContractStatus` | | ✓ | | | | |
| `_CreatedByUser` | | ✓ | | | | |
| `_ChangedByUser` | | ✓ | | | | |
| `_SAPObjectType` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BusinessPartner` | `I_BusinessPartner` | [0..1] |
| `_Customer` | `I_Customer` | [0..1] |
| `_CustomerGroup` | `I_CustomerGroup` | [0..1] |
| `_CompanyCode` | `I_CompanyCode` | [1..1] |
| `_AccountingPrinciple` | `I_AccountingPrinciple` | [1..1] |
| `_RAContractCategory` | `I_RAContractCategory` | [1..1] |
| `_Currency` | `I_Currency` | [0..1] |
| `_SalesOrganization` | `I_SalesOrganization` | [0..1] |
| `_BalanceDerivationRule` | `I_RAContrBalanceDerivationRule` | [0..1] |
| `_PostLevel` | `I_RAPostLevelOfContractBalance` | [0..1] |
| `_RAContractStatus` | `I_RAContractStatus` | [1..1] |
| `_CreatedByUser` | `I_User` | [1..1] |
| `_ChangedByUser` | `I_User` | [1..1] |
| `_SAPObjectType` | `I_SAPObjectType` | [1..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #MANDATORY
@AccessControl.personalData.blocking: #('TRANSACTIONAL_DATA')
@AccessControl.privilegedAssociations:  [ '_CreatedByUser', '_ChangedByUser' ]

@Analytics.dataCategory: #DIMENSION
@Analytics.technicalName: 'IRACONTRACT'

@EndUserText.label: 'Revenue Accounting Contract'

@Metadata.allowExtensions:true
@Metadata.ignorePropagatedAnnotations: true //C1 release shall be annotated with this

@ObjectModel.representativeKey: 'RevenueAccountingContract'
@ObjectModel.semanticKey: ['RevenueAccountingContract']
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
@ObjectModel.usageType: {serviceQuality: #A, sizeCategory: #XXL, dataClass: #TRANSACTIONAL}

@VDM.viewType: #BASIC

define view entity I_RevenueAccountingContract
  as select from farr_d_contract

  association [0..1] to I_BusinessPartner              as _BusinessPartner       on $projection.BusinessPartner = _BusinessPartner.BusinessPartner
  association [0..1] to I_Customer                     as _Customer              on $projection.Customer = _Customer.Customer
  association [0..1] to I_CustomerGroup                as _CustomerGroup         on $projection.CustomerGroup = _CustomerGroup.CustomerGroup
  association [1..1] to I_CompanyCode                  as _CompanyCode           on $projection.CompanyCode = _CompanyCode.CompanyCode
  association [1..1] to I_AccountingPrinciple          as _AccountingPrinciple   on $projection.AccountingPrinciple = _AccountingPrinciple.AccountingPrinciple
  association [1..1] to I_RAContractCategory           as _RAContractCategory    on $projection.RevnAcctgContractCategory = _RAContractCategory.RevnAcctgContractCategory
  association [0..1] to I_Currency                     as _Currency              on $projection.SalesDocumentCurrency = _Currency.Currency
  association [0..1] to I_SalesOrganization            as _SalesOrganization     on $projection.RevnAcctgSalesOrganization = _SalesOrganization.SalesOrganization
  association [0..1] to I_RAContrBalanceDerivationRule as _BalanceDerivationRule on $projection.RAContrBalanceDerivationRule = _BalanceDerivationRule.RAContrBalanceDerivationRule
  association [0..1] to I_RAPostLevelOfContractBalance as _PostLevel             on $projection.RAPostLevelOfContractBalance = _PostLevel.RAPostLevelOfContractBalance
  association [1..1] to I_RAContractStatus             as _RAContractStatus      on $projection.RevnAcctgContractStatus = _RAContractStatus.RevnAcctgContractStatus
  association [1..1] to I_User                         as _CreatedByUser         on $projection.RevnAcctgContractCreatedByUser = _CreatedByUser.UserID
  association [1..1] to I_User                         as _ChangedByUser         on $projection.RAContractLastChangedByUsr = _ChangedByUser.UserID
  association [1..1] to I_SAPObjectType                as _SAPObjectType         on $projection.RevenueAccountingContract = _SAPObjectType.SAPObjectType

{
  key cast(contract_id as farr_cds_contract_id preserving type)                        as RevenueAccountingContract,

      @ObjectModel.foreignKey.association: '_CompanyCode'
      company_code                                                                     as CompanyCode,

      description                                                                      as RevnAcctgContractDescription,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(trx_price as farr_cds_contractual_price preserving type)                    as TotContractualPrcInSlsDocCrcy,

      @ObjectModel.foreignKey.association: '_RAContractCategory'
      contract_cat                                                                     as RevnAcctgContractCategory,

      sales_org                                                                        as RevnAcctgSalesOrganization,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(alloc_differ as farr_corr_amt preserving type)                              as AllocEffctAmountInSalesDocCrcy,

      @ObjectModel.foreignKey.association: '_AccountingPrinciple'
      acct_principle                                                                   as AccountingPrinciple,

      cast(num_of_pob as farr_cds_num_of_pobs preserving type)                         as NumberOfPerformanceObligations,

      cast(trx_price_curk as waerk preserving type)                                    as SalesDocumentCurrency,

      @ObjectModel.foreignKey.association: '_BusinessPartner'
      partner                                                                          as BusinessPartner,

      @ObjectModel.foreignKey.association: '_Customer'
      customer_id                                                                      as Customer,

      customer_grp                                                                     as CustomerGroup,

      cast(price_adjusted  as farr_cds_has_alloc_effect preserving type)               as RAContractHasAllocationEffect,

      @ObjectModel.foreignKey.association: '_BalanceDerivationRule'
      liab_method                                                                      as RAContrBalanceDerivationRule,

      @ObjectModel.foreignKey.association: '_PostLevel'
      liability_post_mode                                                              as RAPostLevelOfContractBalance,

      @ObjectModel.foreignKey.association: '_RAContractStatus'
      status                                                                           as RevnAcctgContractStatus,

      cast(completion_date as farr_cds_contr_completion_date preserving type)          as RAContractCompletionDate,

      cast(asset_impairment_date as farr_cds_asset_impairment_date preserving type)    as RevnContrAssetsImpairmentDate,

      cast(case asset_impairment_date
             when '00000000' then ' '
             else 'X'
           end as farr_cds_has_impair_of_assets preserving type)                       as RAContractHasAssetsImpairment,

      @Semantics.user.createdBy: true
      // @ObjectModel.foreignKey.association: '_CreatedByUser' //C1 released view cannot use ForeignKey Association of View without Representative key
      cast(created_by as fis_cc_erfnm preserving type)                                 as RevnAcctgContractCreatedByUser,

      @Semantics.systemDate.createdAt: true
      cast(created_on as farr_cds_created_on preserving type)                          as RevnAcctgContractCreationDate,

      @Semantics.user.lastChangedBy: true
      // @ObjectModel.foreignKey.association: '_ChangedByUser'
      cast(last_changed_by as fis_aufaenam preserving type)                            as RAContractLastChangedByUsr,

      soft_deleted                                                                     as RAContractIsSoftDeleted,

      @Semantics.systemDate.lastChangedAt: true
      last_changed_on                                                                  as RAContractLastChangeDate,

      last_saved_on                                                                    as RAContractLastSavedDateTime,

      recei_adj_account                                                                as RAContractReceivableAdjmtAcct,

      asset_account                                                                    as RAContractAssetAccount,

      liability_account                                                                as RAContractLiabilityAccount,

      manual_changed                                                                   as RAContractIsManuallyChanged,

      cast(manual_allocated as farr_cds_manual_price_alloc preserving type)            as RAContractIsManuallyAllocated,

      cast(manual_price_alloc_conflict as farr_cds_has_alloc_conflict preserving type) as RAContrHasMnlPrcAllocConflict,

      cast('RARC' as val_obj_type preserving type)                                     as FinancialValuationObjectType,
      cast(contract_id as val_obj_id)                                                  as FinancialValuationObject,
      cast('                                ' as val_subobj_id preserving type)        as FinancialValuationSubobject,

      @API.element.releaseState: #DEPRECATED
      rar_version_code                                                                 as RAContractIsCreatedByContrMgr,

      is_blocked                                                                       as IsBusinessPurposeCompleted,

      ccm_ocm_recon_key                                                                as RAContractTransformRecnclnKey,

      posting_mode                                                                     as RAContractPostingMode,

      universal_rev_contr                                                              as RAContractIsUniversal,

      /* Association */
      _BusinessPartner,
      _Customer,
      _CustomerGroup,
      _CompanyCode,
      _AccountingPrinciple,
      _RAContractCategory,
      _Currency,
      _SalesOrganization,
      _BalanceDerivationRule,
      _PostLevel,
      _RAContractStatus,
      _CreatedByUser,
      _ChangedByUser,
      _SAPObjectType
}
```
