---
name: I_CABILLGDOCITEMTP
description: "Cabillgdocitemtp"
semantic_vi: "Chi tiết cấp mặt hàng của tài liệu lập hoá đơn khách hàng trong FI‑CA, bao gồm hợp đồng, giao dịch, tính liên quan đến ghi sổ và in ấn, dùng cho xử lý hoá đơn và báo cáo."
keywords:
  - "fi-ca"
  - "billing document"
  - "invoice item"
  - "contract"
  - "company code"
  - "posting relevance"
  - "printing relevance"
  - "transaction"
  - "đơn hoá đơn"
  - "hợp đồng"
  - "công ty"
semantic_en: "Item-level details of customer billing documents for FI‑CA invoicing, including contract, transaction, posting and printing relevance, used for invoice processing and reporting."
app_component: FI-CA-INV-2CL
software_component: SAPSCORE
release_state: released
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-CA
  - FI-CA-INV
  - interface-view
  - transactional-processing
  - item-level
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGDOCITEMTP

**Cabillgdocitemtp**

| Property | Value |
|---|---|
| App Component | `FI-CA-INV-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `CABillgDocument` | ✓ | |  |  |  |  |
| `CABillgDocItem` | ✓ | |  |  |  |  |
| `CAIsDocItemSimulated` |  | |  |  |  |  |
| `CABillgDocumentItemType` |  | |  |  |  |  |
| `CAContract` |  | |  |  |  |  |
| `CompanyCode` |  | |  |  |  |  |
| `CAMainTransaction` |  | |  |  |  |  |
| `CASubTransaction` |  | |  |  |  |  |
| `CAInvcgIsItemPostingRelevant` |  | |  |  |  |  |
| `CAInvcgIsItemPrintingRelevant` |  | |  |  |  |  |
| `CABillgDocItemAmount` |  | |  |  |  |  |
| `CABillgCurrency` |  | |  |  |  |  |
| `CATaxIsIncluded` |  | |  |  |  |  |
| `TaxCode` |  | |  |  |  |  |
| `UnitOfMeasure` |  | |  |  |  |  |
| `CABillgDocItemExternalNumber` |  | |  |  |  |  |
| `CABillgDocItemIsReversal` |  | |  |  |  |  |
| `CAInvcgCorrectionCategory` |  | |  |  |  |  |
| `CAInvcgIsNotBPRelevant` |  | |  |  |  |  |
| `CAInvcgSubstituteGroupPrinting` |  | |  |  |  |  |
| `CAItemPeriodStartDate` |  | |  |  |  |  |
| `CAItemPeriodEndDate` |  | |  |  |  |  |
| `CANetDueDate` |  | |  |  |  |  |
| `Division` |  | |  |  |  |  |
| `BusinessArea` |  | |  |  |  |  |
| `BusinessPlace` |  | |  |  |  |  |
| `Segment` |  | |  |  |  |  |
| `ProfitCenter` |  | |  |  |  |  |
| `CAAccountDeterminationCode` |  | |  |  |  |  |
| `CATaxDetnType` |  | |  |  |  |  |
| `CATaxCountry` |  | |  |  |  |  |
| `CATaxDateType` |  | |  |  |  |  |
| `CABillgTaxGroup` |  | |  |  |  |  |
| `CAExternalTaxDate` |  | |  |  |  |  |
| `CATaxDeterminationCode` |  | |  |  |  |  |
| `CAAltvTaxDeterminationCode` |  | |  |  |  |  |
| `CAAltvTaxCode` |  | |  |  |  |  |
| `CAOtherTaxCode` |  | |  |  |  |  |
| `TaxJurisdiction` |  | |  |  |  |  |
| `WithholdingTaxCode` |  | |  |  |  |  |
| `CAIsDownPaymentRequest` |  | |  |  |  |  |
| `CAStatisticalItemCode` |  | |  |  |  |  |
| `CABillgDeferredRevenueCategory` |  | |  |  |  |  |
| `CABillgDeferredRevenueDate` |  | |  |  |  |  |
| `CAInvcgDfrrdRevenueStatus` |  | |  |  |  |  |
| `CAIsRevenueAccountingRelevant` |  | |  |  |  |  |
| `CARevenueAccountingServiceType` |  | |  |  |  |  |
| `CAInvcgAccrualPostingType` |  | |  |  |  |  |
| `CABillgDocItemIsBIRelevant` |  | |  |  |  |  |
| `CABillgDocItemIsFICORelevant` |  | |  |  |  |  |
| `CAProviderContractItemNumber` |  | |  |  |  |  |
| `CASubApplication` |  | |  |  |  |  |
| `CAIsPrepaid` |  | |  |  |  |  |
| `CABillgIsPrepaidBalanceChg` |  | |  |  |  |  |
| `CABillgPartnerSettlementCat` |  | |  |  |  |  |
| `CABillgDocItemCrtnMethod` |  | |  |  |  |  |
| `CABillgFunction` |  | |  |  |  |  |
| `CABillgGrpgOfAdditionalItems` |  | |  |  |  |  |
| `CABillgGrpgOfPaymentData` |  | |  |  |  |  |
| `CABillgGroupingSourceItems` |  | |  |  |  |  |
| `CABllbleItmNumber` |  | |  |  |  |  |
| `CADiscBaseItmGroup` |  | |  |  |  |  |
| `CAReasonSecurityDeposit` |  | |  |  |  |  |
| `CABillgReqReason` |  | |  |  |  |  |
| `CABllbleItmDiscountKey` |  | |  |  |  |  |
| `CABllbleItmDiscountVersion` |  | |  |  |  |  |
| `CABillingQuantity` |  | |  |  |  |  |
| `CADependentItemType` |  | |  |  |  |  |
| `ConditionType` |  | |  |  |  |  |
| `CAAltvMDOriginalIsEnbld` |  | |  |  |  |  |
| `CAInvcgOffsettingReferenceKey` |  | |  |  |  |  |
| `CAInvcgOffsettingCategory` |  | |  |  |  |  |
| `CAInvcgOffsettingProcedure` |  | |  |  |  |  |
| `CAInvcgOffsettingAction` |  | |  |  |  |  |
| `CAInvcgOffsettingGroup` |  | |  |  |  |  |
| `CAInvcgOffsettingRefKeyLong` |  | |  |  |  |  |
| `RAOriginalDocItemType` |  | |  |  |  |  |
| `RAOriginalDocItemID` |  | |  |  |  |  |
| `CAAmountPerUnitAmount` |  | |  |  |  |  |
| `CAAmountPerUnitCurrency` |  | |  |  |  |  |
| `CAAmountPerUnitQuantityUnit` |  | |  |  |  |  |
| `CAAmountPerUnitQuantity` |  | |  |  |  |  |
| `CAIntcoCompanyCodeRequesting` |  | |  |  |  |  |
| `CAIntcoCompanyCodeSupplying` |  | |  |  |  |  |
| `CAIntcoType` |  | |  |  |  |  |
| `CAIntcoProcedure` |  | |  |  |  |  |
| `CABillToParty` |  | |  |  |  |  |
| `CABillToRegion` |  | |  |  |  |  |
| `CABillFromRegion` |  | |  |  |  |  |
| `CAControlCode` |  | |  |  |  |  |
| `CASupplyRegion` |  | |  |  |  |  |
| `CABillToCountry` |  | |  |  |  |  |
| `_CABillgDocument` | | ✓ | | | | |

## Source Code

```abap
@AbapCatalog.extensibility: {
  extensible: true,
  elementSuffix: 'BLI',
  dataSources: [ '_CABillgDocItemTP' ],
  quota: {
    maximumFields: 340,
    maximumBytes: 6800
  }
}
@AccessControl.authorizationCheck: #MANDATORY
@AccessControl.personalData.blocking: #REQUIRED
@EndUserText.label: 'Billing Document Item - TP'
@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: {
  modelingPattern: #TRANSACTIONAL_INTERFACE,
  representativeKey: 'CABillgDocItem',
  sapObjectNodeType.name: 'ContrAcctgBillingDocumentItem',
  supportedCapabilities:  [ #TRANSACTIONAL_PROVIDER ],
  usageType: {
    dataClass: #TRANSACTIONAL,
    sizeCategory: #XL,
    serviceQuality: #C
  }
}

@VDM: {
  lifecycle.contract.type: #PUBLIC_LOCAL_API,
  usage.type: [ #TRANSACTIONAL_PROCESSING_SERVICE ],
  viewType: #TRANSACTIONAL
}

define view entity I_CABillgDocItemTP
  as projection on R_CABillgDocItemTP as _CABillgDocItemTP
{
      @ObjectModel.foreignKey.association: '_CABillgDocument'
  key CABillgDocument,
  key CABillgDocItem,
      CAIsDocItemSimulated,
      CABillgDocumentItemType,
      CAContract,
      CompanyCode,
      CAMainTransaction,
      CASubTransaction,
      CAInvcgIsItemPostingRelevant,
      CAInvcgIsItemPrintingRelevant,
      @Semantics.amount.currencyCode: 'CABillgCurrency'
      CABillgDocItemAmount,
      CABillgCurrency,
      CATaxIsIncluded,
      TaxCode,
      UnitOfMeasure,
      CABillgDocItemExternalNumber,
      CABillgDocItemIsReversal,
      CAInvcgCorrectionCategory,
      CAInvcgIsNotBPRelevant,
      CAInvcgSubstituteGroupPrinting,
      CAItemPeriodStartDate,
      CAItemPeriodEndDate,
      CANetDueDate,
      Division,
      BusinessArea,
      BusinessPlace,
      Segment,
      ProfitCenter,
      CAAccountDeterminationCode,
      CATaxDetnType,
      CATaxCountry,
      CATaxDateType,
      CABillgTaxGroup,
      CAExternalTaxDate,
      CATaxDeterminationCode,
      CAAltvTaxDeterminationCode,
      CAAltvTaxCode,
      CAOtherTaxCode,
      TaxJurisdiction,
      WithholdingTaxCode,
      CAIsDownPaymentRequest,
      CAStatisticalItemCode,
      CABillgDeferredRevenueCategory,
      CABillgDeferredRevenueDate,
      CAInvcgDfrrdRevenueStatus,
      CAIsRevenueAccountingRelevant,
      CARevenueAccountingServiceType,
      CAInvcgAccrualPostingType,
      CABillgDocItemIsBIRelevant,
      CABillgDocItemIsFICORelevant,
      CAProviderContractItemNumber,
      CASubApplication,
      CAIsPrepaid,
      CABillgIsPrepaidBalanceChg,
      CABillgPartnerSettlementCat,
      CABillgDocItemCrtnMethod,
      CABillgFunction,
      CABillgGrpgOfAdditionalItems,
      CABillgGrpgOfPaymentData,
      CABillgGroupingSourceItems,
      CABllbleItmNumber,
      CADiscBaseItmGroup,
      CAReasonSecurityDeposit,
      CABillgReqReason,
      CABllbleItmDiscountKey,
      CABllbleItmDiscountVersion,
      @Semantics.quantity.unitOfMeasure: 'UnitOfMeasure'
      CABillingQuantity,
      CADependentItemType,
      ConditionType,
      CAAltvMDOriginalIsEnbld,

      /* Associations */
      _CABillgDocument : redirected to parent I_CABillgDocumentTP,


      // prepared enhancements
      CAInvcgOffsettingReferenceKey,
      CAInvcgOffsettingCategory,
      CAInvcgOffsettingProcedure,
      CAInvcgOffsettingAction,
      CAInvcgOffsettingGroup,
      CAInvcgOffsettingRefKeyLong,
      RAOriginalDocItemType,
      RAOriginalDocItemID,
      @Semantics.amount.currencyCode: 'CAAmountPerUnitCurrency'
      CAAmountPerUnitAmount,
      CAAmountPerUnitCurrency,
      CAAmountPerUnitQuantityUnit,
      @Semantics.quantity.unitOfMeasure: 'CAAmountPerUnitQuantityUnit'
      CAAmountPerUnitQuantity,
      CAIntcoCompanyCodeRequesting,
      CAIntcoCompanyCodeSupplying,
      CAIntcoType,
      CAIntcoProcedure,
      @Feature :'SW:IN_CONVINV_TAX'
      CABillToParty,
      @Feature :'SW:IN_CONVINV_TAX'
      CABillToRegion,
      @Feature :'SW:IN_CONVINV_TAX'
      CABillFromRegion,
      @Feature :'SW:IN_CONVINV_TAX'
      CAControlCode,
      @Feature :'SW:IN_CONVINV_TAX'
      CASupplyRegion,
      @Feature :'SW:IN_CONVINV_TAX'
      CABillToCountry
}
```
