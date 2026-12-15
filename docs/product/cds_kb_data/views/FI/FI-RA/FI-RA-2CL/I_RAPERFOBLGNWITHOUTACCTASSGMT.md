---
name: I_RAPERFOBLGNWITHOUTACCTASSGMT
description: "Raperfoblgnwithoutacctassgmt"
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
  - component:FI-RA-2CL
  - lob:Finance
---
# I_RAPERFOBLGNWITHOUTACCTASSGMT

**Raperfoblgnwithoutacctassgmt**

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
| `PerformanceObligation` | ✓ | |  | `cast(pob_id as farr_cds_pob_id preserving type)` | `CHAR(16)` | Performance Obligation |
| `PerformanceObligationClass` |  | |  | `cast(pob_name as farr_cds_pob_name preserving type)` | `CHAR(30)` | Performance Obligation Name |
| `RevenueAccountingContract` |  | |  | `cast(contract_id as farr_cds_contract_id preserving type)` | `CHAR(14)` | Revenue Contract |
| `AllocatedPriceInSalesDocCrcy` |  | |  | `alloc_amt` | `CURR(23)` | Allocated Amount |
| `ContractualPrcInSlsDocCrcy` |  | |  | `cast(trx_price as farr_cds_contractual_price preserving type)` | `CURR(25)` | Contractual Price |
| `PerUnitSSPriceInSlsDocCrcy` |  | |  | `cast(unit_ssp as farr_cds_unit_ssp preserving type)` | `CURR(23)` | Standalone Selling Price per Unit |
| `SSPriceInSalesDocCrcy` |  | |  | `cast(ssp as farr_cds_standalone_price preserving type)` | `CURR(23)` | Standalone Selling Price |
| `SSPriceTolerancePercent` |  | |  | `cast(ssp_range_perc as farr_cds_ssp_range_percentage preserving type)` | `DEC(11)` | Standalone Selling Price Tolerance Percentage |
| `SSPriceToleranceAmount` |  | |  | `ssp_range_amount` | `CURR(23)` | Standalone Selling Price Tolerance |
| `SalesDocumentCurrency` |  | |  | `alloc_amt_curk` | `CUKY(5)` | Currency Key |
| `PerfOblgnContractualQuantity` |  | |  | `cast(quantity as farr_cds_contractual_quantity)` | `QUAN(18)` | Quantity |
| `PerfOblgnContractualQtyUnit` |  | |  | `quantity_unit` | `UNIT(3)` | Unit of Measure |
| `PerfOblgnEffectiveQuantity` |  | |  | `cast(effective_qty as farr_cds_effective_quantity)` | `QUAN(18)` | Effective Quantity |
| `PerfOblgnEffectiveQuantityUnit` |  | |  | `effective_qty_unit` | `UNIT(3)` | Unit of Measure |
| `PerfOblgnFulfillmentType` |  | |  | `fulfill_type` | `CHAR(1)` | Fulfillment Type |
| `RAPerfOblgnIsResidual` |  | |  | `cast(residual_pob as farr_cds_residual_pob preserving type)` | `CHAR(1)` | Residual Allocation |
| `PerfOblgnEventType` |  | |  | `event_type` | `CHAR(2)` | Event Type |
| `PerformanceObligationStartDate` |  | |  | `start_date` | `DATS(8)` | Start Date |
| `PerformanceObligationEndDate` |  | |  | `end_date` | `DATS(8)` | End Date |
| `RAPerfOblgnFinalizationDate` |  | |  | `final_date` | `DATS(8)` | Finalization Date |
| `PerfObligationDeferralMethod` |  | |  | `deferral_method` | `CHAR(1)` | Deferral Method |
| `PerfOblgnStartDateType` |  | |  | `start_date_type` | `CHAR(1)` | Start Date Type |
| `PerfOblgnIsFullyFulfilled` |  | |  | `cast(fully_fulfilled as farr_cds_fully_fulfilled preserving type)` | `CHAR(1)` | Is Fully Fulfilled |
| `PerfOblgnIsFinallyInvoiced` |  | |  | `final_invoice` | `CHAR(1)` | Is Final Invoice |
| `BusinessPartner` |  | |  | `partner` | `CHAR(10)` | Business Partner Number |
| `RevnAcctgSalesOrganization` |  | |  | `sales_org` | `CHAR(20)` | Sales Organization for Revenue Accounting |
| `CompanyCode` |  | |  | `company_code` | `CHAR(4)` | Company Code |
| `AccountingPrinciple` |  | |  | `acct_principle` | `CHAR(4)` | Accounting Principle |
| `PerfOblgnCreatedByUser` |  | |  | `cast(created_by as fis_cc_erfnm preserving type)` | `CHAR(12)` | Created By |
| `PerfOblgnCreationDate` |  | |  | `cast(created_on as fis_cc_erfdt preserving type)` | `DATS(8)` | Created On |
| `PerfOblgnLastChangeDate` |  | |  | `last_changed_on` | `DATS(8)` | Last Changed On |
| `PerfOblgnLastChangedByUsr` |  | |  | `cast(last_changed_by as fis_aufaenam preserving type)` | `CHAR(12)` | Last Changed By |
| `PerfOblgnIsExclFromPriceAlloc` |  | |  | `cast(prevent_alloc as farr_cds_exclude_allocation preserving type)` | `CHAR(1)` | Excluded from Allocation |
| `PerfOblgnPostingIsSusp` |  | |  | `rev_rec_block` | `CHAR(1)` | Suspend Posting |
| `OplContractualPrcInSlsDocCrcy` |  | |  | `distributed_org_price` | `CURR(25)` | Distributed Original Price |
| `PerfOblgnHasContrModification` |  | |  | `cast(has_pro_change as farr_cds_has_pro_change preserving type)` | `CHAR(1)` | Has Contract Modification |
| `RAHigherLevelPerfOblgn` |  | |  | `hi_level_pob_id` | `CHAR(16)` | Higher-Level Performance Obligation ID |
| `PerfOblgnIsSoftDeleted` |  | |  | `soft_deleted` | `CHAR(1)` | Soft Deleted |
| `RAPerfOblgnInvoiceEffectType` |  | |  | `invoice_effect_type` | `CHAR(1)` | Defines How Invoices Affect POB Price and Quantity |
| `RAFulfillmentIsValueBased` |  | |  | `cast(value_based_fulfillments as farr_cds_ful_based_on_value preserving type)` | `CHAR(1)` | Fulfillments Based on Values |
| `RevnAcctgPerfOblgnStatus` |  | |  | `cast(status as farr_cds_pob_status preserving type)` | `CHAR(1)` | Performance Obligation Status |
| `RAPerfOblgnCompletionDate` |  | |  | `cast(completion_date as farr_cds_pob_completion_date preserving type)` | `DATS(8)` | Performance Obligation Completion Date |
| `Customer` |  | |  | `customer_id` | `CHAR(10)` | Customer Number |
| `RAPerformanceObligationType` |  | |  | `cast(pob_type as farr_cds_pob_type preserving type)` | `CHAR(10)` | Revenue Accounting Performance Obligation Type |
| `RAPerfOblgnCategory` |  | |  | `cast(pob_category as farr_cds_pob_category preserving type)` | `CHAR(1)` | POB Category (Standard POB/Contract Acquisition Cost POB) |
| `RAPerfOblgnAccruedCostAccount` |  | |  | `accrued_cost_account` | `CHAR(10)` | Accrued Cost Account |
| `RAPerfOblgnDeferredCostAccount` |  | |  | `deferred_cost_account` | `CHAR(10)` | Deferred Cost Account |
| `RAContractAssetAccount` |  | |  | `asset_account` | `CHAR(10)` | Contract Asset Account |
| `RAContractLiabilityAccount` |  | |  | `liability_account` | `CHAR(10)` | Contract Liability Account |
| `RAPerfOblgnIsManuallyChanged` |  | |  | `manual_changed` | `CHAR(1)` | Manually Changed |
| `RAPerfOblgnIsManuallyCreated` |  | |  | `manual_created` | `CHAR(1)` | Manually Created |
| `RAPerfOblgnIsManuallyDeleted` |  | |  | `manual_deleted` | `CHAR(1)` | Manually Deleted |
| `RAPerfOblgnCostAmtInSlsDocCrcy` |  | |  | `cost` | `CURR(23)` | Cost |
| `CostCurrency` |  | |  | `cost_curk` | `CUKY(5)` | Cost Currency |
| `RAPerfOblgnDistinctType` |  | |  | `distinct_type` | `CHAR(1)` | Performance Obligation Composition |
| `RAPerfOblgnIsCostRecognizable` |  | |  | `cost_recognition` | `CHAR(1)` | Cost Recognition |
| `RAInitialEffectiveDate` |  | |  | `initial_effective_date` | `DATS(8)` | Initial effect. date when POB is created & becomes effective |
| `RootPerformanceObligationInBOM` |  | |  | `bom_pob_id` | `CHAR(16)` | POB ID of the Root POB in the BOM Structure |
| `_RevenueAccountingContract` | | ✓ | | | | |
| `_Mapping` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_AccountingPrinciple` | | ✓ | | | | |
| `_BusinessPartner` | | ✓ | | | | |
| `_Currency` | | ✓ | | | | |
| `_CostCurrency` | | ✓ | | | | |
| `_PerfOblgnEffectiveQtyUnit` | | ✓ | | | | |
| `_PerfOblgnContractualQtyUnit` | | ✓ | | | | |
| `_FulfillmentType` | | ✓ | | | | |
| `_PerfObligationEventType` | | ✓ | | | | |
| `_PerfOblgnStartDateType` | | ✓ | | | | |
| `_RAPerfOblgnStatus` | | ✓ | | | | |
| `_CreatedByUser` | | ✓ | | | | |
| `_ChangedByUser` | | ✓ | | | | |
| `_Customer` | | ✓ | | | | |
| `_IndicatorManuallyChgd` | | ✓ | | | | |
| `_PerfOblgnDistinctType` | | ✓ | | | | |
| `_RAPerfOblgnCategory` | | ✓ | | | | |
| `_SalesOrganization` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_RevenueAccountingContract` | `I_RevenueAccountingContract` | [1..1] |
| `_Mapping` | `I_RevenueAccountingMapping` | [1..*] |
| `_CompanyCode` | `I_CompanyCode` | [1..1] |
| `_AccountingPrinciple` | `I_AccountingPrinciple` | [1..1] |
| `_BusinessPartner` | `I_BusinessPartner` | [0..1] |
| `_Currency` | `I_Currency` | [0..1] |
| `_CostCurrency` | `I_Currency` | [0..1] |
| `_PerfOblgnEffectiveQtyUnit` | `I_UnitOfMeasure` | [0..1] |
| `_PerfOblgnContractualQtyUnit` | `I_UnitOfMeasure` | [0..1] |
| `_FulfillmentType` | `I_RAPerfOblgnFlfmtType` | [1..1] |
| `_PerfObligationEventType` | `I_RAPerfObligationEventType` | [0..1] |
| `_PerfOblgnStartDateType` | `I_RAPerfOblgnStartDateType` | [0..1] |
| `_RAPerfOblgnStatus` | `I_RAPerfOblgnStatus` | [1..1] |
| `_CreatedByUser` | `I_User` | [1..1] |
| `_ChangedByUser` | `I_User` | [1..1] |
| `_Customer` | `I_Customer` | [0..1] |
| `_IndicatorManuallyChgd` | `I_Indicator` | [1..1] |
| `_PerfOblgnDistinctType` | `I_RAPerfOblgnDistinctType` | [1..1] |
| `_RAPerfOblgnCategory` | `I_RAPerfOblgnCategory` | [1..1] |
| `_SalesOrganization` | `I_SalesOrganization` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #CHECK
@AccessControl.personalData.blocking: #('TRANSACTIONAL_DATA')
@AccessControl.privilegedAssociations: [ '_CreatedByUser', '_ChangedByUser' ]

@Analytics.technicalName: 'IRAPOBWHOACTASG'

@EndUserText.label: 'RA Perf Oblgn Without Acct Assgmt'

@Metadata.allowExtensions: true
@Metadata.ignorePropagatedAnnotations: true

@ObjectModel.representativeKey: 'PerformanceObligation'
@ObjectModel.semanticKey: [ 'PerformanceObligation' ]
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
@ObjectModel.usageType: { serviceQuality: #A, sizeCategory: #XXL, dataClass: #TRANSACTIONAL }

@VDM.viewType: #BASIC

define view entity I_RAPerfOblgnWithoutAcctAssgmt
  as select from farr_d_pob

  association [1..1] to I_RevenueAccountingContract as _RevenueAccountingContract   on $projection.RevenueAccountingContract = _RevenueAccountingContract.RevenueAccountingContract
  association [1..*] to I_RevenueAccountingMapping  as _Mapping                     on $projection.PerformanceObligation = _Mapping.PerformanceObligation
  association [1..1] to I_CompanyCode               as _CompanyCode                 on $projection.CompanyCode = _CompanyCode.CompanyCode
  association [1..1] to I_AccountingPrinciple       as _AccountingPrinciple         on $projection.AccountingPrinciple = _AccountingPrinciple.AccountingPrinciple
  association [0..1] to I_BusinessPartner           as _BusinessPartner             on $projection.BusinessPartner = _BusinessPartner.BusinessPartner
  association [0..1] to I_Currency                  as _Currency                    on $projection.SalesDocumentCurrency = _Currency.Currency
  association [0..1] to I_Currency                  as _CostCurrency                on $projection.CostCurrency = _CostCurrency.Currency
  association [0..1] to I_UnitOfMeasure             as _PerfOblgnEffectiveQtyUnit   on $projection.PerfOblgnEffectiveQuantityUnit = _PerfOblgnEffectiveQtyUnit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure             as _PerfOblgnContractualQtyUnit on $projection.PerfOblgnContractualQtyUnit = _PerfOblgnContractualQtyUnit.UnitOfMeasure
  association [1..1] to I_RAPerfOblgnFlfmtType      as _FulfillmentType             on $projection.PerfOblgnFulfillmentType = _FulfillmentType.PerfOblgnFulfillmentType
  association [0..1] to I_RAPerfObligationEventType as _PerfObligationEventType     on $projection.PerfOblgnEventType = _PerfObligationEventType.PerfOblgnEventType
  association [0..1] to I_RAPerfOblgnStartDateType  as _PerfOblgnStartDateType      on $projection.PerfOblgnStartDateType = _PerfOblgnStartDateType.PerfOblgnStartDateType
  association [1..1] to I_RAPerfOblgnStatus         as _RAPerfOblgnStatus           on $projection.RevnAcctgPerfOblgnStatus = _RAPerfOblgnStatus.RevnAcctgPerfOblgnStatus
  association [1..1] to I_User                      as _CreatedByUser               on $projection.PerfOblgnCreatedByUser = _CreatedByUser.UserID
  association [1..1] to I_User                      as _ChangedByUser               on $projection.PerfOblgnLastChangedByUsr = _ChangedByUser.UserID
  association [0..1] to I_Customer                  as _Customer                    on $projection.Customer = _Customer.Customer
  association [1..1] to I_Indicator                 as _IndicatorManuallyChgd       on $projection.RAPerfOblgnIsManuallyChanged = _IndicatorManuallyChgd.IndicatorValue
  association [1..1] to I_RAPerfOblgnDistinctType   as _PerfOblgnDistinctType       on $projection.RAPerfOblgnDistinctType = _PerfOblgnDistinctType.RAPerfOblgnDistinctType
  association [1..1] to I_RAPerfOblgnCategory       as _RAPerfOblgnCategory         on $projection.RAPerfOblgnCategory = _RAPerfOblgnCategory.RAPerfOblgnCategory
  association [0..1] to I_SalesOrganization         as _SalesOrganization           on $projection.RevnAcctgSalesOrganization = _SalesOrganization.SalesOrganization

{
      @ObjectModel.text.element: [ 'PerformanceObligationClass' ]
  key cast(pob_id as farr_cds_pob_id preserving type)                               as PerformanceObligation,

      @Semantics.text: true
      cast(pob_name as farr_cds_pob_name preserving type)                           as PerformanceObligationClass,

      @ObjectModel.foreignKey.association: '_RevenueAccountingContract'
      cast(contract_id as farr_cds_contract_id preserving type)                     as RevenueAccountingContract,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      alloc_amt                                                                     as AllocatedPriceInSalesDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(trx_price as farr_cds_contractual_price preserving type)                 as ContractualPrcInSlsDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(unit_ssp as farr_cds_unit_ssp preserving type)                           as PerUnitSSPriceInSlsDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(ssp as farr_cds_standalone_price preserving type)                        as SSPriceInSalesDocCrcy,

      cast(ssp_range_perc as farr_cds_ssp_range_percentage preserving type)         as SSPriceTolerancePercent,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      ssp_range_amount                                                              as SSPriceToleranceAmount,

      @ObjectModel.foreignKey.association: '_Currency'
      alloc_amt_curk                                                                as SalesDocumentCurrency,

      @Semantics.quantity.unitOfMeasure: 'PerfOblgnContractualQtyUnit'
      cast(quantity as farr_cds_contractual_quantity)                               as PerfOblgnContractualQuantity,

      @ObjectModel.foreignKey.association: '_PerfOblgnContractualQtyUnit'
      quantity_unit                                                                 as PerfOblgnContractualQtyUnit,

      @Semantics.quantity.unitOfMeasure: 'PerfOblgnEffectiveQuantityUnit'
      // cast(effective_qty as abap.dec(18, 3)) as PerfOblgnEffectiveQuantity,
      cast(effective_qty as farr_cds_effective_quantity)                            as PerfOblgnEffectiveQuantity,

      @ObjectModel.foreignKey.association: '_PerfOblgnEffectiveQtyUnit'
      effective_qty_unit                                                            as PerfOblgnEffectiveQuantityUnit,

      @ObjectModel.foreignKey.association: '_FulfillmentType'
      fulfill_type                                                                  as PerfOblgnFulfillmentType,

      cast(residual_pob as farr_cds_residual_pob preserving type)                   as RAPerfOblgnIsResidual,

      @ObjectModel.foreignKey.association: '_PerfObligationEventType'
      event_type                                                                    as PerfOblgnEventType,

      @Semantics.businessDate.from: true
      start_date                                                                    as PerformanceObligationStartDate,

      @Semantics.businessDate.to: true
      end_date                                                                      as PerformanceObligationEndDate,

      final_date                                                                    as RAPerfOblgnFinalizationDate,

      deferral_method                                                               as PerfObligationDeferralMethod,

      @ObjectModel.foreignKey.association: '_PerfOblgnStartDateType'
      start_date_type                                                               as PerfOblgnStartDateType,

      cast(fully_fulfilled as farr_cds_fully_fulfilled preserving type)             as PerfOblgnIsFullyFulfilled,

      final_invoice                                                                 as PerfOblgnIsFinallyInvoiced,

      @ObjectModel.foreignKey.association: '_BusinessPartner'
      partner                                                                       as BusinessPartner,

      // No dimension view can be used as sales organization of Revenue accounting is compatible for different component
      @ObjectModel.foreignKey.association: '_SalesOrganization'
      sales_org                                                                     as RevnAcctgSalesOrganization,

      @ObjectModel.foreignKey.association: '_CompanyCode'
      company_code                                                                  as CompanyCode,

      @ObjectModel.foreignKey.association: '_AccountingPrinciple'
      acct_principle                                                                as AccountingPrinciple,

      @Semantics.user.createdBy: true
      cast(created_by as fis_cc_erfnm preserving type)                              as PerfOblgnCreatedByUser,

      @Semantics.systemDate.createdAt: true
      cast(created_on as fis_cc_erfdt preserving type)                              as PerfOblgnCreationDate,

      @Semantics.systemDate.lastChangedAt: true
      last_changed_on                                                               as PerfOblgnLastChangeDate,

      @Semantics.user.lastChangedBy: true
      cast(last_changed_by as fis_aufaenam preserving type)                         as PerfOblgnLastChangedByUsr,

      cast(prevent_alloc as farr_cds_exclude_allocation preserving type)            as PerfOblgnIsExclFromPriceAlloc,

      rev_rec_block                                                                 as PerfOblgnPostingIsSusp,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      distributed_org_price                                                         as OplContractualPrcInSlsDocCrcy,

      cast(has_pro_change as farr_cds_has_pro_change preserving type)               as PerfOblgnHasContrModification,

      hi_level_pob_id                                                               as RAHigherLevelPerfOblgn,

      soft_deleted                                                                  as PerfOblgnIsSoftDeleted,

      invoice_effect_type                                                           as RAPerfOblgnInvoiceEffectType,

      cast(value_based_fulfillments as farr_cds_ful_based_on_value preserving type) as RAFulfillmentIsValueBased,

      @ObjectModel.foreignKey.association: '_RAPerfOblgnStatus'
      cast(status as farr_cds_pob_status preserving type)                           as RevnAcctgPerfOblgnStatus,

      cast(completion_date as farr_cds_pob_completion_date preserving type)         as RAPerfOblgnCompletionDate,

      @ObjectModel.foreignKey.association: '_Customer'
      customer_id                                                                   as Customer,

      cast(pob_type as farr_cds_pob_type preserving type)                           as RAPerformanceObligationType,

      @ObjectModel.foreignKey.association: '_RAPerfOblgnCategory'
      cast(pob_category as farr_cds_pob_category preserving type)                   as RAPerfOblgnCategory,

      accrued_cost_account                                                          as RAPerfOblgnAccruedCostAccount,

      deferred_cost_account                                                         as RAPerfOblgnDeferredCostAccount,

      asset_account                                                                 as RAContractAssetAccount,

      liability_account                                                             as RAContractLiabilityAccount,

      manual_changed                                                                as RAPerfOblgnIsManuallyChanged,

      manual_created                                                                as RAPerfOblgnIsManuallyCreated,

      manual_deleted                                                                as RAPerfOblgnIsManuallyDeleted,

      @Semantics.amount.currencyCode: 'CostCurrency'
      cost                                                                          as RAPerfOblgnCostAmtInSlsDocCrcy,

      @ObjectModel.foreignKey.association: '_CostCurrency'
      cost_curk                                                                     as CostCurrency,

      @ObjectModel.foreignKey.association: '_PerfOblgnDistinctType'
      distinct_type                                                                 as RAPerfOblgnDistinctType,

      @Semantics.booleanIndicator: true
      cost_recognition                                                              as RAPerfOblgnIsCostRecognizable,

      initial_effective_date                                                        as RAInitialEffectiveDate,

      bom_pob_id                                                                    as RootPerformanceObligationInBOM,

      /* association */
      _RevenueAccountingContract,
      _Mapping,
      _CompanyCode,
      _AccountingPrinciple,
      _BusinessPartner,
      _Currency,
      _CostCurrency,
      _PerfOblgnContractualQtyUnit,
      _PerfOblgnEffectiveQtyUnit,
      _FulfillmentType,
      _PerfObligationEventType,
      _PerfOblgnStartDateType,
      _RAPerfOblgnStatus,
      _CreatedByUser,
      _ChangedByUser,
      _Customer,
      _IndicatorManuallyChgd,
      _PerfOblgnDistinctType,
      _RAPerfOblgnCategory,
      _SalesOrganization

}
```
