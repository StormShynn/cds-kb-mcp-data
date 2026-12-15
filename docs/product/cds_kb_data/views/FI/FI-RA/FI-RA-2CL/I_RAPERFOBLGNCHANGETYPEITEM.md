---
name: I_RAPERFOBLGNCHANGETYPEITEM
description: "Raperfoblgnchangetypeitem"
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
  - item-level
  - component:FI-RA-2CL
  - lob:Finance
---
# I_RAPERFOBLGNCHANGETYPEITEM

**Raperfoblgnchangetypeitem**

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
| `RevenueAccountingContract` | ✓ | |  | `cast(contract_id as farr_cds_contract_id preserving type)` | `CHAR(14)` | Revenue Contract |
| `RevnAcctgContrChangeEffctvDate` | ✓ | |  | `effective_date` | `DATS(8)` | When the Contract Change became Effective |
| `PerformanceObligationClass` |  | |  | `cast(pob_name as farr_cds_pob_name preserving type)` | `CHAR(30)` | Performance Obligation Name |
| `RAPerfOblgnChangeType` |  | |  | `change_type` | `CHAR(1)` | Change Type |
| `RevnAcctgReconciliationKey` |  | |  | `recon_key` | `CHAR(14)` | Reconciliation Key for a Contract in a Revenue Acctg. Period |
| `FiscalYear` |  | |  | `cast(fiscal_year as fis_gjahr preserving type)` | `NUMC(4)` | Fiscal Year |
| `FiscalPeriod` |  | |  | `cast(period as fins_fiscalperiod preserving type)` | `NUMC(3)` | Fiscal Period |
| `FiscalYearPeriod` |  | |  | `cast(concat(fiscal_year, period) as fis_jahrper_conv)` | `NUMC(7)` | Fiscal Year Period |
| `RAPerformanceObligationType` |  | |  | `cast(pob_type as farr_cds_pob_type preserving type)` | `CHAR(10)` | Revenue Accounting Performance Obligation Type |
| `SSPriceInSalesDocCrcy` |  | |  | `cast(ssp as farr_cds_standalone_price preserving type)` | `CURR(23)` | Standalone Selling Price |
| `AllocatedPriceInSalesDocCrcy` |  | |  | `alloc_amt` | `CURR(23)` | Allocated Amount |
| `ContractualPrcInSlsDocCrcy` |  | |  | `cast(trx_price as farr_cds_contractual_price preserving type)` | `CURR(25)` | Contractual Price |
| `OplContractualPrcInSlsDocCrcy` |  | |  | `cast(trx_price_org as farr_cds_transaction_price_org preserving type)` | `CURR(25)` | Contractual Price from operational document |
| `RATotalInterestAmtInSlsDocCrcy` |  | |  | `cast(total_interest_amount as farr_cds_total_interest_amount preserving type)` | `CURR(25)` | Total Interest Amount |
| `PerfOblgnFaceAmtInSlsDocCrcy` |  | |  | `face_value` | `CURR(23)` | Face Value |
| `SalesDocumentCurrency` |  | |  | `cast(trx_price_curk as waerk preserving type)` | `CUKY(5)` | SD Document Currency |
| `PerformanceObligationStartDate` |  | |  | `start_date` | `DATS(8)` | Start Date |
| `PerformanceObligationEndDate` |  | |  | `end_date` | `DATS(8)` | End Date |
| `PerfOblgnFulfillmentType` |  | |  | `fulfill_type` | `CHAR(1)` | Fulfillment Type |
| `PerfObligationDeferralMethod` |  | |  | `deferral_method` | `CHAR(1)` | Deferral Method |
| `RAPerfOblgnIsResidual` |  | |  | `cast(residual_pob as farr_cds_residual_pob preserving type)` | `CHAR(1)` | Residual Allocation |
| `PerfOblgnIsExclFromPriceAlloc` |  | |  | `cast(prevent_alloc as farr_cds_exclude_allocation preserving type)` | `CHAR(1)` | Excluded from Allocation |
| `SSPriceTolerancePercent` |  | |  | `cast(ssp_range_perc as farr_cds_ssp_range_percentage preserving type)` | `DEC(11)` | Standalone Selling Price Tolerance Percentage |
| `SSPriceToleranceAmount` |  | |  | `ssp_range_amount` | `CURR(23)` | Standalone Selling Price Tolerance |
| `PerfOblgnContractualQuantity` |  | |  | `cast(quantity as farr_cds_contractual_quantity)` | `QUAN(18)` | Quantity |
| `PerfOblgnContractualQtyUnit` |  | |  | `quantity_unit` | `UNIT(3)` | Unit of Measure |
| `PerfOblgnEffectiveQuantity` |  | |  | `cast(effective_qty as farr_cds_effective_quantity)` | `QUAN(18)` | Effective Quantity |
| `PerfOblgnEffectiveQuantityUnit` |  | |  | `effective_qty_unit` | `UNIT(3)` | Unit of Measure |
| `RAPerfOblgnDistinctType` |  | |  | `distinct_type` | `CHAR(1)` | Performance Obligation Composition |
| `RAHigherLevelPerfOblgn` |  | |  | `hi_level_pob_id` | `CHAR(16)` | Higher-Level Performance Obligation ID |
| `PerfOblgnIsFinallyInvoiced` |  | |  | `final_invoice` | `CHAR(1)` | Is Final Invoice |
| `PerfOblgnIsSoftDeleted` |  | |  | `soft_deleted` | `CHAR(1)` | Soft Deleted |
| `RAPerfOblgnFinalizationDate` |  | |  | `final_date` | `DATS(8)` | Finalization Date |
| `RAContractIsManuallyAllocated` |  | |  | `cast(manual_allocated as farr_cds_manual_price_alloc preserving type)` | `CHAR(1)` | Price was allocated manually on the Contract |
| `RABusinessChangeReason` |  | |  | `cast(business_change_reason as farr_cds_business_chg_reason preserving type)` | `CHAR(2)` | Business Change Reason |
| `RAChangeTypeCreationDateTime` |  | |  | `cast(created_on as creation_date_time preserving type)` | `DEC(21)` | Date and Time of Creation |
| `RAChangeTypeChangeDateTime` |  | |  | `cast(changed_on as last_changed_date_time preserving type)` | `DEC(21)` | Date and Time of Last Change |
| `_PerfOblgn` | | ✓ | | | | |
| `_RevenueAccountingContract` | | ✓ | | | | |
| `_RevnAcctgChangeType` | | ✓ | | | | |
| `_PerfOblgnDistinctType` | | ✓ | | | | |
| `_Currency` | | ✓ | | | | |
| `_PerfOblgnEffectiveQtyUnit` | | ✓ | | | | |
| `_PerfOblgnContractualQtyUnit` | | ✓ | | | | |
| `_FulfillmentType` | | ✓ | | | | |
| `_PerfOblgnDeferralMethod` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_PerfOblgn` | `I_RAPerfOblgnWithoutAcctAssgmt` | [1..1] |
| `_RevenueAccountingContract` | `I_RevenueAccountingContract` | [1..1] |
| `_RevnAcctgChangeType` | `I_RevnAcctgChangeType` | [1..1] |
| `_PerfOblgnDistinctType` | `I_RAPerfOblgnDistinctType` | [1..1] |
| `_Currency` | `I_Currency` | [0..1] |
| `_PerfOblgnEffectiveQtyUnit` | `I_UnitOfMeasure` | [0..1] |
| `_PerfOblgnContractualQtyUnit` | `I_UnitOfMeasure` | [0..1] |
| `_FulfillmentType` | `I_RAPerfOblgnFlfmtType` | [1..1] |
| `_PerfOblgnDeferralMethod` | `I_RAPerfOblgnDeferralMethod` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #MANDATORY

@EndUserText.label: 'Performance Obligation Change Type Item'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel.usageType: {serviceQuality: #C, sizeCategory: #XXL, dataClass: #TRANSACTIONAL}
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]

@VDM.viewType: #BASIC

define view entity I_RAPerfOblgnChangeTypeItem
  as select from farr_d_pob_ctype
  association [1..1] to I_RAPerfOblgnWithoutAcctAssgmt as _PerfOblgn                   on $projection.PerformanceObligation = _PerfOblgn.PerformanceObligation
  association [1..1] to I_RevenueAccountingContract    as _RevenueAccountingContract   on $projection.RevenueAccountingContract = _RevenueAccountingContract.RevenueAccountingContract
  association [1..1] to I_RevnAcctgChangeType          as _RevnAcctgChangeType         on $projection.RAPerfOblgnChangeType = _RevnAcctgChangeType.RAPerfOblgnChangeType
  association [1..1] to I_RAPerfOblgnDistinctType      as _PerfOblgnDistinctType       on $projection.RAPerfOblgnDistinctType = _PerfOblgnDistinctType.RAPerfOblgnDistinctType
  association [0..1] to I_Currency                     as _Currency                    on $projection.SalesDocumentCurrency = _Currency.Currency
  association [0..1] to I_UnitOfMeasure                as _PerfOblgnEffectiveQtyUnit   on $projection.PerfOblgnEffectiveQuantityUnit = _PerfOblgnEffectiveQtyUnit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure                as _PerfOblgnContractualQtyUnit on $projection.PerfOblgnContractualQtyUnit = _PerfOblgnContractualQtyUnit.UnitOfMeasure
  association [1..1] to I_RAPerfOblgnFlfmtType         as _FulfillmentType             on $projection.PerfOblgnFulfillmentType = _FulfillmentType.PerfOblgnFulfillmentType
  association [0..1] to I_RAPerfOblgnDeferralMethod    as _PerfOblgnDeferralMethod     on $projection.PerfObligationDeferralMethod = _PerfOblgnDeferralMethod.PerfObligationDeferralMethod
{
      @ObjectModel.text.element: ['PerformanceObligationClass']
  key cast(pob_id as farr_cds_pob_id preserving type)                               as PerformanceObligation,

      @ObjectModel.foreignKey.association: '_RevenueAccountingContract'
  key cast(contract_id as farr_cds_contract_id preserving type)                     as RevenueAccountingContract,

  key effective_date                                                                as RevnAcctgContrChangeEffctvDate,

      @Semantics.text: true
      cast(pob_name as farr_cds_pob_name preserving type)                           as PerformanceObligationClass,

      @ObjectModel.foreignKey.association: '_RevnAcctgChangeType'
      change_type                                                                   as RAPerfOblgnChangeType,

      recon_key                                                                     as RevnAcctgReconciliationKey,

      cast(fiscal_year as fis_gjahr preserving type)                                as FiscalYear,

      cast(period as fins_fiscalperiod preserving type)                             as FiscalPeriod,

      cast(concat(fiscal_year, period) as fis_jahrper_conv)                         as FiscalYearPeriod,

      cast(pob_type as farr_cds_pob_type preserving type)                           as RAPerformanceObligationType,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(ssp as farr_cds_standalone_price preserving type)                        as SSPriceInSalesDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      alloc_amt                                                                     as AllocatedPriceInSalesDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(trx_price as farr_cds_contractual_price preserving type)                 as ContractualPrcInSlsDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(trx_price_org as farr_cds_transaction_price_org preserving type)         as OplContractualPrcInSlsDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      cast(total_interest_amount as farr_cds_total_interest_amount preserving type) as RATotalInterestAmtInSlsDocCrcy,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      face_value                                                                    as PerfOblgnFaceAmtInSlsDocCrcy,

      @ObjectModel.foreignKey.association: '_Currency'
      cast(trx_price_curk as waerk preserving type)                                 as SalesDocumentCurrency,

      start_date                                                                    as PerformanceObligationStartDate,

      end_date                                                                      as PerformanceObligationEndDate,

      @ObjectModel.foreignKey.association: '_FulfillmentType'
      fulfill_type                                                                  as PerfOblgnFulfillmentType,

      @ObjectModel.foreignKey.association: '_PerfOblgnDeferralMethod'
      deferral_method                                                               as PerfObligationDeferralMethod,

      cast(residual_pob as farr_cds_residual_pob preserving type)                   as RAPerfOblgnIsResidual,

      cast(prevent_alloc as farr_cds_exclude_allocation preserving type)            as PerfOblgnIsExclFromPriceAlloc,

      cast(ssp_range_perc as farr_cds_ssp_range_percentage preserving type)         as SSPriceTolerancePercent,

      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      ssp_range_amount                                                              as SSPriceToleranceAmount,

      @Semantics.quantity.unitOfMeasure: 'PerfOblgnContractualQtyUnit'
      cast(quantity as farr_cds_contractual_quantity)                               as PerfOblgnContractualQuantity,

      @ObjectModel.foreignKey.association: '_PerfOblgnContractualQtyUnit'
      quantity_unit                                                                 as PerfOblgnContractualQtyUnit,

      @Semantics.quantity.unitOfMeasure: 'PerfOblgnEffectiveQuantityUnit'
      cast(effective_qty as farr_cds_effective_quantity)                            as PerfOblgnEffectiveQuantity,

      @ObjectModel.foreignKey.association: '_PerfOblgnEffectiveQtyUnit'
      effective_qty_unit                                                            as PerfOblgnEffectiveQuantityUnit,

      @ObjectModel.foreignKey.association: '_PerfOblgnDistinctType'
      distinct_type                                                                 as RAPerfOblgnDistinctType,

      hi_level_pob_id                                                               as RAHigherLevelPerfOblgn,

      final_invoice                                                                 as PerfOblgnIsFinallyInvoiced,

      soft_deleted                                                                  as PerfOblgnIsSoftDeleted,

      final_date                                                                    as RAPerfOblgnFinalizationDate,

      cast(manual_allocated as farr_cds_manual_price_alloc preserving type)         as RAContractIsManuallyAllocated,

      cast(business_change_reason as farr_cds_business_chg_reason preserving type)  as RABusinessChangeReason,

      cast(created_on as creation_date_time preserving type)                        as RAChangeTypeCreationDateTime,

      cast(changed_on as last_changed_date_time preserving type)                    as RAChangeTypeChangeDateTime,

      /* association */
      _Currency,

      _PerfOblgn,

      _RevenueAccountingContract,

      _RevnAcctgChangeType,

      _PerfOblgnDistinctType,

      _FulfillmentType,

      _PerfOblgnDeferralMethod,

      _PerfOblgnEffectiveQtyUnit,

      _PerfOblgnContractualQtyUnit
}
```
