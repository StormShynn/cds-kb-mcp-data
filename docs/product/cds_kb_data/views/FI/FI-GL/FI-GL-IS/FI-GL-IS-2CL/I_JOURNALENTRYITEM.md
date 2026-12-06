---
name: I_JOURNALENTRYITEM
description: "Journal EntryITEM"
app_component: FI-GL-IS-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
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
  - journal-entry
  - item-level
  - component:FI-GL-IS-2CL
  - lob:Finance
  - bo:JournalEntry
---
# I_JOURNALENTRYITEM

**Journal EntryITEM**

| Property | Value |
|---|---|
| App Component | `FI-GL-IS-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `SourceLedger` | ✓ | |  |  | `CHAR(2)` | Source Ledger |
| `CompanyCode` | ✓ | |  |  | `CHAR(4)` | Company Code |
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `AccountingDocument` | ✓ | |  |  | `CHAR(10)` | Journal Entry |
| `LedgerGLLineItem` | ✓ | |  |  | `CHAR(6)` | General Ledger Journal Entry Line Item |
| `Ledger` | ✓ | |  |  | `CHAR(2)` | Ledger in General Ledger Accounting |
| `LedgerFiscalYear` |  | |  |  | `NUMC(4)` | Fiscal Year of Ledger |
| `GLRecordType` |  | |  |  | `CHAR(1)` | Record Type |
| `JrnlEntrAltvFYConsecutiveID` |  | |  |  | `CHAR(10)` | Shifted Fiscal Year Consecutive ID |
| `ChartOfAccounts` |  | |  |  | `CHAR(4)` | Chart of Accounts |
| `ControllingArea` |  | |  |  | `CHAR(4)` | Controlling Area |
| `FinancialTransactionType` |  | |  |  | `CHAR(3)` | Financial Transaction Type |
| `BusinessTransactionCategory` |  | |  |  | `CHAR(4)` | Business Transaction Category |
| `BusinessTransactionType` |  | |  |  | `CHAR(4)` | Business Transaction Type |
| `FinancialClosingStep` |  | |  |  | `NUMC(3)` | Financial Closing Step |
| `ControllingBusTransacType` |  | |  |  | `CHAR(4)` | CO Business Transaction |
| `ReferenceDocumentType` |  | |  |  | `CHAR(5)` | Reference Document Type |
| `LogicalSystem` |  | |  |  | `CHAR(10)` | Logical System |
| `ReferenceDocumentContext` |  | |  |  | `CHAR(10)` | Reference Document Context |
| `ReferenceDocument` |  | |  |  | `CHAR(10)` | Reference Doc. Number |
| `ReferenceDocumentItem` |  | |  |  | `NUMC(6)` | Reference Document Item |
| `ReferenceDocumentItemGroup` |  | |  |  | `NUMC(6)` | Reference Document Item Group |
| `IsReversal` |  | |  |  | `CHAR(1)` | Indicator: Item is Reversing Another Item |
| `IsReversed` |  | |  |  | `CHAR(1)` | Indicator: Item is Reversed |
| `ReversalReferenceDocumentCntxt` |  | |  |  | `CHAR(10)` | Reversal Reference Document Context |
| `ReversalReferenceDocument` |  | |  |  | `CHAR(10)` | Reversal Reference Document |
| `IsSettlement` |  | |  |  | `CHAR(1)` | Indicator: Item is Settling or Transferring Another Item |
| `IsSettled` |  | |  |  | `CHAR(1)` | Indicator: Line Item is Settled or Transferred |
| `PredecessorReferenceDocType` |  | |  |  | `CHAR(5)` | Predecessor Reference Document Type |
| `PredecessorReferenceDocCntxt` |  | |  |  | `CHAR(10)` | Predecessor Reference Document Context |
| `PredecessorReferenceDocument` |  | |  |  | `CHAR(10)` | Predecessor Reference Document |
| `PredecessorReferenceDocItem` |  | |  |  | `NUMC(6)` | Predecessor Reference Document Item |
| `PrdcssrJournalEntryCompanyCode` |  | |  |  | `CHAR(4)` | Preceding Journal Entry Company Code |
| `PrdcssrJournalEntryFiscalYear` |  | |  |  | `NUMC(4)` | Preceding Journal Entry Fiscal Year |
| `PredecessorJournalEntry` |  | |  |  | `CHAR(10)` | Preceding Journal Entry Document Number |
| `PredecessorJournalEntryItem` |  | |  |  | `CHAR(6)` | Preceding Journal Entry Line Item |
| `SourceReferenceDocumentType` |  | |  |  | `CHAR(5)` | Source Reference Document Type |
| `SourceLogicalSystem` |  | |  |  | `CHAR(10)` | Source Logical System |
| `SourceReferenceDocumentCntxt` |  | |  |  | `CHAR(10)` | Source Reference Document Context |
| `SourceReferenceDocument` |  | |  |  | `CHAR(10)` | Source Reference Document |
| `SourceReferenceDocumentItem` |  | |  |  | `NUMC(6)` | Source Reference Document Item |
| `SourceReferenceDocSubitem` |  | |  |  | `NUMC(6)` | Source Reference Document Subitem |
| `IsCommitment` |  | |  |  | `CHAR(1)` | Indicator: Is Commitment |
| `JrnlEntryItemObsoleteReason` |  | |  |  | `CHAR(1)` | Journal Entry Item Obsolete Reason |
| `OrganizationalChange` |  | |  |  | `CHAR(10)` | Orgl Change |
| `AccountingNotificationUUID` |  | |  |  | `RAW(16)` | Accounting Notification UUID |
| `GLAccount` |  | |  |  | `CHAR(10)` | G/L Account |
| `CostCenter` |  | |  |  | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  |  | `CHAR(10)` | Profit Center |
| `FunctionalArea` |  | |  |  | `CHAR(16)` | Functional Area |
| `BusinessArea` |  | |  |  | `CHAR(4)` | Business Area |
| `Segment` |  | |  |  | `CHAR(10)` | Segment for Segmental Reporting |
| `PartnerCostCenter` |  | |  |  | `CHAR(10)` | Partner Cost Center |
| `PartnerProfitCenter` |  | |  |  | `CHAR(10)` | Partner Profit Center |
| `PartnerFunctionalArea` |  | |  |  | `CHAR(16)` | Partner Functional Area |
| `PartnerBusinessArea` |  | |  |  | `CHAR(4)` | Partner Business Area |
| `PartnerCompany` |  | |  |  | `CHAR(6)` | Company ID of Trading Partner |
| `PartnerSegment` |  | |  |  | `CHAR(10)` | Partner Segment for Segmental Reporting |
| `BalanceTransactionCurrency` |  | |  |  | `CUKY(5)` | Balance Transaction Currency |
| `AmountInBalanceTransacCrcy` |  | |  |  | `CURR(23)` | Amount in Balance Transaction Currency |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Transaction Currency |
| `AmountInTransactionCurrency` |  | |  |  | `CURR(23)` | Amount in Transaction Currency |
| `CompanyCodeCurrency` |  | |  |  | `CUKY(5)` | Company Code Currency |
| `AmountInCompanyCodeCurrency` |  | |  |  | `CURR(23)` | Amount in Company Code Currency |
| `GlobalCurrency` |  | |  |  | `CUKY(5)` | Global Currency |
| `AmountInGlobalCurrency` |  | |  |  | `CURR(23)` | Amount in Global Currency |
| `FunctionalCurrency` |  | |  |  | `CUKY(5)` | Functional Currency |
| `AmountInFunctionalCurrency` |  | |  |  | `CURR(23)` | Amount in Functional Currency |
| `FreeDefinedCurrency1` |  | |  |  | `CUKY(5)` | Freely Defined Currency 1 |
| `AmountInFreeDefinedCurrency1` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 1 |
| `FreeDefinedCurrency2` |  | |  |  | `CUKY(5)` | Freely Defined Currency 2 |
| `AmountInFreeDefinedCurrency2` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 2 |
| `FreeDefinedCurrency3` |  | |  |  | `CUKY(5)` | Freely Defined Currency 3 |
| `AmountInFreeDefinedCurrency3` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 3 |
| `FreeDefinedCurrency4` |  | |  |  | `CUKY(5)` | Freely Defined Currency 4 |
| `AmountInFreeDefinedCurrency4` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 4 |
| `FreeDefinedCurrency5` |  | |  |  | `CUKY(5)` | Freely Defined Currency 5 |
| `AmountInFreeDefinedCurrency5` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 5 |
| `FreeDefinedCurrency6` |  | |  |  | `CUKY(5)` | Freely Defined Currency 6 |
| `AmountInFreeDefinedCurrency6` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 6 |
| `FreeDefinedCurrency7` |  | |  |  | `CUKY(5)` | Freely Defined Currency 7 |
| `AmountInFreeDefinedCurrency7` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 7 |
| `FreeDefinedCurrency8` |  | |  |  | `CUKY(5)` | Freely Defined Currency 8 |
| `AmountInFreeDefinedCurrency8` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 8 |
| `FixedAmountInGlobalCrcy` |  | |  |  | `CURR(23)` | Fixed Amount in Global Currency |
| `FixedAmountInCoCodeCrcy` |  | |  |  | `CURR(23)` | Fixed Amount in Company Currency |
| `GrpValnFixedAmtInGlobCrcy` |  | |  |  | `CURR(23)` | Group Valuation Fixed Amount in Global Currency |
| `PrftCtrValnFxdAmtInGlobCrcy` |  | |  |  | `CURR(23)` | Profit Center Valuation Fixed Amount in Global Currency |
| `TotalPriceVarcInGlobalCrcy` |  | |  |  | `CURR(23)` | Total Price Variance in Global Currency |
| `GrpValnTotPrcVarcInGlobCrcy` |  | |  |  | `CURR(23)` | Group Valuation Total Price Variance in Global Currency |
| `PrftCtrValnTotPrcVarcInGlbCrcy` |  | |  |  | `CURR(23)` | Profit Center Valuation Total Price Variance in Global Cur. |
| `FixedPriceVarcInGlobalCrcy` |  | |  |  | `CURR(23)` | Fixed Price Variance in Global Currency |
| `GrpValnFixedPrcVarcInGlobCrcy` |  | |  |  | `CURR(23)` | Group Valuation Fixed Price Variance in Global Currency |
| `PrftCtrValnFxdPrcVarcInGlbCrcy` |  | |  |  | `CURR(23)` | Profit Center Valuation Fixed Price Variance in Global Cur. |
| `ControllingObjectCurrency` |  | |  |  | `CUKY(5)` | CO Object Currency |
| `AmountInObjectCurrency` |  | |  |  | `CURR(23)` | Amount in Object Currency |
| `GrantCurrency` |  | |  |  | `CUKY(5)` | Grant currency |
| `AmountInGrantCurrency` |  | |  |  | `CURR(23)` | Grant Amount in Grant Currency |
| `BaseUnit` |  | |  |  | `UNIT(3)` | Base Unit of Measure |
| `Quantity` |  | |  |  | `QUAN(23)` | Quantity |
| `FixedQuantity` |  | |  |  | `QUAN(23)` | Fixed Quantity |
| `CostSourceUnit` |  | |  |  | `UNIT(3)` | Cost Source Unit |
| `ValuationQuantity` |  | |  |  | `QUAN(23)` | Valuation Quantity |
| `ValuationFixedQuantity` |  | |  |  | `QUAN(23)` | Valuation Fixed Quantity |
| `ReferenceQuantityUnit` |  | |  |  | `UNIT(3)` | Unit of Measure for Reference Quantity |
| `ReferenceQuantity` |  | |  |  | `QUAN(23)` | Reference quantity |
| `AdditionalQuantity1Unit` |  | |  |  | `UNIT(3)` | Additional Quantity 1 Unit |
| `AdditionalQuantity1` |  | |  |  | `QUAN(23)` | Additional Quantity 1 |
| `AdditionalQuantity2Unit` |  | |  |  | `UNIT(3)` | Additional Quantity 2 Unit |
| `AdditionalQuantity2` |  | |  |  | `QUAN(23)` | Additional Quantity 2 |
| `AdditionalQuantity3Unit` |  | |  |  | `UNIT(3)` | Additional Quantity 3 Unit |
| `AdditionalQuantity3` |  | |  |  | `QUAN(23)` | Additional Quantity 3 |
| `IncmpltSummableValnQtyUnt` |  | |  |  | `UNIT(3)` | Incomplete Summable Valuation Quantity Unit |
| `IncmpltSummableValnQty` |  | |  |  | `QUAN(23)` | Incomplete Summable Valuation Quantity |
| `IncmpltSummableValnFxdQty` |  | |  |  | `QUAN(23)` | Incomplete Summable Valuation Fix Quantity |
| `DebitCreditCode` |  | |  |  | `CHAR(1)` | Debit/Credit Code |
| `FiscalPeriod` |  | |  |  | `NUMC(3)` | Fiscal Period |
| `FiscalYearVariant` |  | |  |  | `CHAR(2)` | Fiscal Year Variant |
| `FiscalYearPeriod` |  | |  |  | `NUMC(7)` | Fiscal Year Period |
| `PostingDate` |  | |  |  | `DATS(8)` | Posting Date |
| `DocumentDate` |  | |  |  | `DATS(8)` | Journal Entry Date |
| `AccountingDocumentType` |  | |  |  | `CHAR(2)` | Journal Entry Type |
| `AccountingDocumentItem` |  | |  |  | `NUMC(3)` | Journal Entry Posting View Item |
| `AssignmentReference` |  | |  |  | `CHAR(18)` | Assignment Reference |
| `AccountingDocumentCategory` |  | |  |  | `CHAR(1)` | Journal Entry Category |
| `JournalEntryItemCategory` |  | |  |  | `CHAR(5)` | Journal Entry Item Category |
| `PostingKey` |  | |  |  | `CHAR(2)` | Posting Key |
| `TransactionTypeDetermination` |  | |  |  | `CHAR(3)` | Transaction Key |
| `SubLedgerAcctLineItemType` |  | |  |  | `NUMC(5)` | Subledger-Specific Line Item Type |
| `AccountingDocCreatedByUser` |  | |  |  | `CHAR(12)` | User that created the journal entry |
| `LastChangeDateTime` |  | |  |  | `DEC(15)` | Last Change Date Time |
| `CreationDateTime` |  | |  |  | `DEC(15)` | Creation Date Time |
| `CreationDate` |  | |  |  | `DATS(8)` | Creation Date |
| `EliminationProfitCenter` |  | |  |  | `CHAR(10)` | Elimination Profit Center |
| `OriginObjectType` |  | |  |  | `NUMC(2)` | Type of Origin Object |
| `GLAccountType` |  | |  |  | `CHAR(1)` | Type of a General Ledger Account |
| `AlternativeGLAccount` |  | |  |  | `CHAR(10)` | Alternative G/L Account Number In Company Code |
| `CountryChartOfAccounts` |  | |  |  | `CHAR(4)` | Alternative Chart of Accounts for Country/Region |
| `ConsolidationUnit` |  | |  |  | `CHAR(18)` | Consolidation Unit |
| `PartnerConsolidationUnit` |  | |  |  | `CHAR(18)` | Partner Consolidation Unit |
| `Company` |  | |  |  | `CHAR(6)` | Company |
| `ConsolidationChartOfAccounts` |  | |  |  | `CHAR(2)` | Consolidation Chart of Accounts |
| `CnsldtnFinancialStatementItem` |  | |  |  | `CHAR(10)` | Consolidation Financial Statement Item |
| `CnsldtnSubitemCategory` |  | |  |  | `CHAR(3)` | Consolidation Subitem Category |
| `CnsldtnSubitem` |  | |  |  | `CHAR(10)` | Consolidation Subitem |
| `InvoiceReference` |  | |  |  | `CHAR(10)` | Invoice Reference |
| `InvoiceReferenceFiscalYear` |  | |  |  | `NUMC(4)` | Invoice Reference Fiscal Year |
| `FollowOnDocumentType` |  | |  |  | `CHAR(1)` | Follow-On Document Type |
| `InvoiceItemReference` |  | |  |  | `NUMC(3)` | Invoice Item Reference |
| `ReferencePurchaseOrderCategory` |  | |  |  | `NUMC(3)` | Category of Reference Purchase Order |
| `PurchasingDocument` |  | |  |  | `CHAR(10)` | Purchasing Document |
| `PurchasingDocumentItem` |  | |  |  | `NUMC(5)` | Purchasing Document Item |
| `AccountAssignmentNumber` |  | |  |  | `NUMC(2)` | Account Assignment Number |
| `DocumentItemText` |  | |  |  | `CHAR(50)` | Item Text |
| `SalesOrder` |  | |  | `cast(I_GLAccountLineItemRawData.SalesDocument as vdm_sales_order preserving type )` | `CHAR(10)` | Sales Order |
| `SalesOrderItem` |  | |  | `cast(I_GLAccountLineItemRawData.SalesDocumentItem as sales_order_item preserving type )` | `NUMC(6)` | Sales Order Item |
| `SalesDocument` |  | |  |  | `CHAR(10)` | Sales Document |
| `SalesDocumentItem` |  | |  |  | `NUMC(6)` | Sales Document Item |
| `Material` |  | |  | `cast(I_GLAccountLineItemRawData.Product as matnr preserving type )` | `CHAR(40)` | Material Number |
| `Product` |  | |  |  | `CHAR(40)` | Product |
| `Plant` |  | |  |  | `CHAR(4)` | Plant |
| `Supplier` |  | |  |  | `CHAR(10)` | Supplier |
| `Customer` |  | |  |  | `CHAR(10)` | Customer Number |
| `ServicesRenderedDate` |  | |  |  | `DATS(8)` | Date on which services are rendered |
| `PerformancePeriodStartDate` |  | |  |  | `DATS(8)` | Billing Period of Performance Start Date |
| `PerformancePeriodEndDate` |  | |  |  | `DATS(8)` | Billing Period of Performance End Date |
| `ConditionContract` |  | |  |  | `CHAR(10)` | Condition Contract |
| `ComponentBreakdown` |  | |  |  | `CHAR(16)` | Component Breakdown |
| `CompBreakdownScaleNumerator` |  | |  |  | `DEC(23)` | Component Breakdown Scale Numerator |
| `FinancialAccountType` |  | |  |  | `CHAR(1)` | Account Type |
| `SpecialGLCode` |  | |  |  | `CHAR(1)` | Special G/L Indicator |
| `TaxCode` |  | |  |  | `CHAR(2)` | Tax on Sales/Purchases Code |
| `TaxCountry` |  | |  |  | `CHAR(3)` | Tax Reporting Country/Region |
| `HouseBank` |  | |  |  | `CHAR(5)` | House Bank Key |
| `HouseBankAccount` |  | |  |  | `CHAR(5)` | House Bank Account |
| `IsOpenItemManaged` |  | |  |  | `CHAR(1)` | Managed on an Open Item Basis |
| `ClearingDate` |  | |  |  | `DATS(8)` | Clearing Date |
| `ClearingDocFiscalYear` |  | |  | `cast( I_GLAccountLineItemRawData.ClearingJournalEntryFiscalYear as fis_auggj_no_conv_depre preserving type )` | `NUMC(4)` | Fiscal Year of Clearing Journal Entry (Deprecated) |
| `ClearingAccountingDocument` |  | |  | `cast( I_GLAccountLineItemRawData.ClearingJournalEntry as fis_augbl_depre preserving type )` | `CHAR(10)` | Clearing Journal Entry (Deprecated) |
| `ClearingJournalEntryFiscalYear` |  | |  |  | `NUMC(4)` | Fiscal Year of Clearing Journal Entry |
| `ClearingJournalEntry` |  | |  |  | `CHAR(10)` | Clearing Journal Entry |
| `ValueDate` |  | |  |  | `DATS(8)` | Value Date |
| `GeneralLedgerAgingScope` |  | |  |  | `CHAR(10)` | General Ledger Aging Scope |
| `GeneralLedgerAgingIncrement` |  | |  |  | `CHAR(15)` | General Ledger Aging Increment |
| `AssetDepreciationArea` |  | |  |  | `NUMC(2)` | Asset Depreciation Area (Real or Derived) |
| `MasterFixedAsset` |  | |  |  | `CHAR(12)` | Fixed Asset (Main Asset Number) |
| `FixedAsset` |  | |  |  | `CHAR(4)` | Asset Subnumber |
| `AssetValueDate` |  | |  |  | `DATS(8)` | Asset Value Date |
| `AssetTransactionType` |  | |  |  | `CHAR(3)` | Asset Transaction Type |
| `AssetAcctTransClassfctn` |  | |  |  | `CHAR(2)` | Transaction Type Category |
| `DepreciationFiscalPeriod` |  | |  |  | `NUMC(3)` | Fiscal Period of Depreciation |
| `GroupMasterFixedAsset` |  | |  |  | `CHAR(12)` | Group Asset |
| `GroupFixedAsset` |  | |  |  | `CHAR(4)` | Group Asset Subnumber |
| `AssetClass` |  | |  |  | `CHAR(8)` | Asset Class |
| `PartnerMasterFixedAsset` |  | |  |  | `CHAR(12)` | Partner Fixed Asset (Partner Main Asset Number) |
| `PartnerFixedAsset` |  | |  |  | `CHAR(4)` | Partner Asset Subnumber |
| `CostEstimate` |  | |  |  | `NUMC(12)` | Cost Estimate |
| `InventorySpecialStockValnType` |  | |  | `cast( I_GLAccountLineItemRawData.InventorySpecialStockValnType as fis_invtryspclstockvalntype_d preserving type )` | `CHAR(1)` | Inventory Special Stock Valuation Type (Deprecated) |
| `InvtrySpecialStockValnType_2` |  | |  | `InventorySpecialStockValnType` | `CHAR(1)` | Inventory Special Stock Valuation Type |
| `IsSupplierStockValuation` |  | |  |  | `CHAR(1)` | Is Supplier Stock Valuation |
| `InventorySpecialStockType` |  | |  |  | `CHAR(1)` | Inventory Special Stock Type |
| `InventorySpclStkSalesDocument` |  | |  |  | `CHAR(10)` | Inventory Special Stock Sales Document |
| `InventorySpclStkSalesDocItm` |  | |  |  | `NUMC(6)` | Inventory Special Stock Sales Document Item |
| `InvtrySpclStockWBSElmntIntID` |  | |  | `cast( I_GLAccountLineItemRawData.InvtrySpclStockWBSElmntIntID as fis_invspstock_wbsint_no_conv preserving type )` | `NUMC(8)` | Inventory Special Stock WBS Element Internal ID |
| `InventorySpclStockWBSElement` |  | |  | `cast( I_GLAccountLineItemRawData.InventorySpclStockWBSElement as fis_invspstock_wbs preserving type )` | `CHAR(24)` | Inventory Special Stock WBS Element |
| `InventorySpecialStockSupplier` |  | |  |  | `CHAR(10)` | Supplier of Inventory Special Stock |
| `InventoryValuationType` |  | |  |  | `CHAR(10)` | Inventory Valuation Type |
| `ValuationArea` |  | |  |  | `CHAR(4)` | Valuation Area |
| `MaterialLedgerProcessType` |  | |  |  | `CHAR(4)` | Material Ledger Process Type (Procurement/Consumption) |
| `MaterialLedgerCategory` |  | |  |  | `CHAR(2)` | Category in Material Ledger Update Structure |
| `SlsPriceAmountInCoCodeCrcy` |  | |  |  | `CURR(23)` | Sales Price Amount in Company Code Currency |
| `ProductPriceControl` |  | |  |  | `CHAR(1)` | Product Price Control Indicator |
| `CurPlanProjSlsOrdValnStrategy` |  | |  |  | `CHAR(1)` | Current Plan Project Sales Order Valuation Strategy |
| `SenderCompanyCode` |  | |  |  | `CHAR(4)` | Company Code in Sender System |
| `SenderGLAccount` |  | |  |  | `CHAR(10)` | Sender G/L Account |
| `SenderAccountAssignment` |  | |  |  | `CHAR(30)` | Sender Account Assignment |
| `SenderAccountAssignmentType` |  | |  |  | `CHAR(2)` | Account Assignment Type in Sender System |
| `ControllingObject` |  | |  |  | `CHAR(22)` | Controlling Object |
| `CostOriginGroup` |  | |  |  | `CHAR(4)` | Origin Group as Subdivision of Cost Element |
| `OriginSenderObject` |  | |  |  | `CHAR(22)` | Origin Sender Object |
| `ControllingDebitCreditCode` |  | |  |  | `CHAR(1)` | Controlling Debit Credit Code |
| `OriginCtrlgDebitCreditCode` |  | |  |  | `CHAR(1)` | Debit/Credit Indicator (Origin) |
| `ControllingObjectDebitType` |  | |  |  | `NUMC(1)` | Controlling Object Debit Type |
| `QuantityIsIncomplete` |  | |  |  | `NUMC(1)` | Indicator: Quantity is Incomplete |
| `OffsettingAccount` |  | |  |  | `CHAR(10)` | Offsetting Account |
| `OffsettingAccountType` |  | |  |  | `CHAR(1)` | Offsetting Account Type |
| `OffsettingChartOfAccounts` |  | |  |  | `CHAR(4)` | Offsetting Chart of Accounts |
| `LineItemIsCompleted` |  | |  |  | `CHAR(1)` | Indicator: Line Item is Completed |
| `PersonnelNumber` |  | |  |  | `NUMC(8)` | Personnel Number |
| `ControllingObjectClass` |  | |  |  | `CHAR(2)` | Controlling Object Class |
| `PartnerCompanyCode` |  | |  |  | `CHAR(4)` | Partner Company Code |
| `PartnerControllingObjectClass` |  | |  |  | `CHAR(2)` | Partner Controlling Object Class |
| `OriginCostCenter` |  | |  |  | `CHAR(10)` | Origin Cost Center |
| `OriginProfitCenter` |  | |  |  | `CHAR(10)` | Origin Profit Center |
| `OriginOrder` |  | |  |  | `CHAR(12)` | Origin Order |
| `OriginCostCtrActivityType` |  | |  |  | `CHAR(6)` | Origin Cost Center Activity Type |
| `OriginProduct` |  | |  |  | `CHAR(40)` | Origin Product |
| `VarianceOriginGLAccount` |  | |  |  | `CHAR(10)` | Origin G/L Account of a Variance |
| `AccountAssignment` |  | |  |  | `CHAR(30)` | Account Assignment |
| `AccountAssignmentType` |  | |  |  | `CHAR(2)` | Account Assignment Type |
| `CostCtrActivityType` |  | |  |  | `CHAR(6)` | Activity Type |
| `OrderID` |  | |  |  | `CHAR(12)` | Order ID |
| `OrderCategory` |  | |  |  | `NUMC(2)` | Order Category |
| `WBSElementInternalID` |  | |  |  | `NUMC(8)` | WBS Element Internal ID |
| `PartnerWBSElementInternalID` |  | |  |  | `NUMC(8)` | Partner WBS Element Internal ID |
| `WBSElement` |  | |  | `cast( I_GLAccountLineItemRawData.WBSElement as fis_wbs preserving type )` | `CHAR(24)` | WBS Element |
| `ProjectInternalID` |  | |  |  | `NUMC(8)` | Project Internal ID |
| `PartnerProjectInternalID` |  | |  |  | `NUMC(8)` | Partner Project Internal ID |
| `WorkPackage` |  | |  |  | `CHAR(50)` | Plan Item |
| `Project` |  | |  | `cast( I_GLAccountLineItemRawData.Project as fis_project preserving type )` | `CHAR(24)` | Project |
| `OperatingConcern` |  | |  |  | `CHAR(4)` | Operating Concern |
| `ProjectNetwork` |  | |  |  | `CHAR(12)` | Network Number for Account Assignment |
| `RelatedNetworkActivity` |  | |  |  | `CHAR(4)` | Related Network Activity |
| `BusinessProcess` |  | |  |  | `CHAR(12)` | Business Process |
| `CostObject` |  | |  |  | `CHAR(12)` | Cost Object |
| `BillableControl` |  | |  |  | `CHAR(2)` | Billable Control |
| `CostAnalysisResource` |  | |  |  | `CHAR(10)` | Cost Analysis Resource |
| `CustomerServiceNotification` |  | |  |  | `CHAR(12)` | Customer Service Notification |
| `ServiceDocumentType` |  | |  |  | `CHAR(4)` | Service Document Type |
| `ServiceDocument` |  | |  |  | `CHAR(10)` | Service Document ID |
| `ServiceDocumentItem` |  | |  |  | `NUMC(6)` | Service Document Item ID |
| `PartnerServiceDocumentType` |  | |  |  | `CHAR(4)` | Partner Service Document Type |
| `PartnerServiceDocument` |  | |  |  | `CHAR(10)` | Partner Service Document |
| `PartnerServiceDocumentItem` |  | |  |  | `NUMC(6)` | Partner Service Document Item |
| `ServiceContractType` |  | |  |  | `CHAR(4)` | Service Contract Type |
| `ServiceContract` |  | |  |  | `CHAR(10)` | Service Contract ID |
| `ServiceContractItem` |  | |  |  | `NUMC(6)` | Service Contract Item ID |
| `BusinessSolutionOrder` |  | |  |  | `CHAR(10)` | Solution Order |
| `BusinessSolutionOrderItem` |  | |  |  | `NUMC(6)` | Solution Order Item |
| `ProviderContract` |  | |  |  | `CHAR(20)` | Provider Contract |
| `ProviderContractItem` |  | |  |  | `NUMC(6)` | Provider Contract Item |
| `RevenueAccountingContract` |  | |  |  | `CHAR(14)` | Revenue Accounting Contract |
| `PerformanceObligation` |  | |  |  | `CHAR(16)` | Performance Obligation |
| `TimeSheetOvertimeCategory` |  | |  |  | `CHAR(4)` | Overtime Category |
| `PartnerAccountAssignment` |  | |  |  | `CHAR(30)` | Partner Account Assignment |
| `PartnerAccountAssignmentType` |  | |  |  | `CHAR(2)` | Partner Account Assignment Type |
| `PartnerCostCtrActivityType` |  | |  |  | `CHAR(6)` | Partner Cost Center Activity Type |
| `PartnerOrder` |  | |  | `cast(I_GLAccountLineItemRawData.PartnerOrder as fis_par_aufnr_depre preserving type )` | `CHAR(12)` | Partner Order (Deprecated) |
| `PartnerOrder_2` |  | |  | `cast(I_GLAccountLineItemRawData.PartnerOrder as fis_par_aufnr preserving type )` | `CHAR(12)` | Partner Order |
| `PartnerOrderCategory` |  | |  |  | `NUMC(2)` | Partner Order Category |
| `PartnerWBSElement` |  | |  | `cast( I_GLAccountLineItemRawData.PartnerWBSElement as fis_partner_wbs preserving type )` | `CHAR(24)` | Partner WBS Element |
| `PartnerProject` |  | |  | `cast( I_GLAccountLineItemRawData.PartnerProject as fis_part_project preserving type )` | `CHAR(24)` | Partner Project |
| `PartnerSalesDocument` |  | |  |  | `CHAR(10)` | Partner Sales Document |
| `PartnerSalesDocumentItem` |  | |  |  | `NUMC(6)` | Partner Sales Document Item |
| `PartnerProjectNetwork` |  | |  |  | `CHAR(12)` | Partner Project Network |
| `PartnerProjectNetworkActivity` |  | |  |  | `CHAR(4)` | Partner Project Network Activity |
| `PartnerBusinessProcess` |  | |  |  | `CHAR(12)` | Partner Business Process |
| `PartnerCostObject` |  | |  |  | `CHAR(12)` | Partner Cost Object |
| `WorkItem` |  | |  |  | `CHAR(10)` | Work Item ID |
| `VarianceOriginGroup` |  | |  |  | `CHAR(4)` | Variance Origin Group |
| `BillingDocumentType` |  | |  |  | `CHAR(4)` | Billing Type |
| `SalesOrganization` |  | |  |  | `CHAR(4)` | Sales Organization |
| `DistributionChannel` |  | |  |  | `CHAR(2)` | Distribution Channel |
| `OrganizationDivision` |  | |  |  | `CHAR(2)` | Division |
| `SoldMaterial` |  | |  | `cast(I_GLAccountLineItemRawData.SoldProduct as fis_sold_material preserving type )` | `CHAR(40)` | Sold Material |
| `SoldProduct` |  | |  |  | `CHAR(40)` | Product Sold |
| `MaterialGroup` |  | |  | `cast(I_GLAccountLineItemRawData.SoldProductGroup as fis_matkl_pa_depr preserving type )` | `CHAR(9)` | Product Sold Group (Deprecated) |
| `SoldProductGroup` |  | |  |  | `CHAR(9)` | Product Sold Group |
| `CustomerGroup` |  | |  |  | `CHAR(2)` | Customer Group |
| `CustomerSupplierCountry` |  | |  |  | `CHAR(3)` | Customer or Supplier Country/Region |
| `CustomerSupplierIndustry` |  | |  |  | `CHAR(4)` | Customer Supplier Industry |
| `SalesDistrict` |  | |  |  | `CHAR(6)` | Sales District |
| `BillToParty` |  | |  |  | `CHAR(10)` | Bill-to Party |
| `ShipToParty` |  | |  |  | `CHAR(10)` | Ship-to Party |
| `CustomerSupplierCorporateGroup` |  | |  |  | `CHAR(10)` | Customer Supplier Corporate Group |
| `CashLedgerCompanyCode` |  | |  |  | `CHAR(4)` | Cash Origin Company Code |
| `CashLedgerAccount` |  | |  |  | `CHAR(10)` | Cash Origin Account |
| `FinancialManagementArea` |  | |  |  | `CHAR(4)` | Financial Management Area |
| `CommitmentItem` |  | |  |  | `CHAR(24)` | Commitment Item |
| `FundsCenter` |  | |  |  | `CHAR(16)` | Funds Management Center |
| `FundedProgram` |  | |  |  | `CHAR(24)` | Funded Program |
| `Fund` |  | |  |  | `CHAR(10)` | Fund |
| `GrantID` |  | |  |  | `CHAR(20)` | Grant |
| `BudgetPeriod` |  | |  |  | `CHAR(10)` | Budget Period |
| `PartnerFund` |  | |  |  | `CHAR(10)` | Partner Fund |
| `PartnerGrant` |  | |  |  | `CHAR(20)` | Partner Grant |
| `PartnerBudgetPeriod` |  | |  |  | `CHAR(10)` | FM: Partner Budget Period |
| `PubSecBudgetAccount` |  | |  |  | `CHAR(10)` | Budget Account |
| `PubSecBudgetAccountCoCode` |  | |  |  | `CHAR(4)` | Budget Account Company Code |
| `PubSecBudgetCnsmpnDate` |  | |  |  | `DATS(8)` | Budget Consumption Date |
| `PubSecBudgetCnsmpnFsclPeriod` |  | |  |  | `NUMC(3)` | CC Fiscal Period for Budget Consumption Date |
| `PubSecBudgetCnsmpnFsclYear` |  | |  |  | `NUMC(4)` | CC Fiscal Year for Budget Consumption Date |
| `PubSecBudgetIsRelevant` |  | |  |  | `CHAR(1)` | Budget-Relevant Indicator |
| `PubSecBudgetCnsmpnType` |  | |  |  | `CHAR(2)` | Budget Consumption Type |
| `PubSecBudgetCnsmpnAmtType` |  | |  |  | `CHAR(4)` | Budget Consumption Amount Type |
| `SponsoredProgram` |  | |  |  | `CHAR(20)` | Sponsored Program |
| `SponsoredClass` |  | |  |  | `CHAR(20)` | Sponsored Class |
| `EarmarkedFundsDocument` |  | |  |  | `CHAR(10)` | Earmarked Funds Document |
| `EarmarkedFundsDocumentItem` |  | |  |  | `NUMC(3)` | Earmarked Funds Document Item |
| `GteeMBudgetValidityNumber` |  | |  |  | `CHAR(3)` | Budget Validity Number |
| `FinancialServicesProductGroup` |  | |  |  | `CHAR(10)` | Financial Services Product Group |
| `FinancialServicesBranch` |  | |  |  | `CHAR(10)` | Financial Services Branch |
| `FinancialDataSource` |  | |  |  | `CHAR(10)` | Financial Data Source |
| `JointVenture` |  | |  |  | `CHAR(6)` | Joint Venture |
| `JointVentureEquityGroup` |  | |  |  | `CHAR(3)` | Joint Venture Equity Group |
| `JointVentureCostRecoveryCode` |  | |  |  | `CHAR(2)` | Joint Venture Cost Recovery Code |
| `JointVenturePartner` |  | |  |  | `CHAR(10)` | Joint Venture Partner |
| `JointVentureBillingType` |  | |  |  | `CHAR(2)` | Joint Venture Billing Type |
| `JointVentureEquityType` |  | |  |  | `CHAR(3)` | Joint Venture Equity Type |
| `JointVentureProductionDate` |  | |  |  | `DATS(8)` | Joint Venture Production Date |
| `JointVentureBillingDate` |  | |  |  | `DATS(8)` | Joint Venture Billing Date |
| `JointVentureOperationalDate` |  | |  |  | `DATS(8)` | Joint Venture Operational Date |
| `CutbackRun` |  | |  |  | `DEC(21)` | Cutback Run |
| `JointVentureAccountingActivity` |  | |  |  | `CHAR(2)` | Joint Venture Accounting Activity |
| `PartnerVenture` |  | |  |  | `CHAR(6)` | Partner Venture |
| `PartnerEquityGroup` |  | |  |  | `CHAR(3)` | Partner Equity Group |
| `SenderCostRecoveryCode` |  | |  |  | `CHAR(2)` | Sender Cost Recovery Code |
| `CutbackAccount` |  | |  |  | `CHAR(10)` | Cutback Account |
| `CutbackCostObject` |  | |  |  | `CHAR(22)` | Cutback Cost Object |
| `REBusinessEntity` |  | |  |  | `CHAR(8)` | RE Business Entity |
| `RealEstateBuilding` |  | |  |  | `CHAR(8)` | Real Estate Building |
| `RealEstateProperty` |  | |  |  | `CHAR(8)` | Real Estate Property |
| `RERentalObject` |  | |  |  | `CHAR(8)` | RE Rental Object |
| `RealEstateContract` |  | |  |  | `CHAR(13)` | Real Estate Contract Number |
| `REServiceChargeKey` |  | |  |  | `CHAR(4)` | RE Service Charge Key |
| `RESettlementUnitID` |  | |  |  | `CHAR(5)` | RE Settlement Unit |
| `SettlementReferenceDate` |  | |  |  | `DATS(8)` | Settlement Reference Date |
| `REPartnerBusinessEntity` |  | |  |  | `CHAR(8)` | RE Partner Business Entity |
| `RealEstatePartnerBuilding` |  | |  |  | `CHAR(8)` | Real Estate Partner Building |
| `RealEstatePartnerProperty` |  | |  |  | `CHAR(8)` | Real Estate Partner Property |
| `REPartnerRentalObject` |  | |  |  | `CHAR(8)` | RE Partner Rental Object |
| `RealEstatePartnerContract` |  | |  |  | `CHAR(13)` | Real Estate Partner Contract |
| `REPartnerServiceChargeKey` |  | |  |  | `CHAR(4)` | RE Partner Service Charge Key |
| `REPartnerSettlementUnitID` |  | |  |  | `CHAR(5)` | RE Partner Settlement Unit |
| `PartnerSettlementReferenceDate` |  | |  |  | `DATS(8)` | Partner Reference Date for Settlement |
| `AccrualObjectType` |  | |  |  | `CHAR(4)` | Type of the Accrual Object |
| `AccrualObjectLogicalSystem` |  | |  |  | `CHAR(10)` | Logical System of the Accrual Object |
| `AccrualObject` |  | |  |  | `CHAR(32)` | Identifier of the Accrual Object |
| `AccrualSubobject` |  | |  |  | `CHAR(32)` | Identifier of the Accrual Subobject |
| `AccrualItemType` |  | |  |  | `CHAR(11)` | Type of the Item of the Accrual Subobject |
| `AccrualReferenceObject` |  | |  |  | `CHAR(32)` | Accrual Reference Object |
| `AccrualValueDate` |  | |  |  | `DATS(8)` | Accrual Value Date |
| `FinancialValuationObjectType` |  | |  |  | `CHAR(4)` | Financial Valuation Object Type |
| `FinancialValuationObject` |  | |  |  | `CHAR(32)` | Financial Valuation Object |
| `FinancialValuationSubobject` |  | |  |  | `CHAR(32)` | Financial Valuation Subobject |
| `NetDueDate` |  | |  |  | `DATS(8)` | Net Due Date |
| `CreditRiskClass` |  | |  |  | `CHAR(3)` | Credit Risk Class |
| `WorkCenterInternalID` |  | |  |  | `NUMC(8)` | Object ID of the resource |
| `OrderOperation` |  | |  |  | `CHAR(4)` | Order Operation |
| `OrderItem` |  | |  |  | `NUMC(4)` | Number of Order Item |
| `PartnerOrderItem` |  | |  |  | `NUMC(4)` | Partner Order Item Number |
| `OrderSuboperation` |  | |  |  | `CHAR(4)` | Order Suboperation |
| `Equipment` |  | |  |  | `CHAR(18)` | Equipment Number |
| `FunctionalLocation` |  | |  |  | `CHAR(30)` | Functional Location |
| `Assembly` |  | |  |  | `CHAR(40)` | Assembly |
| `MaintenanceActivityType` |  | |  |  | `CHAR(3)` | Maintenance activity type |
| `MaintenanceOrderPlanningCode` |  | |  |  | `CHAR(1)` | Maintenance order planning indicator |
| `MaintPriorityType` |  | |  |  | `CHAR(2)` | Priority Type |
| `MaintPriority` |  | |  |  | `CHAR(1)` | Priority |
| `SuperiorOrder` |  | |  |  | `CHAR(12)` | Number of Superior Order |
| `ProductGroup` |  | |  |  | `CHAR(9)` | Product Group for Maintenance Orders |
| `MaintenanceOrderIsPlanned` |  | |  |  | `CHAR(1)` | Planned Parts/Work |
| `JrnlEntryItemMigrationSource` |  | |  |  | `CHAR(1)` | Journal Entry Item Migration Source |
| `DebitAmountInCoCodeCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInCompanyCodeCurrency as fis_dr_hsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_hsl preserving type ) end` | `CURR(23)` | Debit Amount in Company Code Currency |
| `CreditAmountInCoCodeCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInCompanyCodeCurrency as fis_cr_hsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_hsl preserving type ) end` | `CURR(23)` | Credit Amount in Company Code Currency |
| `DebitAmountInTransCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInTransactionCurrency as fis_dr_wsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_wsl preserving type ) end` | `CURR(23)` | Debit Amount in Transaction Currency |
| `CreditAmountInTransCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInTransactionCurrency as fis_cr_wsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_wsl preserving type ) end` | `CURR(23)` | Credit Amount in Transaction Currency |
| `DebitAmountInBalanceTransCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInBalanceTransacCrcy as fis_dr_tsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_tsl preserving type ) end` | `CURR(23)` | Debit Amount in Balance Transaction Currency |
| `CreditAmountInBalanceTransCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInBalanceTransacCrcy as fis_cr_tsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_tsl preserving type ) end` | `CURR(23)` | Credit Amount in Balance Transaction Currency |
| `DebitAmountInGlobalCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInGlobalCurrency as fis_dr_ksl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_ksl preserving type ) end` | `CURR(23)` | Debit Amount in Global Currency |
| `CreditAmountInGlobalCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInGlobalCurrency as fis_cr_ksl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_ksl preserving type ) end` | `CURR(23)` | Credit Amount in Global Currency |
| `DebitAmountInFunctionalCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFunctionalCurrency as fis_dr_amt_funccrcy preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_amt_funccrcy preserving type ) end` | `CURR(23)` | Debit Amount in Functional Currency |
| `CreditAmountInFunctionalCrcy` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFunctionalCurrency as fis_cr_amt_funccrcy preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_amt_funccrcy preserving type ) end` | `CURR(23)` | Credit Amount in Functional Currency |
| `DebitAmountInFreeDefinedCrcy1` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency1 as fis_dr_osl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_osl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 1 |
| `CreditAmountInFreeDefinedCrcy1` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency1 as fis_cr_osl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_osl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 1 |
| `DebitAmountInFreeDefinedCrcy2` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency2 as fis_dr_vsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_vsl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 2 |
| `CreditAmountInFreeDefinedCrcy2` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency2 as fis_cr_vsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_vsl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 2 |
| `DebitAmountInFreeDefinedCrcy3` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency3 as fis_dr_bsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_bsl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 3 |
| `CreditAmountInFreeDefinedCrcy3` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency3 as fis_cr_bsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_bsl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 3 |
| `DebitAmountInFreeDefinedCrcy4` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency4 as fis_dr_csl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_csl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 4 |
| `CreditAmountInFreeDefinedCrcy4` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency4 as fis_cr_csl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_csl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 4 |
| `DebitAmountInFreeDefinedCrcy5` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency5 as fis_dr_dsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_dsl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 5 |
| `CreditAmountInFreeDefinedCrcy5` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency5 as fis_cr_dsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_dsl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 5 |
| `DebitAmountInFreeDefinedCrcy6` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency6 as fis_dr_esl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_esl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 6 |
| `CreditAmountInFreeDefinedCrcy6` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency6 as fis_cr_esl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_esl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 6 |
| `DebitAmountInFreeDefinedCrcy7` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency7 as fis_dr_fsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_fsl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 7 |
| `CreditAmountInFreeDefinedCrcy7` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency7 as fis_cr_fsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_fsl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 7 |
| `DebitAmountInFreeDefinedCrcy8` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency8 as fis_dr_gsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_gsl preserving type ) end` | `CURR(23)` | Debit Amount in Free Defined Currency 8 |
| `CreditAmountInFreeDefinedCrcy8` |  | |  | `case I_GLAccountLineItemRawData.DebitCreditCode when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency8 as fis_cr_gsl preserving type ) else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_gsl preserving type ) end` | `CURR(23)` | Credit Amount in Free Defined Currency 8 |
| `IsStatisticalOrder` |  | |  | `cast( ( case when ( I_GLAccountLineItemRawData.AccountAssignmentType != 'OR' and I_GLAccountLineItemRawData.AccountAssignmentType != 'OP' and I_GLAccountLineItemRawData.AccountAssignmentType != 'OV' ) and I_GLAccountLineItemRawData.OrderID != '' then 'X' else ' ' end ) as fins_xaufnr_stat preserving type )` | `CHAR(1)` | Indicator: Internal Order is Statistical Account Assignment |
| `IsStatisticalCostCenter` |  | |  | `cast( ( case when ( I_GLAccountLineItemRawData.AccountAssignmentType != 'KL' and I_GLAccountLineItemRawData.AccountAssignmentType != 'KS' ) and I_GLAccountLineItemRawData.CostCenter != '' then 'X' else ' ' end ) as fins_xkostl_stat preserving type )` | `CHAR(1)` | Indicator: Cost Center is Statistical Account Assignment |
| `IsStatisticalSalesDocument` |  | |  | `cast( ( case when I_GLAccountLineItemRawData.AccountAssignmentType != 'VB' and I_GLAccountLineItemRawData.SalesDocument != '' then 'X' else ' ' end ) as fis_xkdpos_stat preserving type )` | `CHAR(1)` | Sales Document is statistical |
| `WBSIsStatisticalWBSElement` |  | |  | `cast( ( case when ( I_GLAccountLineItemRawData.AccountAssignmentType != 'PR' ) and ( I_GLAccountLineItemRawData.WBSElementInternalID != '00000000' ) then 'X' else ' ' end ) as fins_xps_posid_stat preserving type )` | `CHAR(1)` | Indicator: WBS Element is Statistical Account Assignment |
| `NumberOfItems` |  | |  | `cast( cast(1 as abap.dec( 12, 0 )) as fis_nbritm preserving type )` | `DEC(12)` | Number of Items |
| `GLAccountAuthorizationGroup` |  | |  | `cast( '' as fis_brgru_glaccount)` | `CHAR(4)` | G/L Account Authorization Group |
| `SupplierBasicAuthorizationGrp` |  | |  | `cast( '' as fis_brgru_supplier)` | `CHAR(4)` | Supplier Basic Authorization Group |
| `CustomerBasicAuthorizationGrp` |  | |  | `cast( '' as fis_brgru_customer)` | `CHAR(4)` | Customer Basic Authorization Group |
| `AcctgDocTypeAuthorizationGroup` |  | |  | `cast( '' as fis_brgru_acctgdoctype)` | `CHAR(4)` | Accounting Document Type Authorization Group |
| `OrderType` |  | |  | `cast( '' as aufart)` | `CHAR(4)` | Order Type |
| `SalesOrderType` |  | |  | `cast( '' as auart)` | `CHAR(4)` | Sales Document Type |
| `_WBSElement` | | ✓ | | | | |
| `_WBSElementText` | | ✓ | | | | |
| `_PartnerWBSElement` | | ✓ | | | | |
| `_PartnerWBSElementText` | | ✓ | | | | |
| `_InventorySpclStockWBSElement` | | ✓ | | | | |
| `_InvtrySpclStockWBSElmntText` | | ✓ | | | | |
| `_WBSElementInternalID` | | ✓ | | | | |
| `_WBSElementInternalIDText` | | ✓ | | | | |
| `_InvtrySpclStockWBSElmntIntID` | | ✓ | | | | |
| `_WBSElementBasicData` | | ✓ | | | | |
| `_WBSElementBasicDataText` | | ✓ | | | | |
| `_PartnerWBSElementBasicData` | | ✓ | | | | |
| `_PartnerWBSElemntBasicDataText` | | ✓ | | | | |
| `_PartnerWBSElmntBasicDataText` | | ✓ | | | | |
| `_InvtrySpclStockWBSElmntBD` | | ✓ | | | | |
| `_InvtrySpclStkWBSElmntBscData` | | ✓ | | | | |
| `_InvtrySpclStkWBSElmntBscDataT` | | ✓ | | | | |
| `_Project` | | ✓ | | | | |
| `_ProjectText` | | ✓ | | | | |
| `_PartnerProject` | | ✓ | | | | |
| `_PartnerProjectText` | | ✓ | | | | |
| `_ProjectInternalID` | | ✓ | | | | |
| `_ProjectInternalIDText` | | ✓ | | | | |
| `_ProjectBasicData` | | ✓ | | | | |
| `_ProjectBasicDataText` | | ✓ | | | | |
| `_PartnerProjectBasicData` | | ✓ | | | | |
| `_PartnerProjectBasicDataText` | | ✓ | | | | |
| `_AccountingDocumentTypeText` | | ✓ | | | | |
| `_BudgetPeriodText` | | ✓ | | | | |
| `_BusinessTransactionTypeText` | | ✓ | | | | |
| `_BusinessAreaText` | | ✓ | | | | |
| `_PartnerBusinessAreaText` | | ✓ | | | | |
| `_BusinessProcessText` | | ✓ | | | | |
| `_PartnerBusinessProcessText` | | ✓ | | | | |
| `_ChartOfAccountsText` | | ✓ | | | | |
| `_CountryChartOfAccountsText` | | ✓ | | | | |
| `_OffsettingChartOfAccountsText` | | ✓ | | | | |
| `_PartnerCompanyCodeText` | | ✓ | | | | |
| `_ControllingAreaText` | | ✓ | | | | |
| `_CostAnalysisResourceText` | | ✓ | | | | |
| `_CustomerText` | | ✓ | | | | |
| `_EquipmentText` | | ✓ | | | | |
| `_FinancialManagementAreaText` | | ✓ | | | | |
| `_FinancialAccountTypeText` | | ✓ | | | | |
| `_OffsettingAccountTypeText` | | ✓ | | | | |
| `_FixedAssetText` | | ✓ | | | | |
| `_GroupFixedAssetText` | | ✓ | | | | |
| `_FunctionalLocationText` | | ✓ | | | | |
| `_FundText` | | ✓ | | | | |
| `_PartnerFundText` | | ✓ | | | | |
| `_AlternativeGLAccountText` | | ✓ | | | | |
| `_GLAcctInChartOfAccountsText` | | ✓ | | | | |
| `_HouseBankAccountText` | | ✓ | | | | |
| `_PartnerOrderText` | | ✓ | | | | |
| `_PartnerOrderText_2` | | ✓ | | | | |
| `_LedgerText` | | ✓ | | | | |
| `_SourceLedgerText` | | ✓ | | | | |
| `_MaintenanceActivityTypeText` | | ✓ | | | | |
| `_GroupMasterFixedAssetText` | | ✓ | | | | |
| `_MasterFixedAssetText` | | ✓ | | | | |
| `_OperatingConcernText` | | ✓ | | | | |
| `_AssemblyText` | | ✓ | | | | |
| `_ProductText` | | ✓ | | | | |
| `_SoldProductText` | | ✓ | | | | |
| `_ProjectNetworkText` | | ✓ | | | | |
| `_PartnerSegmentText` | | ✓ | | | | |
| `_SegmentText` | | ✓ | | | | |
| `_InvtrySpclStockSupplierText` | | ✓ | | | | |
| `_SupplierText` | | ✓ | | | | |
| `_WorkPackageText` | | ✓ | | | | |
| `_WorkPackageWorkItemText` | | ✓ | | | | |
| `_DebitCreditCodeText` | | ✓ | | | | |
| `_FunctionalAreaText` | | ✓ | | | | |
| `_ProfitCenterText` | | ✓ | | | | |
| `_CostCenterText` | | ✓ | | | | |
| `_GLAccountText` | | ✓ | | | | |
| `_ProfitCenterTxt` | | ✓ | | | | |
| `_CostCenterTxt` | | ✓ | | | | |
| `_GLAccountTxt` | | ✓ | | | | |
| `_CompanyCodeText` | | ✓ | | | | |
| `_OffsettingAccountText` | | ✓ | | | | |
| `_JournalEntry` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_FiscalYearVariant` | | ✓ | | | | |
| `_LedgerFiscalYear` | | ✓ | | | | |
| `_FiscalPeriod` | | ✓ | | | | |
| `_FiscalYearPeriod` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_LedgerFiscalYearForVariant` | | ✓ | | | | |
| `_FiscalPeriodForVariant` | | ✓ | | | | |
| `_FiscalYearPeriodForVariant` | | ✓ | | | | |
| `_CalendarDate` | | ✓ | | | | |
| `_FiscalCalendarDate` | | ✓ | | | | |
| `_ControllingArea` | | ✓ | | | | |
| `_BalanceTransactionCurrency` | | ✓ | | | | |
| `_TransactionCurrency` | | ✓ | | | | |
| `_CompanyCodeCurrency` | | ✓ | | | | |
| `_GlobalCurrency` | | ✓ | | | | |
| `_FreeDefinedCurrency1` | | ✓ | | | | |
| `_FreeDefinedCurrency2` | | ✓ | | | | |
| `_FreeDefinedCurrency3` | | ✓ | | | | |
| `_FreeDefinedCurrency4` | | ✓ | | | | |
| `_FreeDefinedCurrency5` | | ✓ | | | | |
| `_FreeDefinedCurrency6` | | ✓ | | | | |
| `_FreeDefinedCurrency7` | | ✓ | | | | |
| `_FreeDefinedCurrency8` | | ✓ | | | | |
| `_BaseUnit` | | ✓ | | | | |
| `_CostSourceUnit` | | ✓ | | | | |
| `_AdditionalQuantity1Unit` | | ✓ | | | | |
| `_AdditionalQuantity2Unit` | | ✓ | | | | |
| `_AdditionalQuantity3Unit` | | ✓ | | | | |
| `_Segment` | | ✓ | | | | |
| `_ProfitCenter` | | ✓ | | | | |
| `_CurrentProfitCenter` | | ✓ | | | | |
| `_CostCenter` | | ✓ | | | | |
| `_CurrentCostCenter` | | ✓ | | | | |
| `_BusinessArea` | | ✓ | | | | |
| `_FunctionalArea` | | ✓ | | | | |
| `_GLAccountInChartOfAccounts` | | ✓ | | | | |
| `_GLAccountInCompanyCode` | | ✓ | | | | |
| `_ChartOfAccounts` | | ✓ | | | | |
| `_AccountingDocumentType` | | ✓ | | | | |
| `_FinancialAccountType` | | ✓ | | | | |
| `_DebitCreditCode` | | ✓ | | | | |
| `_Material` | | ✓ | | | | |
| `_Product` | | ✓ | | | | |
| `_Plant` | | ✓ | | | | |
| `_WorkPackageWorkItem` | | ✓ | | | | |
| `_WorkPackage` | | ✓ | | | | |
| `_Ledger` | | ✓ | | | | |
| `_SourceLedger` | | ✓ | | | | |
| `_Customer` | | ✓ | | | | |
| `_CustomerGroup` | | ✓ | | | | |
| `_Supplier` | | ✓ | | | | |
| `_MaterialGroup` | | ✓ | | | | |
| `_SoldProductGroup` | | ✓ | | | | |
| `_SoldProductGroup_2` | | ✓ | | | | |
| `_ProductGroup` | | ✓ | | | | |
| `_ProductGroup_2` | | ✓ | | | | |
| `_SalesOrder` | | ✓ | | | | |
| `_SalesOrderItem` | | ✓ | | | | |
| `_SalesDocument` | | ✓ | | | | |
| `_SalesDocumentItem` | | ✓ | | | | |
| `_InternalOrder` | | ✓ | | | | |
| `_Order` | | ✓ | | | | |
| `_CostAnalysisResource` | | ✓ | | | | |
| `_Employment` | | ✓ | | | | |
| `_PersonWorkAgreement_1` | | ✓ | | | | |
| `_FinancialTransactionType` | | ✓ | | | | |
| `_BusinessTransactionType` | | ✓ | | | | |
| `_ReferenceDocumentType` | | ✓ | | | | |
| `_PredecessorReferenceDocType` | | ✓ | | | | |
| `_PartnerCostCenter` | | ✓ | | | | |
| `_PartnerProfitCenter` | | ✓ | | | | |
| `_CurrentPartnerCostCenter` | | ✓ | | | | |
| `_CurrentPartnerProfitCenter` | | ✓ | | | | |
| `_PartnerBusinessArea` | | ✓ | | | | |
| `_PartnerFunctionalArea` | | ✓ | | | | |
| `_PartnerCompanyCode` | | ✓ | | | | |
| `_PartnerSegment` | | ✓ | | | | |
| `_AccountingDocumentCategory` | | ✓ | | | | |
| `_PostingKey` | | ✓ | | | | |
| `_SubLedgerAccLineItemType` | | ✓ | | | | |
| `_User` | | ✓ | | | | |
| `_EliminationProfitCenter` | | ✓ | | | | |
| `_ControllingObject` | | ✓ | | | | |
| `_GLAccountType` | | ✓ | | | | |
| `_OffsettingAccountType` | | ✓ | | | | |
| `_AlternativeGLAccount` | | ✓ | | | | |
| `_OffsettingAccount` | | ✓ | | | | |
| `_OffsettingAccountWithBP` | | ✓ | | | | |
| `_OffsettingChartOfAccounts` | | ✓ | | | | |
| `_CountryChartOfAccounts` | | ✓ | | | | |
| `_PurchasingDocument` | | ✓ | | | | |
| `_PurchasingDocumentItem` | | ✓ | | | | |
| `_SpecialGLCode` | | ✓ | | | | |
| `_TaxCode` | | ✓ | | | | |
| `_HouseBank` | | ✓ | | | | |
| `_ClearingAccountingDocument` | | ✓ | | | | |
| `_ClearingJrnlEntryFiscalYear` | | ✓ | | | | |
| `_ClearingJournalEntry` | | ✓ | | | | |
| `_MasterFixedAsset` | | ✓ | | | | |
| `_GroupMasterFixedAsset` | | ✓ | | | | |
| `_FixedAsset` | | ✓ | | | | |
| `_GroupFixedAsset` | | ✓ | | | | |
| `_BusinessProcess` | | ✓ | | | | |
| `_PartnerCostCtrActivityType` | | ✓ | | | | |
| `_CurrentPartnerCostCtrActyType` | | ✓ | | | | |
| `_PartnerOrder` | | ✓ | | | | |
| `_PartnerOrder_2` | | ✓ | | | | |
| `_PartnerOrderCategory` | | ✓ | | | | |
| `_PartnerSalesDocument` | | ✓ | | | | |
| `_PartnerSalesDocumentItem` | | ✓ | | | | |
| `_PartnerBusinessProcess` | | ✓ | | | | |
| `_BillingDocumentType` | | ✓ | | | | |
| `_SalesOrganization` | | ✓ | | | | |
| `_DistributionChannel` | | ✓ | | | | |
| `_Division` | | ✓ | | | | |
| `_SoldMaterial` | | ✓ | | | | |
| `_SoldProduct` | | ✓ | | | | |
| `_Fund` | | ✓ | | | | |
| `_PartnerFund` | | ✓ | | | | |
| `_FundsCenter` | | ✓ | | | | |
| `_InventorySpecialStockValnType` | | ✓ | | | | |
| `_InventorySpclStockValnType` | | ✓ | | | | |
| `_InventorySpecialStockType` | | ✓ | | | | |
| `_InventorySpclStkSalesDocument` | | ✓ | | | | |
| `_InventorySpclStkSalesDocItm` | | ✓ | | | | |
| `_InventorySpecialStockSupplier` | | ✓ | | | | |
| `_InventoryValuationType` | | ✓ | | | | |
| `_OriginSenderObject` | | ✓ | | | | |
| `_ControllingObjectClass` | | ✓ | | | | |
| `_PartnerCompany` | | ✓ | | | | |
| `_PartnerControllingObjectClass` | | ✓ | | | | |
| `_OriginCostCenter` | | ✓ | | | | |
| `_OriginProfitCenter` | | ✓ | | | | |
| `_CostCtrActivityType` | | ✓ | | | | |
| `_CurrentCostCtrActyType` | | ✓ | | | | |
| `_OriginCostCtrActivityType` | | ✓ | | | | |
| `_OrderCategory` | | ✓ | | | | |
| `_CustomerSupplierCountry` | | ✓ | | | | |
| `_CustomerSupplierIndustryText` | | ✓ | | | | |
| `_SalesDistrict` | | ✓ | | | | |
| `_BillToParty` | | ✓ | | | | |
| `_ShipToParty` | | ✓ | | | | |
| `_MovementCategory` | | ✓ | | | | |
| `_AssetTransactionType` | | ✓ | | | | |
| `_BudgetPeriod` | | ✓ | | | | |
| `_CostOriginGroup` | | ✓ | | | | |
| `_FinancialManagementArea` | | ✓ | | | | |
| `_HouseBankAccount` | | ✓ | | | | |
| `_LogicalSystem` | | ✓ | | | | |
| `_OperatingConcern` | | ✓ | | | | |
| `_ProjectNetwork` | | ✓ | | | | |
| `_PurReqValuationArea` | | ✓ | | | | |
| `_LedgerCompanyCodeCrcyRoles` | | ✓ | | | | |
| `_WorkCenter` | | ✓ | | | | |
| `_BillableControl` | | ✓ | | | | |
| `_ConditionContract` | | ✓ | | | | |
| `_MaintenanceOrderSubOperation` | | ✓ | | | | |
| `_Equipment` | | ✓ | | | | |
| `_FunctionalLocation` | | ✓ | | | | |
| `_Assembly` | | ✓ | | | | |
| `_MaintenanceActivityType` | | ✓ | | | | |
| `_MaintOrdPlngDegreeCode` | | ✓ | | | | |
| `_PMNotificationPriorityType` | | ✓ | | | | |
| `_PMNotificationPriority` | | ✓ | | | | |
| `_SuperiorOrder` | | ✓ | | | | |
| `_ServiceDocumentType` | | ✓ | | | | |
| `_ServiceDocument` | | ✓ | | | | |
| `_ServiceDocumentItem` | | ✓ | | | | |
| `_PartnerServiceDocumentType` | | ✓ | | | | |
| `_PartnerServiceDocument` | | ✓ | | | | |
| `_PartnerServiceDocumentItem` | | ✓ | | | | |
| `_ServiceContractType` | | ✓ | | | | |
| `_ServiceContract` | | ✓ | | | | |
| `_ServiceContractItem` | | ✓ | | | | |
| `_TimeSheetOvertimeCat` | | ✓ | | | | |
| `_AccrualObjectType` | | ✓ | | | | |
| `_AccrualObject` | | ✓ | | | | |
| `_AccrualSubobject` | | ✓ | | | | |
| `_AccrualItemType` | | ✓ | | | | |
| `_CreditRiskClass` | | ✓ | | | | |
| `_FinValuationObjectType` | | ✓ | | | | |
| `_SemTagGLAccount` | | ✓ | | | | |
| `_SponsoredClass` | | ✓ | | | | |
| `_SponsoredProgram` | | ✓ | | | | |
| `_OrganizationalChange` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_WBSElement` | `I_WBSElement` | [0..1] |
| `_WBSElementText` | `I_WBSElement` | [0..1] |
| `_PartnerWBSElement` | `I_WBSElement` | [0..1] |
| `_PartnerWBSElementText` | `I_WBSElement` | [0..1] |
| `_InventorySpclStockWBSElement` | `I_WBSElement` | [0..1] |
| `_InvtrySpclStockWBSElmntText` | `I_WBSElement` | [0..1] |
| `_WBSElementInternalID` | `I_WBSElementByInternalKey` | [0..1] |
| `_WBSElementInternalIDText` | `I_WBSElementByInternalKey` | [0..1] |
| `_InvtrySpclStockWBSElmntIntID` | `I_WBSElementByInternalKey` | [0..1] |
| `_WBSElementBasicData` | `I_WBSElementBasicData` | [0..1] |
| `_WBSElementBasicDataText` | `I_WBSElementBasicData` | [0..1] |
| `_PartnerWBSElementBasicData` | `I_WBSElementBasicData` | [0..1] |
| `_PartnerWBSElemntBasicDataText` | `I_WBSElementBasicData` | [0..1] |
| `_PartnerWBSElmntBasicDataText` | `I_WBSElementBasicData` | [0..1] |
| `_InvtrySpclStockWBSElmntBD` | `I_WBSElementBasicData` | [0..1] |
| `_InvtrySpclStkWBSElmntBscData` | `I_WBSElementBasicData` | [0..1] |
| `_InvtrySpclStkWBSElmntBscDataT` | `I_WBSElementBasicData` | [0..1] |
| `_Project` | `I_Project` | [0..1] |
| `_ProjectText` | `I_Project` | [0..1] |
| `_PartnerProject` | `I_Project` | [0..1] |
| `_PartnerProjectText` | `I_Project` | [0..1] |
| `_ProjectInternalID` | `I_ProjectByInternalKey` | [0..1] |
| `_ProjectInternalIDText` | `I_ProjectByInternalKey` | [0..1] |
| `_ProjectBasicData` | `I_ProjectBasicData` | [0..1] |
| `_ProjectBasicDataText` | `I_ProjectBasicData` | [0..1] |
| `_PartnerProjectBasicData` | `I_ProjectBasicData` | [0..1] |
| `_PartnerProjectBasicDataText` | `I_ProjectBasicData` | [0..1] |
| `_AccountingDocumentTypeText` | `I_AccountingDocumentTypeText` | [0..*] |
| `_BudgetPeriodText` | `I_BudgetPeriodText` | [0..*] |
| `_BusinessTransactionTypeText` | `I_BusTransactionTypeText` | [0..*] |
| `_BusinessAreaText` | `I_BusinessAreaText` | [0..*] |
| `_PartnerBusinessAreaText` | `I_BusinessAreaText` | [0..*] |
| `_BusinessProcessText` | `I_BusinessProcessText` | [0..*] |
| `_PartnerBusinessProcessText` | `I_BusinessProcessText` | [0..*] |
| `_ChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_CountryChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_OffsettingChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_PartnerCompanyCodeText` | `I_CompanyCode` | [0..1] |
| `_ControllingAreaText` | `I_ControllingArea` | [0..1] |
| `_CostAnalysisResourceText` | `I_CostAnalysisResourceText` | [0..*] |
| `_CustomerText` | `I_Customer` | [0..1] |
| `_EquipmentText` | `I_EquipmentText` | [0..*] |
| `_FinancialManagementAreaText` | `I_FinancialManagementAreaText` | [0..*] |
| `_FinancialAccountTypeText` | `I_FinancialAccountTypeText` | [0..*] |
| `_OffsettingAccountTypeText` | `I_FinancialAccountTypeText` | [0..*] |
| `_FixedAssetText` | `I_FixedAsset` | [0..1] |
| `_GroupFixedAssetText` | `I_FixedAsset` | [0..1] |
| `_FunctionalLocationText` | `I_FunctionalLocationText` | [0..*] |
| `_FundText` | `I_FundText` | [0..*] |
| `_PartnerFundText` | `I_FundText` | [0..*] |
| `_AlternativeGLAccountText` | `I_GLAccountText` | [0..*] |
| `_GLAcctInChartOfAccountsText` | `I_GLAccountText` | [0..*] |
| `_HouseBankAccountText` | `I_HouseBankAccountText` | [0..*] |
| `_PartnerOrderText` | `I_InternalOrder` | [0..1] |
| `_PartnerOrderText_2` | `I_Order` | [0..1] |
| `_LedgerText` | `I_LedgerText` | [0..*] |
| `_SourceLedgerText` | `I_LedgerText` | [0..*] |
| `_MaintenanceActivityTypeText` | `I_MaintenanceActivityTypeText` | [0..*] |
| `_GroupMasterFixedAssetText` | `I_MasterFixedAsset` | [0..1] |
| `_MasterFixedAssetText` | `I_MasterFixedAsset` | [0..1] |
| `_OperatingConcernText` | `I_OperatingConcernText` | [0..*] |
| `_AssemblyText` | `I_ProductDescription` | [0..*] |
| `_ProductText` | `I_ProductDescription` | [0..*] |
| `_SoldProductText` | `I_ProductDescription` | [0..*] |
| `_ProjectNetworkText` | `I_ProjectNetwork` | [0..1] |
| `_PartnerSegmentText` | `I_SegmentText` | [0..*] |
| `_SegmentText` | `I_SegmentText` | [0..*] |
| `_InvtrySpclStockSupplierText` | `I_Supplier` | [0..1] |
| `_SupplierText` | `I_Supplier` | [0..1] |
| `_WorkPackageText` | `I_WorkPackage` | [0..1] |
| `_WorkPackageWorkItemText` | `I_WorkPackageWorkItem` | [0..1] |
| `_DebitCreditCodeText` | `I_DebitCreditCodeText` | [0..*] |
| `_FunctionalAreaText` | `I_FunctionalAreaText` | [0..*] |
| `_ProfitCenterText` | `I_ProfitCenterText` | [0..*] |
| `_CostCenterText` | `I_CostCenterText` | [0..*] |
| `_GLAccountText` | `I_GLAccountText` | [0..*] |
| `_ProfitCenterTxt` | `I_ProfitCenterText` | [0..*] |
| `_CostCenterTxt` | `I_CostCenterText` | [0..*] |
| `_GLAccountTxt` | `I_GLAccountText` | [0..*] |
| `_CompanyCodeText` | `I_CompanyCode` | [0..1] |
| `_OffsettingAccountText` | `I_OffsettingAccount` | [0..1] |
| `_JournalEntry` | `I_JournalEntry` | [0..1] |
| `_CompanyCode` | `I_CompanyCode` | [1..1] |
| `_FiscalYearVariant` | `I_FiscalYearVariant` | [1..1] |
| `_LedgerFiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_FiscalPeriod` | `I_FiscalYearPeriodForCmpnyCode` | [0..1] |
| `_FiscalYearPeriod` | `I_FiscalCalYearPeriodForCoCode` | [0..1] |
| `_FiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_LedgerFiscalYearForVariant` | `I_FiscalYearForVariant` | [0..1] |
| `_FiscalPeriodForVariant` | `I_FiscalPeriodForVariant` | [0..1] |
| `_FiscalYearPeriodForVariant` | `I_FiscalYearPeriodForVariant` | [0..1] |
| `_CalendarDate` | `I_CalendarDate` | [0..1] |
| `_FiscalCalendarDate` | `I_FiscalCalendarDate` | [0..1] |
| `_ControllingArea` | `I_ControllingArea` | [0..1] |
| `_BalanceTransactionCurrency` | `I_Currency` | [0..1] |
| `_TransactionCurrency` | `I_Currency` | [0..1] |
| `_CompanyCodeCurrency` | `I_Currency` | [1..1] |
| `_GlobalCurrency` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency1` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency2` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency3` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency4` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency5` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency6` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency7` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency8` | `I_Currency` | [0..1] |
| `_BaseUnit` | `I_UnitOfMeasure` | [0..1] |
| `_CostSourceUnit` | `I_UnitOfMeasure` | [0..1] |
| `_AdditionalQuantity1Unit` | `I_UnitOfMeasure` | [0..1] |
| `_AdditionalQuantity2Unit` | `I_UnitOfMeasure` | [0..1] |
| `_AdditionalQuantity3Unit` | `I_UnitOfMeasure` | [0..1] |
| `_Segment` | `I_Segment` | [0..1] |
| `_ProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_CurrentProfitCenter` | `I_ProfitCenter` | [0..1] |
| `_CostCenter` | `I_CostCenter` | [0..*] |
| `_CurrentCostCenter` | `I_CostCenter` | [0..1] |
| `_BusinessArea` | `I_BusinessArea` | [0..1] |
| `_FunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_GLAccountInChartOfAccounts` | `I_GLAccountInChartOfAccounts` | [0..1] |
| `_GLAccountInCompanyCode` | `I_GLAccountInCompanyCode` | [0..1] |
| `_ChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_AccountingDocumentType` | `I_AccountingDocumentType` | [0..1] |
| `_FinancialAccountType` | `I_FinancialAccountType` | [0..1] |
| `_DebitCreditCode` | `I_DebitCreditCode` | [0..1] |
| `_Material` | `I_Material` | [0..1] |
| `_Product` | `I_Product` | [0..1] |
| `_Plant` | `I_Plant` | [0..1] |
| `_WorkPackageWorkItem` | `I_WorkPackageWorkItem` | [0..1] |
| `_WorkPackage` | `I_WorkPackage` | [0..1] |
| `_Ledger` | `I_Ledger` | [1..1] |
| `_SourceLedger` | `I_Ledger` | [0..1] |
| `_Customer` | `I_Customer` | [0..1] |
| `_CustomerGroup` | `I_CustomerGroup` | [0..1] |
| `_Supplier` | `I_Supplier` | [0..1] |
| `_MaterialGroup` | `I_MaterialGroup` | [0..1] |
| `_SoldProductGroup` | `I_ProductGroup` | [0..1] |
| `_SoldProductGroup_2` | `I_ProductGroup_2` | [0..1] |
| `_ProductGroup` | `I_ProductGroup` | [0..1] |
| `_ProductGroup_2` | `I_ProductGroup_2` | [0..1] |
| `_SalesOrder` | `I_SalesOrder` | [0..1] |
| `_SalesOrderItem` | `I_SalesOrderItem` | [0..1] |
| `_SalesDocument` | `I_SalesDocument` | [0..1] |
| `_SalesDocumentItem` | `I_SalesDocumentItem` | [0..1] |
| `_InternalOrder` | `I_InternalOrder` | [0..1] |
| `_Order` | `I_Order` | [0..1] |
| `_CostAnalysisResource` | `I_CostAnalysisResource` | [0..*] |
| `_Employment` | `I_Employment` | [0..1] |
| `_PersonWorkAgreement_1` | `I_PersonWorkAgreement_1` | [0..1] |
| `_FinancialTransactionType` | `I_FinancialTransactionType` | [0..1] |
| `_BusinessTransactionType` | `I_BusinessTransactionType` | [0..1] |
| `_ReferenceDocumentType` | `I_ReferenceDocumentType` | [0..1] |
| `_PredecessorReferenceDocType` | `I_ReferenceDocumentType` | [0..1] |
| `_PartnerCostCenter` | `I_CostCenter` | [0..*] |
| `_PartnerProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_CurrentPartnerCostCenter` | `I_CostCenter` | [0..1] |
| `_CurrentPartnerProfitCenter` | `I_ProfitCenter` | [0..1] |
| `_PartnerBusinessArea` | `I_BusinessArea` | [0..1] |
| `_PartnerFunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_PartnerCompanyCode` | `I_CompanyCode` | [0..1] |
| `_PartnerSegment` | `I_Segment` | [0..1] |
| `_AccountingDocumentCategory` | `I_AccountingDocumentCategory` | [0..1] |
| `_PostingKey` | `I_PostingKey` | [0..1] |
| `_SubLedgerAccLineItemType` | `I_SubLedgerAccLineItemType` | [0..1] |
| `_User` | `I_User` | [0..1] |
| `_EliminationProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_ControllingObject` | `I_ControllingObject` | [0..1] |
| `_GLAccountType` | `I_GLAccountType` | [0..1] |
| `_OffsettingAccountType` | `I_FinancialAccountType` | [0..1] |
| `_AlternativeGLAccount` | `I_GLAccountInChartOfAccounts` | [0..1] |
| `_OffsettingAccount` | `I_GLAccountInChartOfAccounts` | [0..1] |
| `_OffsettingAccountWithBP` | `I_OffsettingAccount` | [0..1] |
| `_OffsettingChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_CountryChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_PurchasingDocument` | `I_PurchasingDocument` | [0..1] |
| `_PurchasingDocumentItem` | `I_PurchasingDocumentItem` | [0..1] |
| `_SpecialGLCode` | `I_SpecialGLCode` | [0..1] |
| `_TaxCode` | `I_TaxCode` | [0..*] |
| `_HouseBank` | `I_Housebank` | [0..1] |
| `_ClearingAccountingDocument` | `I_AccountingDocument` | [1..1] |
| `_ClearingJrnlEntryFiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_ClearingJournalEntry` | `I_JournalEntry` | [0..1] |
| `_MasterFixedAsset` | `I_MasterFixedAsset` | [0..1] |
| `_GroupMasterFixedAsset` | `I_MasterFixedAsset` | [0..1] |
| `_FixedAsset` | `I_FixedAsset` | [0..1] |
| `_GroupFixedAsset` | `I_FixedAsset` | [0..1] |
| `_BusinessProcess` | `I_BusinessProcess` | [0..1] |
| `_PartnerCostCtrActivityType` | `I_CostCenterActivityType` | [0..*] |
| `_CurrentPartnerCostCtrActyType` | `I_CostCenterActivityType` | [0..1] |
| `_PartnerOrder` | `I_InternalOrder` | [0..1] |
| `_PartnerOrder_2` | `I_Order` | [0..1] |
| `_PartnerOrderCategory` | `I_OrderCategory` | [0..1] |
| `_PartnerSalesDocument` | `I_SalesDocument` | [0..1] |
| `_PartnerSalesDocumentItem` | `I_SalesDocumentItem` | [0..1] |
| `_PartnerBusinessProcess` | `I_BusinessProcess` | [0..1] |
| `_BillingDocumentType` | `I_BillingDocumentType` | [0..1] |
| `_SalesOrganization` | `I_SalesOrganization` | [0..1] |
| `_DistributionChannel` | `I_DistributionChannel` | [0..1] |
| `_Division` | `I_Division` | [0..1] |
| `_SoldMaterial` | `I_Material` | [0..1] |
| `_SoldProduct` | `I_Product` | [0..1] |
| `_Fund` | `I_Fund` | [0..1] |
| `_PartnerFund` | `I_Fund` | [0..1] |
| `_FundsCenter` | `I_FundsCenter` | [0..*] |
| `_InventorySpecialStockValnType` | `I_InventoryValuationType` | [0..1] |
| `_InventorySpclStockValnType` | `I_InvtrySpecialStockValnType` | [0..1] |
| `_InventorySpecialStockType` | `I_InventorySpecialStockType` | [0..1] |
| `_InventorySpclStkSalesDocument` | `I_SalesDocument` | [0..1] |
| `_InventorySpclStkSalesDocItm` | `I_SalesDocumentItem` | [0..1] |
| `_InventorySpecialStockSupplier` | `I_Supplier` | [0..1] |
| `_InventoryValuationType` | `I_InventoryValuationType` | [0..1] |
| `_OriginSenderObject` | `I_ControllingObject` | [0..1] |
| `_ControllingObjectClass` | `I_ControllingObjectClass` | [0..1] |
| `_PartnerCompany` | `I_Partnercompany` | [0..1] |
| `_PartnerControllingObjectClass` | `I_ControllingObjectClass` | [0..1] |
| `_OriginCostCenter` | `I_CostCenter` | [0..*] |
| `_OriginProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_CostCtrActivityType` | `I_CostCenterActivityType` | [0..*] |
| `_CurrentCostCtrActyType` | `I_CostCenterActivityType` | [0..1] |
| `_OriginCostCtrActivityType` | `I_CostCenterActivityType` | [0..*] |
| `_OrderCategory` | `I_OrderCategory` | [0..1] |
| `_CustomerSupplierCountry` | `I_Country` | [0..1] |
| `_CustomerSupplierIndustryText` | `I_SupplierIndustryText` | [0..*] |
| `_SalesDistrict` | `I_SalesDistrict` | [0..1] |
| `_BillToParty` | `I_Customer` | [0..1] |
| `_ShipToParty` | `I_Customer` | [0..1] |
| `_MovementCategory` | `I_MovementCategory` | [0..1] |
| `_AssetTransactionType` | `I_AssetTransactionType` | [0..1] |
| `_BudgetPeriod` | `I_BudgetPeriod` | [0..1] |
| `_CostOriginGroup` | `I_CostOriginGroup` | [0..*] |
| `_FinancialManagementArea` | `I_FinancialManagementArea` | [0..1] |
| `_HouseBankAccount` | `I_HouseBankAccount` | [0..1] |
| `_LogicalSystem` | `I_LogicalSystem` | [0..1] |
| `_OperatingConcern` | `I_OperatingConcern` | [0..1] |
| `_ProjectNetwork` | `I_ProjectNetwork` | [0..1] |
| `_PurReqValuationArea` | `I_Purreqvaluationarea` | [0..1] |
| `_LedgerCompanyCodeCrcyRoles` | `I_LedgerCompanyCodeCrcyRoles` | [0..1] |
| `_WorkCenter` | `I_WorkCenter` | [0..1] |
| `_BillableControl` | `I_BillableControl` | [0..1] |
| `_ConditionContract` | `I_ConditionContract` | [0..1] |
| `_MaintenanceOrderSubOperation` | `I_MaintenanceOrderSubOperation` | [0..1] |
| `_Equipment` | `I_Equipment` | [0..1] |
| `_FunctionalLocation` | `I_FunctionalLocation` | [0..1] |
| `_Assembly` | `I_Product` | [0..1] |
| `_MaintenanceActivityType` | `I_MaintenanceActivityType` | [0..1] |
| `_MaintOrdPlngDegreeCode` | `I_MaintOrdPlngDegreeCode` | [0..1] |
| `_PMNotificationPriorityType` | `I_PMNotificationPriorityType` | [0..1] |
| `_PMNotificationPriority` | `I_PMNotificationPriority` | [0..1] |
| `_SuperiorOrder` | `I_LogisticsOrder` | [0..1] |
| `_ServiceDocumentType` | `I_ServiceDocumentType` | [0..1] |
| `_ServiceDocument` | `I_SrvcDocByDocumentType` | [0..1] |
| `_ServiceDocumentItem` | `I_SrvcDocItemByDocumentType` | [0..1] |
| `_PartnerServiceDocumentType` | `I_ServiceDocumentType` | [0..1] |
| `_PartnerServiceDocument` | `I_SrvcDocByDocumentType` | [0..1] |
| `_PartnerServiceDocumentItem` | `I_SrvcDocItemByDocumentType` | [0..1] |
| `_ServiceContractType` | `I_ServiceDocumentType` | [0..1] |
| `_ServiceContract` | `I_SrvcDocByDocumentType` | [0..1] |
| `_ServiceContractItem` | `I_SrvcDocItemByDocumentType` | [0..1] |
| `_TimeSheetOvertimeCat` | `I_TimeSheetOvertimeCat` | [0..1] |
| `_AccrualObjectType` | `I_AccrualObjectType` | [0..1] |
| `_AccrualObject` | `I_AccrualObject` | [0..1] |
| `_AccrualSubobject` | `I_AccrualSubObject` | [0..1] |
| `_AccrualItemType` | `I_AccrualItemType` | [0..1] |
| `_CreditRiskClass` | `I_CreditRiskClass` | [0..1] |
| `_FinValuationObjectType` | `I_FinValuationObjectType` | [0..1] |
| `_SemTagGLAccount` | `I_SemTagGLAccount` | [0..*] |
| `_SponsoredClass` | `I_SponsoredClassCore` | [0..1] |
| `_SponsoredProgram` | `I_SponsoredProgramCore` | [0..1] |
| `_OrganizationalChange` | `I_OrganizationalChange` | [0..1] |

## Source Code

```abap
@AbapCatalog.entityBuffer.definitionAllowed: false
 //////////////////////////////////////////////////////////////////////////////
// Documentation: This view implements the logic for extension ledgers
// Does NOT include Balance Carry Forward
// Can be used for calculation of change flows or P&L income statements

@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@EndUserText.label: 'Journal Entry Item'
@VDM.viewType: #BASIC
@Analytics.technicalName: 'IFIJOURNALENTIT'
@Environment.sql.passValueForClient: true

@ObjectModel: { representativeKey: 'LedgerGLLineItem',
                usageType: { sizeCategory: #XXL,
                             dataClass:  #MIXED,
                             serviceQuality: #D },
                supportedCapabilities: [#ANALYTICAL_PROVIDER, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE],
                modelingPattern: #ANALYTICAL_CUBE }

@Analytics: { dataCategory: #CUBE,
//            dataExtraction.enabled: true,
              dataExtraction.delta.byElement : { name : 'LastChangeDateTime' }
            }
@AccessControl.authorizationCheck: #CHECK
@AccessControl.personalData.blocking: #REQUIRED
//--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
@AccessControl.privilegedAssociations: ['_AccountingDocumentTypeText','_BudgetPeriodText','_BusinessTransactionTypeText','_BusinessAreaText','_PartnerBusinessAreaText','_BusinessProcessText','_PartnerBusinessProcessText','_ChartOfAccountsText','_CountryChartOfAccountsText','_OffsettingChartOfAccountsText','_PartnerCompanyCodeText','_ControllingAreaText','_CostAnalysisResourceText','_CustomerText','_EquipmentText','_FinancialManagementAreaText','_FinancialAccountTypeText','_OffsettingAccountTypeText','_FixedAssetText','_GroupFixedAssetText','_FunctionalLocationText','_FundText','_PartnerFundText','_AlternativeGLAccountText','_GLAcctInChartOfAccountsText','_HouseBankAccountText','_PartnerOrderText','_PartnerOrderText_2','_LedgerText','_SourceLedgerText','_MaintenanceActivityTypeText','_GroupMasterFixedAssetText','_MasterFixedAssetText','_OperatingConcernText','_AssemblyText','_ProductText','_SoldProductText','_ProjectInternalIDText','_ProjectNetworkText','_PartnerProjectText','_ProjectText','_PartnerSegmentText','_SegmentText','_InvtrySpclStockSupplierText','_SupplierText','_InvtrySpclStockWBSElmntText','_PartnerWBSElementText','_WBSElementText','_WBSElementInternalIDText','_WorkPackageText','_WorkPackageWorkItemText']
// ]--GENERATED
@AccessControl.auditFilter: #ENABLED

@Metadata.ignorePropagatedAnnotations: true
@Metadata.allowExtensions:true

define view entity I_JournalEntryItem
as select from I_GLAccountLineItemRawData as I_GLAccountLineItemRawData
//    inner join   I_LedgerSourceLedger on I_GLAccountLineItemRawData.SourceLedger = I_LedgerSourceLedger.SourceLedger 
/* changed as it will project source ledger to extension ledgers for company codes where the extension ledger doesn't exist */
     inner join   I_CoCodeLedgerSourceLedger  on  I_GLAccountLineItemRawData.SourceLedger = I_CoCodeLedgerSourceLedger.SourceLedger
                                              and I_GLAccountLineItemRawData.CompanyCode  = I_CoCodeLedgerSourceLedger.CompanyCode

association [0..1] to I_WBSElement                   as _WBSElement                    on  $projection.WBSElement = _WBSElement.WBSElement         // do not use
association [0..1] to I_WBSElement                   as _WBSElementText                on  $projection.WBSElement = _WBSElementText.WBSElement      // do not use
association [0..1] to I_WBSElement                   as _PartnerWBSElement             on  $projection.PartnerWBSElement = _PartnerWBSElement.WBSElement  // do not use
association [0..1] to I_WBSElement                   as _PartnerWBSElementText         on  $projection.PartnerWBSElement = _PartnerWBSElementText.WBSElement  // do not use
association [0..1] to I_WBSElement                   as _InventorySpclStockWBSElement  on  $projection.InventorySpclStockWBSElement = _InventorySpclStockWBSElement.WBSElement  // do not use
association [0..1] to I_WBSElement                   as _InvtrySpclStockWBSElmntText   on  $projection.InventorySpclStockWBSElement = _InvtrySpclStockWBSElmntText.WBSElement  // do not use

association [0..1] to I_WBSElementByInternalKey      as _WBSElementInternalID          on  $projection.WBSElementInternalID = _WBSElementInternalID.WBSElementInternalID   // do not use
association [0..1] to I_WBSElementByInternalKey      as _WBSElementInternalIDText      on  $projection.WBSElementInternalID = _WBSElementInternalIDText.WBSElementInternalID  // do not use
association [0..1] to I_WBSElementByInternalKey      as _InvtrySpclStockWBSElmntIntID  on  $projection.InvtrySpclStockWBSElmntIntID = _InvtrySpclStockWBSElmntIntID.WBSElementInternalID  // do not use

association [0..1] to I_WBSElementBasicData          as _WBSElementBasicData           on  $projection.WBSElementInternalID = _WBSElementBasicData.WBSElementInternalID
association [0..1] to I_WBSElementBasicData          as _WBSElementBasicDataText       on  $projection.WBSElementInternalID = _WBSElementBasicDataText.WBSElementInternalID
association [0..1] to I_WBSElementBasicData          as _PartnerWBSElementBasicData    on  $projection.PartnerWBSElementInternalID = _PartnerWBSElementBasicData.WBSElementInternalID
association [0..1] to I_WBSElementBasicData          as _PartnerWBSElemntBasicDataText on  $projection.PartnerWBSElementInternalID = _PartnerWBSElemntBasicDataText.WBSElementInternalID    // do not use
association [0..1] to I_WBSElementBasicData          as _PartnerWBSElmntBasicDataText  on  $projection.PartnerWBSElementInternalID = _PartnerWBSElmntBasicDataText.WBSElementInternalID
association [0..1] to I_WBSElementBasicData          as _InvtrySpclStockWBSElmntBD     on  $projection.InvtrySpclStockWBSElmntIntID = _InvtrySpclStockWBSElmntBD.WBSElementInternalID       // do not use
association [0..1] to I_WBSElementBasicData          as _InvtrySpclStkWBSElmntBscData  on  $projection.InvtrySpclStockWBSElmntIntID = _InvtrySpclStkWBSElmntBscData.WBSElementInternalID
association [0..1] to I_WBSElementBasicData          as _InvtrySpclStkWBSElmntBscDataT on  $projection.InvtrySpclStockWBSElmntIntID = _InvtrySpclStkWBSElmntBscDataT.WBSElementInternalID

association [0..1] to I_Project                      as _Project                       on  $projection.Project = _Project.Project         // do not use
association [0..1] to I_Project                      as _ProjectText                   on  $projection.Project = _ProjectText.Project      // do not use
association [0..1] to I_Project                      as _PartnerProject                on  $projection.PartnerProject = _PartnerProject.Project  // do not use
association [0..1] to I_Project                      as _PartnerProjectText            on  $projection.PartnerProject = _PartnerProjectText.Project   // do not use

association [0..1] to I_ProjectByInternalKey         as _ProjectInternalID             on  $projection.ProjectInternalID = _ProjectInternalID.ProjectInternalID   // do not use
association [0..1] to I_ProjectByInternalKey         as _ProjectInternalIDText         on  $projection.ProjectInternalID = _ProjectInternalIDText.ProjectInternalID   // do not use

association [0..1] to I_ProjectBasicData             as _ProjectBasicData              on  $projection.ProjectInternalID = _ProjectBasicData.ProjectInternalID
association [0..1] to I_ProjectBasicData             as _ProjectBasicDataText          on  $projection.ProjectInternalID = _ProjectBasicDataText.ProjectInternalID
association [0..1] to I_ProjectBasicData             as _PartnerProjectBasicData       on  $projection.PartnerProjectInternalID = _PartnerProjectBasicData.ProjectInternalID
association [0..1] to I_ProjectBasicData             as _PartnerProjectBasicDataText   on  $projection.PartnerProjectInternalID = _PartnerProjectBasicDataText.ProjectInternalID

  //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
  association [0..*] to I_AccountingDocumentTypeText   as _AccountingDocumentTypeText    on  $projection.AccountingDocumentType = _AccountingDocumentTypeText.AccountingDocumentType
  association [0..*] to I_BudgetPeriodText             as _BudgetPeriodText              on  $projection.BudgetPeriod = _BudgetPeriodText.BudgetPeriod
  association [0..*] to I_BusTransactionTypeText       as _BusinessTransactionTypeText   on  $projection.BusinessTransactionType = _BusinessTransactionTypeText.BusinessTransactionType
  association [0..*] to I_BusinessAreaText             as _BusinessAreaText              on  $projection.BusinessArea = _BusinessAreaText.BusinessArea
  association [0..*] to I_BusinessAreaText             as _PartnerBusinessAreaText       on  $projection.PartnerBusinessArea = _PartnerBusinessAreaText.BusinessArea
  association [0..*] to I_BusinessProcessText          as _BusinessProcessText           on  $projection.ControllingArea = _BusinessProcessText.ControllingArea
                                                                                         and $projection.BusinessProcess = _BusinessProcessText.BusinessProcess
  association [0..*] to I_BusinessProcessText          as _PartnerBusinessProcessText    on  $projection.ControllingArea        = _PartnerBusinessProcessText.ControllingArea
                                                                                         and $projection.PartnerBusinessProcess = _PartnerBusinessProcessText.BusinessProcess
  association [0..*] to I_ChartOfAccountsText          as _ChartOfAccountsText           on  $projection.ChartOfAccounts = _ChartOfAccountsText.ChartOfAccounts
  association [0..*] to I_ChartOfAccountsText          as _CountryChartOfAccountsText    on  $projection.CountryChartOfAccounts = _CountryChartOfAccountsText.ChartOfAccounts
  association [0..*] to I_ChartOfAccountsText          as _OffsettingChartOfAccountsText on  $projection.OffsettingChartOfAccounts = _OffsettingChartOfAccountsText.ChartOfAccounts
  association [0..1] to I_CompanyCode                  as _PartnerCompanyCodeText        on  $projection.PartnerCompanyCode = _PartnerCompanyCodeText.CompanyCode
  association [0..1] to I_ControllingArea              as _ControllingAreaText           on  $projection.ControllingArea = _ControllingAreaText.ControllingArea
  association [0..*] to I_CostAnalysisResourceText     as _CostAnalysisResourceText      on  $projection.ControllingArea      = _CostAnalysisResourceText.ControllingArea
                                                                                         and $projection.CostAnalysisResource = _CostAnalysisResourceText.CostAnalysisResource
  association [0..1] to I_Customer                     as _CustomerText                  on  $projection.Customer = _CustomerText.Customer
  association [0..*] to I_EquipmentText                as _EquipmentText                 on  $projection.Equipment = _EquipmentText.Equipment
  association [0..*] to I_FinancialManagementAreaText  as _FinancialManagementAreaText   on  $projection.FinancialManagementArea = _FinancialManagementAreaText.FinancialManagementArea
  association [0..*] to I_FinancialAccountTypeText     as _FinancialAccountTypeText      on  $projection.FinancialAccountType = _FinancialAccountTypeText.FinancialAccountType
  association [0..*] to I_FinancialAccountTypeText     as _OffsettingAccountTypeText     on  $projection.OffsettingAccountType = _OffsettingAccountTypeText.FinancialAccountType
  association [0..1] to I_FixedAsset                   as _FixedAssetText                on  $projection.CompanyCode      = _FixedAssetText.CompanyCode
                                                                                         and $projection.MasterFixedAsset = _FixedAssetText.MasterFixedAsset
                                                                                         and $projection.FixedAsset       = _FixedAssetText.FixedAsset
  association [0..1] to I_FixedAsset                   as _GroupFixedAssetText           on  $projection.CompanyCode           = _GroupFixedAssetText.CompanyCode
                                                                                         and $projection.GroupMasterFixedAsset = _GroupFixedAssetText.MasterFixedAsset
                                                                                         and $projection.GroupFixedAsset       = _GroupFixedAssetText.FixedAsset
  association [0..*] to I_FunctionalLocationText       as _FunctionalLocationText        on  $projection.FunctionalLocation = _FunctionalLocationText.FunctionalLocation
  association [0..*] to I_FundText                     as _FundText                      on  $projection.FinancialManagementArea = _FundText.FinancialManagementArea
                                                                                         and $projection.Fund                    = _FundText.Fund
  association [0..*] to I_FundText                     as _PartnerFundText               on  $projection.FinancialManagementArea = _PartnerFundText.FinancialManagementArea
                                                                                         and $projection.PartnerFund             = _PartnerFundText.Fund
  association [0..*] to I_GLAccountText                as _AlternativeGLAccountText      on  $projection.CountryChartOfAccounts = _AlternativeGLAccountText.ChartOfAccounts
                                                                                         and $projection.AlternativeGLAccount   = _AlternativeGLAccountText.GLAccount
  association [0..*] to I_GLAccountText                as _GLAcctInChartOfAccountsText   on  $projection.ChartOfAccounts = _GLAcctInChartOfAccountsText.ChartOfAccounts
                                                                                         and $projection.GLAccount       = _GLAcctInChartOfAccountsText.GLAccount
  association [0..*] to I_HouseBankAccountText         as _HouseBankAccountText          on  $projection.CompanyCode      = _HouseBankAccountText.CompanyCode
                                                                                         and $projection.HouseBank        = _HouseBankAccountText.HouseBank
                                                                                         and $projection.HouseBankAccount = _HouseBankAccountText.HouseBankAccount
  association [0..1] to I_InternalOrder                as _PartnerOrderText              on  $projection.PartnerOrder = _PartnerOrderText.InternalOrder
  association [0..1] to I_Order                        as _PartnerOrderText_2            on  $projection.PartnerOrder_2 = _PartnerOrderText_2.OrderID
  association [0..*] to I_LedgerText                   as _LedgerText                    on  $projection.Ledger = _LedgerText.Ledger
  association [0..*] to I_LedgerText                   as _SourceLedgerText              on  $projection.SourceLedger = _SourceLedgerText.Ledger
  association [0..*] to I_MaintenanceActivityTypeText  as _MaintenanceActivityTypeText   on  $projection.MaintenanceActivityType = _MaintenanceActivityTypeText.MaintenanceActivityType
  association [0..1] to I_MasterFixedAsset             as _GroupMasterFixedAssetText     on  $projection.CompanyCode           = _GroupMasterFixedAssetText.CompanyCode
                                                                                         and $projection.GroupMasterFixedAsset = _GroupMasterFixedAssetText.MasterFixedAsset
  association [0..1] to I_MasterFixedAsset             as _MasterFixedAssetText          on  $projection.CompanyCode      = _MasterFixedAssetText.CompanyCode
                                                                                         and $projection.MasterFixedAsset = _MasterFixedAssetText.MasterFixedAsset
  association [0..*] to I_OperatingConcernText         as _OperatingConcernText          on  $projection.OperatingConcern = _OperatingConcernText.OperatingConcern
  association [0..*] to I_ProductDescription           as _AssemblyText                  on  $projection.Assembly = _AssemblyText.Product
  association [0..*] to I_ProductDescription           as _ProductText                   on  $projection.Product = _ProductText.Product
  association [0..*] to I_ProductDescription           as _SoldProductText               on  $projection.SoldProduct = _SoldProductText.Product
  association [0..1] to I_ProjectNetwork               as _ProjectNetworkText            on  $projection.ProjectNetwork = _ProjectNetworkText.ProjectNetwork
  association [0..*] to I_SegmentText                  as _PartnerSegmentText            on  $projection.PartnerSegment = _PartnerSegmentText.Segment
  association [0..*] to I_SegmentText                  as _SegmentText                   on  $projection.Segment = _SegmentText.Segment
  association [0..1] to I_Supplier                     as _InvtrySpclStockSupplierText   on  $projection.InventorySpecialStockSupplier = _InvtrySpclStockSupplierText.Supplier
  association [0..1] to I_Supplier                     as _SupplierText                  on  $projection.Supplier = _SupplierText.Supplier
  association [0..1] to I_WorkPackage                  as _WorkPackageText               on  $projection.WorkPackage = _WorkPackageText.WorkPackage
  association [0..1] to I_WorkPackageWorkItem          as _WorkPackageWorkItemText       on  $projection.WorkItem    = _WorkPackageWorkItemText.WorkItem
                                                                                         and $projection.WorkPackage = _WorkPackageWorkItemText.WorkPackage

  association [0..*] to I_DebitCreditCodeText          as _DebitCreditCodeText           on  $projection.DebitCreditCode = _DebitCreditCodeText.DebitCreditCode
  association [0..*] to I_FunctionalAreaText           as _FunctionalAreaText            on  $projection.FunctionalArea = _FunctionalAreaText.FunctionalArea

// Do NOT use _ProfitCenterText  (it is wrong) ;;  use _ProfitCenterTxt
  association [0..*] to I_ProfitCenterText             as _ProfitCenterText              on  $projection.ProfitCenter = _ProfitCenterText.ProfitCenter

// Do NOT use _CostCenterText  (it is wrong) ;;  use _CostCenterTxt
  association [0..*] to I_CostCenterText               as _CostCenterText                on  $projection.CostCenter = _CostCenterText.CostCenter

// Do NOT use _GLAccountText  (it is wrong) ;;  use _GLAccountTxt
  association [0..*] to I_GLAccountText                as _GLAccountText                 on  $projection.GLAccount = _GLAccountText.GLAccount

association [0..*] to I_ProfitCenterText             as _ProfitCenterTxt              on  $projection.ControllingArea = _ProfitCenterTxt.ControllingArea
                                                                                      and $projection.ProfitCenter = _ProfitCenterTxt.ProfitCenter

association [0..*] to I_CostCenterText               as _CostCenterTxt                on  $projection.ControllingArea = _CostCenterTxt.ControllingArea
                                                                                      and $projection.CostCenter = _CostCenterTxt.CostCenter

association [0..*] to I_GLAccountText                as _GLAccountTxt                 on  $projection.ChartOfAccounts = _GLAccountTxt.ChartOfAccounts
                                                                                      and $projection.GLAccount = _GLAccountTxt.GLAccount

  association [0..1] to I_CompanyCode                  as _CompanyCodeText               on  $projection.CompanyCode = _CompanyCodeText.CompanyCode

  association [0..1] to I_OffsettingAccount            as _OffsettingAccountText         on  $projection.OffsettingChartOfAccounts = _OffsettingAccountText.ChartOfAccounts
                                                                                         and $projection.OffsettingAccountType     = _OffsettingAccountText.OffsettingAccountType
                                                                                         and $projection.OffsettingAccount         = _OffsettingAccountText.OffsettingAccount
  // ]--GENERATED
  association [0..1] to I_JournalEntry                 as _JournalEntry                  on  $projection.CompanyCode        = _JournalEntry.CompanyCode
                                                                                         and $projection.FiscalYear         = _JournalEntry.FiscalYear
                                                                                         and $projection.AccountingDocument = _JournalEntry.AccountingDocument
  association [1..1] to I_CompanyCode                  as _CompanyCode                   on  $projection.CompanyCode = _CompanyCode.CompanyCode
  association [1..1] to I_FiscalYearVariant            as _FiscalYearVariant             on  $projection.FiscalYearVariant = _FiscalYearVariant.FiscalYearVariant

// begin DO NOT USE these associations. Use Associations ForVariant instead
  association [0..1] to I_FiscalYearForCompanyCode   as _LedgerFiscalYear                on  $projection.LedgerFiscalYear           = _LedgerFiscalYear.FiscalYear
                                                                                         and $projection.CompanyCode                = _LedgerFiscalYear.CompanyCode
  association[0..1] to I_FiscalYearPeriodForCmpnyCode as _FiscalPeriod                   on $projection.LedgerFiscalYear            = _FiscalPeriod.FiscalYear
                                                                                         and $projection.FiscalPeriod               = _FiscalPeriod.FiscalPeriod
                                                                                         and $projection.CompanyCode                = _FiscalPeriod.CompanyCode
  association[0..1] to I_FiscalCalYearPeriodForCoCode as _FiscalYearPeriod               on $projection.FiscalYearPeriod            = _FiscalYearPeriod.FiscalYearPeriod
                                                                                        and $projection.CompanyCode                = _FiscalYearPeriod.CompanyCode
// end

//   Definition of _FiscalYear unchanged. Therefore no ForVariant-View is needed.
  association [0..1] to I_FiscalYearForCompanyCode     as _FiscalYear                    on $projection.FiscalYear             = _FiscalYear.FiscalYear
                                                                                         and $projection.CompanyCode           = _FiscalYear.CompanyCode
  association [0..1] to I_FiscalYearForVariant         as _LedgerFiscalYearForVariant    on  $projection.LedgerFiscalYear  = _LedgerFiscalYearForVariant.FiscalYear
                                                                                         and $projection.FiscalYearVariant = _LedgerFiscalYearForVariant.FiscalYearVariant
  association [0..1] to I_FiscalPeriodForVariant       as _FiscalPeriodForVariant        on  $projection.LedgerFiscalYear  = _FiscalPeriodForVariant.FiscalYear
                                                                                         and $projection.FiscalPeriod      = _FiscalPeriodForVariant.FiscalPeriod
                                                                                         and $projection.FiscalYearVariant = _FiscalPeriodForVariant.FiscalYearVariant
  association [0..1] to I_FiscalYearPeriodForVariant   as _FiscalYearPeriodForVariant    on  $projection.FiscalYearPeriod  = _FiscalYearPeriodForVariant.FiscalYearPeriod
                                                                                         and $projection.FiscalYearVariant = _FiscalYearPeriodForVariant.FiscalYearVariant

  association [0..1] to I_CalendarDate                 as _CalendarDate                  on  $projection.PostingDate = _CalendarDate.CalendarDate
  association [0..1] to I_FiscalCalendarDate           as _FiscalCalendarDate            on  $projection.PostingDate       = _FiscalCalendarDate.CalendarDate
                                                                                         and $projection.FiscalYearVariant = _FiscalCalendarDate.FiscalYearVariant
  association [0..1] to I_ControllingArea              as _ControllingArea               on  $projection.ControllingArea = _ControllingArea.ControllingArea

  association [0..1] to I_Currency                     as _BalanceTransactionCurrency    on  $projection.BalanceTransactionCurrency = _BalanceTransactionCurrency.Currency
  association [0..1] to I_Currency                     as _TransactionCurrency           on  $projection.TransactionCurrency = _TransactionCurrency.Currency
  association [1..1] to I_Currency                     as _CompanyCodeCurrency           on  $projection.CompanyCodeCurrency = _CompanyCodeCurrency.Currency
  association [0..1] to I_Currency                     as _GlobalCurrency                on  $projection.GlobalCurrency = _GlobalCurrency.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency1          on  $projection.FreeDefinedCurrency1 = _FreeDefinedCurrency1.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency2          on  $projection.FreeDefinedCurrency2 = _FreeDefinedCurrency2.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency3          on  $projection.FreeDefinedCurrency3 = _FreeDefinedCurrency3.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency4          on  $projection.FreeDefinedCurrency4 = _FreeDefinedCurrency4.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency5          on  $projection.FreeDefinedCurrency5 = _FreeDefinedCurrency5.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency6          on  $projection.FreeDefinedCurrency6 = _FreeDefinedCurrency6.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency7          on  $projection.FreeDefinedCurrency7 = _FreeDefinedCurrency7.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency8          on  $projection.FreeDefinedCurrency8 = _FreeDefinedCurrency8.Currency

  association [0..1] to I_UnitOfMeasure                as _BaseUnit                      on  $projection.BaseUnit = _BaseUnit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure                as _CostSourceUnit                on  $projection.CostSourceUnit = _CostSourceUnit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure                as _AdditionalQuantity1Unit       on  $projection.AdditionalQuantity1Unit = _AdditionalQuantity1Unit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure                as _AdditionalQuantity2Unit       on  $projection.AdditionalQuantity2Unit = _AdditionalQuantity2Unit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure                as _AdditionalQuantity3Unit       on  $projection.AdditionalQuantity3Unit = _AdditionalQuantity3Unit.UnitOfMeasure

  association [0..1] to I_Segment                      as _Segment                       on  $projection.Segment = _Segment.Segment
  association [0..*] to I_ProfitCenter                 as _ProfitCenter                  on  $projection.ControllingArea = _ProfitCenter.ControllingArea
                                                                                         and $projection.ProfitCenter    = _ProfitCenter.ProfitCenter
  association [0..1] to I_ProfitCenter                 as _CurrentProfitCenter           on  $projection.ControllingArea            = _CurrentProfitCenter.ControllingArea
                                                                                         and $projection.ProfitCenter               = _CurrentProfitCenter.ProfitCenter
                                                                                         and _CurrentProfitCenter.ValidityStartDate <= $session.system_date
                                                                                         and _CurrentProfitCenter.ValidityEndDate   >= $session.system_date
  association [0..*] to I_CostCenter                   as _CostCenter                    on  $projection.ControllingArea = _CostCenter.ControllingArea
                                                                                         and $projection.CostCenter      = _CostCenter.CostCenter
  association [0..1] to I_CostCenter                   as _CurrentCostCenter             on  $projection.ControllingArea          = _CurrentCostCenter.ControllingArea
                                                                                         and $projection.CostCenter               = _CurrentCostCenter.CostCenter
                                                                                         and _CurrentCostCenter.ValidityStartDate <= $session.system_date
                                                                                         and _CurrentCostCenter.ValidityEndDate   >= $session.system_date
  association [0..1] to I_BusinessArea                 as _BusinessArea                  on  $projection.BusinessArea = _BusinessArea.BusinessArea
  association [0..1] to I_FunctionalArea               as _FunctionalArea                on  $projection.FunctionalArea = _FunctionalArea.FunctionalArea

  association [0..1] to I_GLAccountInChartOfAccounts   as _GLAccountInChartOfAccounts    on  $projection.ChartOfAccounts = _GLAccountInChartOfAccounts.ChartOfAccounts
                                                                                         and $projection.GLAccount       = _GLAccountInChartOfAccounts.GLAccount
  association [0..1] to I_GLAccountInCompanyCode       as _GLAccountInCompanyCode        on  $projection.CompanyCode = _GLAccountInCompanyCode.CompanyCode
                                                                                         and $projection.GLAccount   = _GLAccountInCompanyCode.GLAccount
  association [0..1] to I_ChartOfAccounts              as _ChartOfAccounts               on  $projection.ChartOfAccounts = _ChartOfAccounts.ChartOfAccounts

  association [0..1] to I_AccountingDocumentType       as _AccountingDocumentType        on  $projection.AccountingDocumentType = _AccountingDocumentType.AccountingDocumentType
  association [0..1] to I_FinancialAccountType         as _FinancialAccountType          on  $projection.FinancialAccountType = _FinancialAccountType.FinancialAccountType
  association [0..1] to I_DebitCreditCode              as _DebitCreditCode               on  $projection.DebitCreditCode = _DebitCreditCode.DebitCreditCode

  association [0..1] to I_Material                     as _Material                      on  $projection.Material = _Material.Material //do not use any longer, use _Product
  association [0..1] to I_Product                      as _Product                       on  $projection.Product = _Product.Product
  association [0..1] to I_Plant                        as _Plant                         on  $projection.Plant = _Plant.Plant

  association [0..1] to I_WorkPackageWorkItem          as _WorkPackageWorkItem           on  $projection.WorkItem    = _WorkPackageWorkItem.WorkItem
                                                                                         and $projection.WorkPackage = _WorkPackageWorkItem.WorkPackage
  association [0..1] to I_WorkPackage                  as _WorkPackage                   on  $projection.WorkPackage = _WorkPackage.WorkPackage

  association [1..1] to I_Ledger                       as _Ledger                        on  $projection.Ledger = _Ledger.Ledger
  association [0..1] to I_Ledger                       as _SourceLedger                  on  $projection.SourceLedger = _SourceLedger.Ledger

  association [0..1] to I_Customer                     as _Customer                      on  $projection.Customer = _Customer.Customer
  association [0..1] to I_CustomerGroup                as _CustomerGroup                 on  $projection.CustomerGroup = _CustomerGroup.CustomerGroup

  association [0..1] to I_Supplier                     as _Supplier                      on  $projection.Supplier = _Supplier.Supplier

  association [0..1] to I_MaterialGroup                as _MaterialGroup                 on  $projection.MaterialGroup = _MaterialGroup.MaterialGroup       //do not use any longer, use _SoldProductGroup_2
  association [0..1] to I_ProductGroup                 as _SoldProductGroup              on  $projection.SoldProductGroup = _SoldProductGroup.MaterialGroup //do not use any longer, use _SoldProductGroup_2
  association [0..1] to I_ProductGroup_2               as _SoldProductGroup_2             on  $projection.SoldProductGroup = _SoldProductGroup_2.ProductGroup

  association [0..1] to I_ProductGroup                 as _ProductGroup                  on  $projection.ProductGroup = _ProductGroup.MaterialGroup         //do not use any longer, use _ProductGroup_2
  association [0..1] to I_ProductGroup_2               as _ProductGroup_2                 on  $projection.ProductGroup = _ProductGroup_2.ProductGroup

  association [0..1] to I_SalesOrder                   as _SalesOrder                    on  $projection.SalesOrder = _SalesOrder.SalesOrder
  association [0..1] to I_SalesOrderItem               as _SalesOrderItem                on  $projection.SalesOrder     = _SalesOrderItem.SalesOrder
                                                                                         and $projection.SalesOrderItem = _SalesOrderItem.SalesOrderItem
  association [0..1] to I_SalesDocument                as _SalesDocument                 on  $projection.SalesDocument = _SalesDocument.SalesDocument
  association [0..1] to I_SalesDocumentItem            as _SalesDocumentItem             on  $projection.SalesDocument     = _SalesDocumentItem.SalesDocument
                                                                                         and $projection.SalesDocumentItem = _SalesDocumentItem.SalesDocumentItem
  // association[0..1] to I_Order                        as _Order                      on $projection.OrderID                         = _Order.OrderID
  association [0..1] to I_InternalOrder                as _InternalOrder                 on  $projection.OrderID = _InternalOrder.InternalOrder
  association [0..1] to I_Order                        as _Order                         on  $projection.OrderID = _Order.OrderID
  association [0..*] to I_CostAnalysisResource         as _CostAnalysisResource          on  $projection.ControllingArea      = _CostAnalysisResource.ControllingArea
                                                                                         and $projection.CostAnalysisResource = _CostAnalysisResource.CostAnalysisResource
  association [0..1] to I_Employment                   as _Employment                    on  $projection.PersonnelNumber = _Employment.EmploymentInternalID
  //                    _EmployeeInternalID is unique                                    and $projection.PostingDate                >= _Employment.StartDate
  //                                                                                     and $projection.PostingDate                <= _Employment.EndDate

  association [0..1] to I_PersonWorkAgreement_1        as _PersonWorkAgreement_1         on  $projection.PersonnelNumber    = _PersonWorkAgreement_1.PersonWorkAgreement

  association [0..1] to I_FinancialTransactionType     as _FinancialTransactionType      on  $projection.FinancialTransactionType = _FinancialTransactionType.FinancialTransactionType
  association [0..1] to I_BusinessTransactionType      as _BusinessTransactionType       on  $projection.BusinessTransactionType = _BusinessTransactionType.BusinessTransactionType

  association [0..1] to I_ReferenceDocumentType        as _ReferenceDocumentType         on  $projection.ReferenceDocumentType = _ReferenceDocumentType.ReferenceDocumentType
  association [0..1] to I_ReferenceDocumentType        as _PredecessorReferenceDocType   on  $projection.PredecessorReferenceDocType = _PredecessorReferenceDocType.ReferenceDocumentType

  association [0..*] to I_CostCenter                   as _PartnerCostCenter             on  $projection.ControllingArea   = _PartnerCostCenter.ControllingArea
                                                                                         and $projection.PartnerCostCenter = _PartnerCostCenter.CostCenter
  association [0..*] to I_ProfitCenter                 as _PartnerProfitCenter           on  $projection.ControllingArea     = _PartnerProfitCenter.ControllingArea
                                                                                         and $projection.PartnerProfitCenter = _PartnerProfitCenter.ProfitCenter
  association [0..1] to I_CostCenter                   as _CurrentPartnerCostCenter      on  $projection.ControllingArea                 = _CurrentPartnerCostCenter.ControllingArea
                                                                                         and $projection.PartnerCostCenter               = _CurrentPartnerCostCenter.CostCenter
                                                                                         and _CurrentPartnerCostCenter.ValidityStartDate <= $session.system_date
                                                                                         and _CurrentPartnerCostCenter.ValidityEndDate   >= $session.system_date
  association [0..1] to I_ProfitCenter                 as _CurrentPartnerProfitCenter    on  $projection.ControllingArea                   = _CurrentPartnerProfitCenter.ControllingArea
                                                                                         and $projection.PartnerProfitCenter               = _CurrentPartnerProfitCenter.ProfitCenter
                                                                                         and _CurrentPartnerProfitCenter.ValidityStartDate <= $session.system_date
                                                                                         and _CurrentPartnerProfitCenter.ValidityEndDate   >= $session.system_date
  association [0..1] to I_BusinessArea                 as _PartnerBusinessArea           on  $projection.PartnerBusinessArea = _PartnerBusinessArea.BusinessArea
  association [0..1] to I_FunctionalArea               as _PartnerFunctionalArea         on  $projection.PartnerFunctionalArea = _PartnerFunctionalArea.FunctionalArea
  association [0..1] to I_CompanyCode                  as _PartnerCompanyCode            on  $projection.PartnerCompanyCode = _PartnerCompanyCode.CompanyCode
  association [0..1] to I_Segment                      as _PartnerSegment                on  $projection.PartnerSegment = _PartnerSegment.Segment

  association [0..1] to I_AccountingDocumentCategory   as _AccountingDocumentCategory    on  $projection.AccountingDocumentCategory = _AccountingDocumentCategory.AccountingDocumentCategory

  association [0..1] to I_PostingKey                   as _PostingKey                    on  $projection.PostingKey = _PostingKey.PostingKey

  association [0..1] to I_SubLedgerAccLineItemType     as _SubLedgerAccLineItemType      on  $projection.SubLedgerAcctLineItemType = _SubLedgerAccLineItemType.SubLedgerAcctLineItemType
  association [0..1] to I_User                         as _User                          on  $projection.AccountingDocCreatedByUser = _User.UserID

  association [0..*] to I_ProfitCenter                 as _EliminationProfitCenter       on  $projection.ControllingArea         = _EliminationProfitCenter.ControllingArea
                                                                                         and $projection.EliminationProfitCenter = _EliminationProfitCenter.ProfitCenter

  association [0..1] to I_ControllingObject            as _ControllingObject             on  $projection.ControllingObject = _ControllingObject.ControllingObject

  association [0..1] to I_GLAccountType                as _GLAccountType                 on  $projection.GLAccountType = _GLAccountType.GLAccountType
  association [0..1] to I_FinancialAccountType         as _OffsettingAccountType         on  $projection.OffsettingAccountType = _OffsettingAccountType.FinancialAccountType
  association [0..1] to I_GLAccountInChartOfAccounts   as _AlternativeGLAccount          on  $projection.CountryChartOfAccounts = _AlternativeGLAccount.ChartOfAccounts
                                                                                         and $projection.AlternativeGLAccount   = _AlternativeGLAccount.GLAccount
  //  association [0..1] to I_GLAccountInChartOfAccounts as _SenderGLAccount               on  $projection.ChartOfAccounts            = _SenderGLAccount.ChartOfAccounts
  //                                                                                       and $projection.SenderGLAccount            = _SenderGLAccount.GLAccount
  // old association kept for compatibility. DO NOT USE
  association [0..1] to I_GLAccountInChartOfAccounts   as _OffsettingAccount             on  $projection.ChartOfAccounts   = _OffsettingAccount.ChartOfAccounts
                                                                                         and $projection.OffsettingAccount = _OffsettingAccount.GLAccount

  association [0..1] to I_OffsettingAccount            as _OffsettingAccountWithBP       on  $projection.OffsettingChartOfAccounts = _OffsettingAccountWithBP.ChartOfAccounts
                                                                                         and $projection.OffsettingAccountType     = _OffsettingAccountWithBP.OffsettingAccountType
                                                                                         and $projection.OffsettingAccount         = _OffsettingAccountWithBP.OffsettingAccount
  association [0..1] to I_ChartOfAccounts              as _OffsettingChartOfAccounts     on  $projection.OffsettingChartOfAccounts = _OffsettingChartOfAccounts.ChartOfAccounts
  association [0..1] to I_ChartOfAccounts              as _CountryChartOfAccounts        on  $projection.CountryChartOfAccounts = _CountryChartOfAccounts.ChartOfAccounts

  association [0..1] to I_PurchasingDocument           as _PurchasingDocument            on  $projection.PurchasingDocument = _PurchasingDocument.PurchasingDocument
  association [0..1] to I_PurchasingDocumentItem       as _PurchasingDocumentItem        on  $projection.PurchasingDocument     = _PurchasingDocumentItem.PurchasingDocument
                                                                                         and $projection.PurchasingDocumentItem = _PurchasingDocumentItem.PurchasingDocumentItem
  association [0..1] to I_SpecialGLCode                as _SpecialGLCode                 on  $projection.SpecialGLCode        = _SpecialGLCode.SpecialGLCode
                                                                                         and $projection.FinancialAccountType = _SpecialGLCode.FinancialAccountType
  association [0..*] to I_TaxCode                      as _TaxCode                       on  $projection.TaxCode = _TaxCode.TaxCode
  //above solution for association to I_TaxCode not supported. TaxCalculationProcedure required as additional key field to make TaxCode unique
  //association[0..1] to I_TaxCode                      as _TaxCode                      on $projection.TaxCode = _TaxCode.TaxCode
  //                                                                                     and $projection.TaxCalculationProcedure = _TaxCode.TaxCalculationProcedure

  association [0..1] to I_Housebank                    as _HouseBank                     on  $projection.CompanyCode = _HouseBank.CompanyCode
                                                                                         and $projection.HouseBank   = _HouseBank.HouseBank

// the following association is wrong and will be deprecated
  association [1..1] to I_AccountingDocument           as _ClearingAccountingDocument    on  $projection.CompanyCode                = _ClearingAccountingDocument.CompanyCode
                                                                                         and $projection.FiscalYear                 = _ClearingAccountingDocument.FiscalYear
                                                                                         and $projection.ClearingAccountingDocument = _ClearingAccountingDocument.AccountingDocument
                                                                                         
  association [0..1] to I_FiscalYearForCompanyCode     as _ClearingJrnlEntryFiscalYear    on $projection.ClearingJournalEntryFiscalYear = _ClearingJrnlEntryFiscalYear.FiscalYear
                                                                                         and $projection.CompanyCode                    = _ClearingJrnlEntryFiscalYear.CompanyCode
  association [0..1] to I_JournalEntry                 as _ClearingJournalEntry          on  $projection.CompanyCode                    = _ClearingJournalEntry.CompanyCode
                                                                                         and $projection.ClearingJournalEntryFiscalYear = _ClearingJournalEntry.FiscalYear
                                                                                         and $projection.ClearingJournalEntry           = _ClearingJournalEntry.AccountingDocument
                                                                                         
  association [0..1] to I_MasterFixedAsset             as _MasterFixedAsset              on  $projection.CompanyCode      = _MasterFixedAsset.CompanyCode
                                                                                         and $projection.MasterFixedAsset = _MasterFixedAsset.MasterFixedAsset
  association [0..1] to I_MasterFixedAsset             as _GroupMasterFixedAsset         on  $projection.CompanyCode           = _GroupMasterFixedAsset.CompanyCode
                                                                                         and $projection.GroupMasterFixedAsset = _GroupMasterFixedAsset.MasterFixedAsset
  association [0..1] to I_FixedAsset                   as _FixedAsset                    on  $projection.CompanyCode      = _FixedAsset.CompanyCode
                                                                                         and $projection.MasterFixedAsset = _FixedAsset.MasterFixedAsset
                                                                                         and $projection.FixedAsset       = _FixedAsset.FixedAsset
  association [0..1] to I_FixedAsset                   as _GroupFixedAsset               on  $projection.CompanyCode           = _GroupFixedAsset.CompanyCode
                                                                                         and $projection.GroupMasterFixedAsset = _GroupFixedAsset.MasterFixedAsset
                                                                                         and $projection.GroupFixedAsset       = _GroupFixedAsset.FixedAsset
  association [0..1] to I_BusinessProcess              as _BusinessProcess               on  $projection.ControllingArea = _BusinessProcess.ControllingArea
                                                                                         and $projection.BusinessProcess = _BusinessProcess.BusinessProcess
  //association[0..1] to I_ControllingObject            as _CostObject                    on $projection.CostObject                     = _CostObject.ControllingObject
  association [0..*] to I_CostCenterActivityType       as _PartnerCostCtrActivityType    on  $projection.ControllingArea            = _PartnerCostCtrActivityType.ControllingArea
                                                                                         and $projection.PartnerCostCtrActivityType = _PartnerCostCtrActivityType.CostCtrActivityType
  association [0..1] to I_CostCenterActivityType       as _CurrentPartnerCostCtrActyType on  $projection.ControllingArea                      = _CurrentPartnerCostCtrActyType.ControllingArea
                                                                                         and $projection.PartnerCostCtrActivityType           = _CurrentPartnerCostCtrActyType.CostCtrActivityType
                                                                                         and _CurrentPartnerCostCtrActyType.ValidityStartDate <= $session.system_date
                                                                                         and _CurrentPartnerCostCtrActyType.ValidityEndDate   >= $session.system_date
  association [0..1] to I_InternalOrder                as _PartnerOrder                  on  $projection.PartnerOrder = _PartnerOrder.InternalOrder
  association [0..1] to I_Order                        as _PartnerOrder_2                on  $projection.PartnerOrder_2 = _PartnerOrder_2.OrderID  
  association [0..1] to I_OrderCategory                as _PartnerOrderCategory          on  $projection.PartnerOrderCategory = _PartnerOrderCategory.OrderCategory
  association [0..1] to I_SalesDocument                as _PartnerSalesDocument          on  $projection.PartnerSalesDocument = _PartnerSalesDocument.SalesDocument
  association [0..1] to I_SalesDocumentItem            as _PartnerSalesDocumentItem      on  $projection.PartnerSalesDocument     = _PartnerSalesDocumentItem.SalesDocument
                                                                                         and $projection.PartnerSalesDocumentItem = _PartnerSalesDocumentItem.SalesDocumentItem
  association [0..1] to I_BusinessProcess              as _PartnerBusinessProcess        on  $projection.ControllingArea        = _PartnerBusinessProcess.ControllingArea
                                                                                         and $projection.PartnerBusinessProcess = _PartnerBusinessProcess.BusinessProcess

  association [0..1] to I_BillingDocumentType          as _BillingDocumentType           on  $projection.BillingDocumentType = _BillingDocumentType.BillingDocumentType

  association [0..1] to I_SalesOrganization            as _SalesOrganization             on  $projection.SalesOrganization = _SalesOrganization.SalesOrganization
  association [0..1] to I_DistributionChannel          as _DistributionChannel           on  $projection.DistributionChannel = _DistributionChannel.DistributionChannel
  association [0..1] to I_Division                     as _Division                      on  $projection.OrganizationDivision = _Division.Division
  association [0..1] to I_Material                     as _SoldMaterial                  on  $projection.SoldMaterial = _SoldMaterial.Material //do not use any longer, use _SoldProduct
  association [0..1] to I_Product                      as _SoldProduct                   on  $projection.SoldProduct = _SoldProduct.Product

  association [0..1] to I_Fund                         as _Fund                          on  $projection.FinancialManagementArea = _Fund.FinancialManagementArea
                                                                                         and $projection.Fund                    = _Fund.Fund
  association [0..1] to I_Fund                         as _PartnerFund                   on  $projection.FinancialManagementArea = _PartnerFund.FinancialManagementArea
                                                                                         and $projection.PartnerFund             = _PartnerFund.Fund
  association [0..*] to I_FundsCenter                  as _FundsCenter                   on  $projection.FinancialManagementArea = _FundsCenter.FinancialManagementArea
                                                                                         and $projection.FundsCenter             = _FundsCenter.FundsCenter

association [0..1] to I_InventoryValuationType       as _InventorySpecialStockValnType on  $projection.InventorySpecialStockValnType = _InventorySpecialStockValnType.InventoryValuationType
association [0..1] to I_InvtrySpecialStockValnType   as _InventorySpclStockValnType    on  $projection.InvtrySpecialStockValnType_2  = _InventorySpclStockValnType.InventorySpecialStockValnType
association [0..1] to I_InventorySpecialStockType    as _InventorySpecialStockType     on  $projection.InventorySpecialStockType     = _InventorySpecialStockType.InventorySpecialStockType

  association [0..1] to I_SalesDocument                as _InventorySpclStkSalesDocument on  $projection.InventorySpclStkSalesDocument = _InventorySpclStkSalesDocument.SalesDocument

  association [0..1] to I_SalesDocumentItem            as _InventorySpclStkSalesDocItm   on  $projection.InventorySpclStkSalesDocument = _InventorySpclStkSalesDocItm.SalesDocument
                                                                                         and $projection.InventorySpclStkSalesDocItm   = _InventorySpclStkSalesDocItm.SalesDocumentItem

  association [0..1] to I_Supplier                     as _InventorySpecialStockSupplier on  $projection.InventorySpecialStockSupplier = _InventorySpecialStockSupplier.Supplier

  association [0..1] to I_InventoryValuationType       as _InventoryValuationType        on  $projection.InventoryValuationType = _InventoryValuationType.InventoryValuationType


  association [0..1] to I_ControllingObject            as _OriginSenderObject            on  $projection.OriginSenderObject = _OriginSenderObject.ControllingObject

  association [0..1] to I_ControllingObjectClass       as _ControllingObjectClass        on  $projection.ControllingObjectClass = _ControllingObjectClass.ControllingObjectClass

  association [0..1] to I_Partnercompany               as _PartnerCompany                on  $projection.PartnerCompany = _PartnerCompany.PartnerCompany

  association [0..1] to I_ControllingObjectClass       as _PartnerControllingObjectClass on  $projection.PartnerControllingObjectClass = _PartnerControllingObjectClass.ControllingObjectClass

  association [0..*] to I_CostCenter                   as _OriginCostCenter              on  $projection.ControllingArea  = _OriginCostCenter.ControllingArea
                                                                                         and $projection.OriginCostCenter = _OriginCostCenter.CostCenter
  association [0..*] to I_ProfitCenter                 as _OriginProfitCenter            on  $projection.ControllingArea    = _OriginProfitCenter.ControllingArea
                                                                                         and $projection.OriginProfitCenter = _OriginProfitCenter.ProfitCenter

  association [0..*] to I_CostCenterActivityType       as _CostCtrActivityType           on  $projection.ControllingArea     = _CostCtrActivityType.ControllingArea
                                                                                         and $projection.CostCtrActivityType = _CostCtrActivityType.CostCtrActivityType
  association [0..1] to I_CostCenterActivityType       as _CurrentCostCtrActyType        on  $projection.ControllingArea               = _CurrentCostCtrActyType.ControllingArea
                                                                                         and $projection.CostCtrActivityType           = _CurrentCostCtrActyType.CostCtrActivityType
                                                                                         and _CurrentCostCtrActyType.ValidityStartDate <= $session.system_date
                                                                                         and _CurrentCostCtrActyType.ValidityEndDate   >= $session.system_date
  association [0..*] to I_CostCenterActivityType       as _OriginCostCtrActivityType     on  $projection.ControllingArea           = _OriginCostCtrActivityType.ControllingArea
                                                                                         and $projection.OriginCostCtrActivityType = _OriginCostCtrActivityType.CostCtrActivityType

  association [0..1] to I_OrderCategory                as _OrderCategory                 on  $projection.OrderCategory = _OrderCategory.OrderCategory
  association [0..1] to I_Country                      as _CustomerSupplierCountry       on  $projection.CustomerSupplierCountry = _CustomerSupplierCountry.Country
  association [0..*] to I_SupplierIndustryText         as _CustomerSupplierIndustryText  on  $projection.CustomerSupplierIndustry = _CustomerSupplierIndustryText.SupplierIndustry
  association [0..1] to I_SalesDistrict                as _SalesDistrict                 on  $projection.SalesDistrict = _SalesDistrict.SalesDistrict
  association [0..1] to I_Customer                     as _BillToParty                   on  $projection.BillToParty = _BillToParty.Customer
  association [0..1] to I_Customer                     as _ShipToParty                   on  $projection.ShipToParty = _ShipToParty.Customer
  //association[0..1] to I_NetworkActivity             as _RelatedNetworkActivity         on  $projection.ProjectNetwork                =  _RelatedNetworkActivity.ProjectNetwork
  //                                                                                      and $projection.RelatedNetworkActivity        =  _RelatedNetworkActivity.NetworkActivity

  //association[0..1] to I_NetworkActivity             as _PartnerProjectNetworkActivity  on  $projection.PartnerProjectNetwork         =  _PartnerProjectNetworkActivity.ProjectNetwork
  //                                                                                      and $projection.PartnerProjectNetworkActivity =  _PartnerProjectNetworkActivity.NetworkActivity

  association [0..1] to I_MovementCategory             as _MovementCategory              on  $projection.AssetAcctTransClassfctn = _MovementCategory.AssetAcctTransClassfctn
  association [0..1] to I_AssetTransactionType         as _AssetTransactionType          on  $projection.AssetTransactionType = _AssetTransactionType.AssetTransactionType

  association [0..1] to I_BudgetPeriod                 as _BudgetPeriod                  on  $projection.BudgetPeriod = _BudgetPeriod.BudgetPeriod

  association [0..*] to I_CostOriginGroup              as _CostOriginGroup               on  $projection.ControllingArea = _CostOriginGroup.ControllingArea
                                                                                         and
                                                                                             // not contained in view                                                                  $projection.CostOriginType                = _CostOriginGroup.CostOriginType and
                                                                                             $projection.CostOriginGroup = _CostOriginGroup.CostOriginGroup

  association [0..1] to I_FinancialManagementArea      as _FinancialManagementArea       on  $projection.FinancialManagementArea = _FinancialManagementArea.FinancialManagementArea
  //association[0..1] to I_FundedProgram                as _FundedProgram                  on $projection.FinancialManagementArea       = _FundedProgram.FinancialManagementArea and
  //                                                                                          $projection.FundedProgram                 = _FundedProgram.FundedProgram

  association [0..1] to I_HouseBankAccount             as _HouseBankAccount              on  $projection.CompanyCode      = _HouseBankAccount.CompanyCode
                                                                                         and $projection.HouseBank        = _HouseBankAccount.HouseBank
                                                                                         and $projection.HouseBankAccount = _HouseBankAccount.HouseBankAccount

  association [0..1] to I_LogicalSystem                as _LogicalSystem                 on  $projection.LogicalSystem = _LogicalSystem.LogicalSystem

  association [0..1] to I_OperatingConcern             as _OperatingConcern              on  $projection.OperatingConcern = _OperatingConcern.OperatingConcern

  association [0..1] to I_ProjectNetwork               as _ProjectNetwork                on  $projection.ProjectNetwork = _ProjectNetwork.ProjectNetwork

  association [0..1] to I_Purreqvaluationarea          as _PurReqValuationArea           on  $projection.ValuationArea = _PurReqValuationArea.ValuationArea

  association [0..1] to I_LedgerCompanyCodeCrcyRoles   as _LedgerCompanyCodeCrcyRoles    on  $projection.CompanyCode = _LedgerCompanyCodeCrcyRoles.CompanyCode
                                                                                         and $projection.Ledger      = _LedgerCompanyCodeCrcyRoles.Ledger

  association [0..1] to I_WorkCenter                   as _WorkCenter                    on  $projection.WorkCenterInternalID = _WorkCenter.WorkCenterInternalID
                                                                                         and _WorkCenter.WorkCenterTypeCode   = 'A'

  association [0..1] to I_BillableControl              as _BillableControl               on  $projection.BillableControl = _BillableControl.BillableControl

  association [0..1] to I_ConditionContract            as _ConditionContract             on  $projection.ConditionContract = _ConditionContract.ConditionContract

  association [0..1] to I_MaintenanceOrderSubOperation as _MaintenanceOrderSubOperation  on  $projection.OrderID           = _MaintenanceOrderSubOperation.MaintenanceOrder
                                                                                         and $projection.OrderOperation    = _MaintenanceOrderSubOperation.MaintenanceOrderOperation
                                                                                         and $projection.OrderSuboperation = _MaintenanceOrderSubOperation.MaintenanceOrderSubOperation

  association [0..1] to I_Equipment                    as _Equipment                     on  $projection.Equipment = _Equipment.Equipment

  association [0..1] to I_FunctionalLocation           as _FunctionalLocation            on  $projection.FunctionalLocation = _FunctionalLocation.FunctionalLocation

  association [0..1] to I_Product                      as _Assembly                      on  $projection.Assembly = _Assembly.Product

  association [0..1] to I_MaintenanceActivityType      as _MaintenanceActivityType       on  $projection.MaintenanceActivityType = _MaintenanceActivityType.MaintenanceActivityType

  association [0..1] to I_MaintOrdPlngDegreeCode       as _MaintOrdPlngDegreeCode        on  $projection.MaintenanceOrderPlanningCode = _MaintOrdPlngDegreeCode.MaintenanceOrderPlanningCode

  association [0..1] to I_PMNotificationPriorityType   as _PMNotificationPriorityType    on  $projection.MaintPriorityType = _PMNotificationPriorityType.MaintPriorityType

  association [0..1] to I_PMNotificationPriority       as _PMNotificationPriority        on  $projection.MaintPriority     = _PMNotificationPriority.MaintPriority
                                                                                         and $projection.MaintPriorityType = _PMNotificationPriority.MaintPriorityType

  association [0..1] to I_LogisticsOrder               as _SuperiorOrder                 on  $projection.SuperiorOrder = _SuperiorOrder.OrderID

  association [0..1] to I_ServiceDocumentType          as _ServiceDocumentType           on  $projection.ServiceDocumentType        = _ServiceDocumentType.ServiceDocumentType

  association [0..1] to I_SrvcDocByDocumentType        as _ServiceDocument               on  $projection.ServiceDocumentType        = _ServiceDocument.ServiceDocumentType
                                                                                         and $projection.ServiceDocument            = _ServiceDocument.ServiceDocument

  association [0..1] to I_SrvcDocItemByDocumentType    as _ServiceDocumentItem           on  $projection.ServiceDocumentType        = _ServiceDocumentItem.ServiceDocumentType
                                                                                         and $projection.ServiceDocument            = _ServiceDocumentItem.ServiceDocument
                                                                                         and $projection.ServiceDocumentItem        = _ServiceDocumentItem.ServiceDocumentItem

  association [0..1] to I_ServiceDocumentType          as _PartnerServiceDocumentType   on  $projection.PartnerServiceDocumentType  = _PartnerServiceDocumentType.ServiceDocumentType

  association [0..1] to I_SrvcDocByDocumentType        as _PartnerServiceDocument        on  $projection.PartnerServiceDocumentType        = _PartnerServiceDocument.ServiceDocumentType
                                                                                         and $projection.PartnerServiceDocument            = _PartnerServiceDocument.ServiceDocument

  association [0..1] to I_SrvcDocItemByDocumentType    as _PartnerServiceDocumentItem    on  $projection.PartnerServiceDocumentType        = _PartnerServiceDocumentItem.ServiceDocumentType
                                                                                         and $projection.PartnerServiceDocument            = _PartnerServiceDocumentItem.ServiceDocument
                                                                                         and $projection.PartnerServiceDocumentItem        = _PartnerServiceDocumentItem.ServiceDocumentItem

  association [0..1] to I_ServiceDocumentType          as _ServiceContractType           on  $projection.ServiceContractType        = _ServiceContractType.ServiceDocumentType

  association [0..1] to I_SrvcDocByDocumentType        as _ServiceContract               on  $projection.ServiceContractType        = _ServiceContract.ServiceDocumentType
                                                                                         and $projection.ServiceContract            = _ServiceContract.ServiceDocument

  association [0..1] to I_SrvcDocItemByDocumentType    as _ServiceContractItem           on  $projection.ServiceContractType        = _ServiceContractItem.ServiceDocumentType
                                                                                         and $projection.ServiceContract            = _ServiceContractItem.ServiceDocument
                                                                                         and $projection.ServiceContractItem        = _ServiceContractItem.ServiceDocumentItem
  association [0..1] to I_TimeSheetOvertimeCat         as _TimeSheetOvertimeCat          on  $projection.TimeSheetOvertimeCategory = _TimeSheetOvertimeCat.TimeSheetOvertimeCategory

  association [0..1] to I_AccrualObjectType          as _AccrualObjectType   on  $projection.AccrualObjectType  = _AccrualObjectType.AccrualObjectType

  association [0..1] to I_AccrualObject              as _AccrualObject       on  $projection.AccrualObjectType  = _AccrualObject.AccrualObjectType
                                                                             and _AccrualObject.AccrualObjectLogicalSystem  = ''
                                                                             and $projection.CompanyCode        = _AccrualObject.CompanyCode
                                                                             and $projection.AccrualObject      = _AccrualObject.AccrualObject

  association [0..1] to I_AccrualSubObject           as _AccrualSubobject    on  $projection.AccrualObjectType  = _AccrualSubobject.AccrualObjectType
                                                                             and _AccrualSubobject.AccrualObjectLogicalSystem  = ''
                                                                             and $projection.CompanyCode        = _AccrualSubobject.CompanyCode
                                                                             and $projection.AccrualObject      = _AccrualSubobject.AccrualObject
                                                                             and $projection.AccrualSubobject   = _AccrualSubobject.AccrualSubobject

  association [0..1] to I_AccrualItemType            as _AccrualItemType     on  $projection.AccrualObjectType  = _AccrualItemType.AccrualObjectType
                                                                             and $projection.AccrualItemType    = _AccrualItemType.AccrualItemType

  association [0..1] to I_CreditRiskClass            as _CreditRiskClass     on  $projection.CreditRiskClass    = _CreditRiskClass.CreditRiskClass

  association [0..1] to I_FinValuationObjectType     as _FinValuationObjectType  on  $projection.FinancialValuationObjectType = _FinValuationObjectType.FinancialValuationObjectType

  association [0..*] to I_SemTagGLAccount            as _SemTagGLAccount      on $projection.GLAccount       = _SemTagGLAccount.GLAccount
                                                                             and $projection.ChartOfAccounts = _SemTagGLAccount.ChartOfAccounts
                                                                             
  association [0..1] to I_SponsoredClassCore         as _SponsoredClass      on  $projection.SponsoredClass  = _SponsoredClass.SponsoredClass   
  
  association [0..1] to I_SponsoredProgramCore       as _SponsoredProgram    on  $projection.SponsoredProgram = _SponsoredProgram.SponsoredProgram                                                                         

  association [0..1] to I_OrganizationalChange        as _OrganizationalChange  on  $projection.OrganizationalChange = _OrganizationalChange.OrganizationalChange

association of exact one to exact one E_JournalEntryItem  as _Extension                  on  $projection.SourceLedger       = _Extension.SourceLedger
                                                                                         and $projection.CompanyCode        = _Extension.CompanyCode
                                                                                         and $projection.FiscalYear         = _Extension.FiscalYear
                                                                                         and $projection.AccountingDocument = _Extension.AccountingDocument
                                                                                         and $projection.LedgerGLLineItem   = _Extension.LedgerGLLineItem

{
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_LedgerStdVH',
                     element: 'Ledger' }
        }]
      @ObjectModel.text.association: '_SourceLedgerText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SourceLedger'
key I_GLAccountLineItemRawData.SourceLedger,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CompanyCodeStdVH',
                     element: 'CompanyCode' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_CompanyCode'
key I_GLAccountLineItemRawData.CompanyCode,
@ObjectModel.foreignKey.association: '_FiscalYear'
//@Semantics.fiscal.year: true
key I_GLAccountLineItemRawData.FiscalYear,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_JournalEntryStdVH',
                     element: 'AccountingDocument' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' },
                              { localElement: 'FiscalYear',
                                element: 'FiscalYear' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_JournalEntry'
key I_GLAccountLineItemRawData.AccountingDocument,
key I_GLAccountLineItemRawData.LedgerGLLineItem,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_LedgerStdVH',
                     element: 'Ledger' }
        }]
      @ObjectModel.text.association: '_LedgerText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Ledger'
key I_CoCodeLedgerSourceLedger.Ledger,

@ObjectModel.foreignKey.association: '_LedgerFiscalYearForVariant'
@Semantics.fiscal.year: true
I_GLAccountLineItemRawData.LedgerFiscalYear,
I_GLAccountLineItemRawData.GLRecordType,
I_GLAccountLineItemRawData.JrnlEntrAltvFYConsecutiveID,

      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ChartOfAccountsStdVH',
                     element: 'ChartOfAccounts' }
        }]
      @ObjectModel.text.association: '_ChartOfAccountsText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ChartOfAccounts'
I_GLAccountLineItemRawData.ChartOfAccounts,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ControllingArea',
                     element: 'ControllingArea' }
        }]
      @ObjectModel.text.association: '_ControllingAreaText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ControllingArea'
I_GLAccountLineItemRawData.ControllingArea,


 ///////////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_00  Unified Journal Entry: Transaction, Currencies, Units
///////////////////////////////////////////////////////////////////////////////
@ObjectModel.foreignKey.association: '_FinancialTransactionType'
I_GLAccountLineItemRawData.FinancialTransactionType,

@ObjectModel.foreignKey.association: '_BusinessTransactionCategory'
I_GLAccountLineItemRawData.BusinessTransactionCategory, 
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_BusTransTypeStdVH',
                     element: 'BusinessTransactionType' }
        }]
@ObjectModel.text.association: '_BusinessTransactionTypeText'
@ObjectModel.foreignKey.association: '_BusinessTransactionType'
I_GLAccountLineItemRawData.BusinessTransactionType,

I_GLAccountLineItemRawData.FinancialClosingStep,

I_GLAccountLineItemRawData.ControllingBusTransacType,
@ObjectModel.foreignKey.association: '_ReferenceDocumentType'
I_GLAccountLineItemRawData.ReferenceDocumentType,
@ObjectModel.foreignKey.association: '_LogicalSystem'
I_GLAccountLineItemRawData.LogicalSystem,
I_GLAccountLineItemRawData.ReferenceDocumentContext,
I_GLAccountLineItemRawData.ReferenceDocument,
I_GLAccountLineItemRawData.ReferenceDocumentItem,
I_GLAccountLineItemRawData.ReferenceDocumentItemGroup,
//SUBTA,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.IsReversal,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.IsReversed,
//XTRUEREV,
//AWTYP_REV,
I_GLAccountLineItemRawData.ReversalReferenceDocumentCntxt,
I_GLAccountLineItemRawData.ReversalReferenceDocument,
//SUBTA_REV,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.IsSettlement,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.IsSettled,
@ObjectModel.foreignKey.association: '_PredecessorReferenceDocType'
I_GLAccountLineItemRawData.PredecessorReferenceDocType,
I_GLAccountLineItemRawData.PredecessorReferenceDocCntxt,
I_GLAccountLineItemRawData.PredecessorReferenceDocument,
I_GLAccountLineItemRawData.PredecessorReferenceDocItem,
//PREC_SUBTA,
I_GLAccountLineItemRawData.PrdcssrJournalEntryCompanyCode,
I_GLAccountLineItemRawData.PrdcssrJournalEntryFiscalYear,
I_GLAccountLineItemRawData.PredecessorJournalEntry,
I_GLAccountLineItemRawData.PredecessorJournalEntryItem,
I_GLAccountLineItemRawData.SourceReferenceDocumentType,
I_GLAccountLineItemRawData.SourceLogicalSystem,
I_GLAccountLineItemRawData.SourceReferenceDocumentCntxt,
I_GLAccountLineItemRawData.SourceReferenceDocument,
I_GLAccountLineItemRawData.SourceReferenceDocumentItem,
I_GLAccountLineItemRawData.SourceReferenceDocSubitem,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.IsCommitment,
I_GLAccountLineItemRawData.JrnlEntryItemObsoleteReason,
@ObjectModel.foreignKey.association: '_OrganizationalChange'
I_GLAccountLineItemRawData.OrganizationalChange,
I_GLAccountLineItemRawData.AccountingNotificationUUID,

      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_GLAcctInChtOfAcctsStdVH',
                     element: 'GLAccount' },
          additionalBinding: [{ localElement: 'ChartOfAccounts',
                                element: 'ChartOfAccounts' }]
        }]
      @ObjectModel.text.association: '_GLAcctInChartOfAccountsText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_GLAccountInChartOfAccounts'
I_GLAccountLineItemRawData.GLAccount,


////////////////////////////////////////////////////////////////////////////////////
// .INCLUDE  ACDOC_SI_GL_ACCAS Unified Journal Entry: G/L additional account assignments
////////////////////////////////////////////////////////////////////////////////////
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostCenterStdVH',
                     element: 'CostCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_CostCenter'
I_GLAccountLineItemRawData.CostCenter,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProfitCenterVH',
                     element: 'ProfitCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ProfitCenter'
I_GLAccountLineItemRawData.ProfitCenter,
@ObjectModel.foreignKey.association: '_FunctionalArea'
I_GLAccountLineItemRawData.FunctionalArea,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_BusinessAreaStdVH',
                     element: 'BusinessArea' }
        }]
      @ObjectModel.text.association: '_BusinessAreaText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_BusinessArea'
I_GLAccountLineItemRawData.BusinessArea,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SegmentStdVH',
                     element: 'Segment' }
        }]
      @ObjectModel.text.association: '_SegmentText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Segment'
I_GLAccountLineItemRawData.Segment,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostCenterStdVH',
                     element: 'CostCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerCostCenter'
I_GLAccountLineItemRawData.PartnerCostCenter,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProfitCenterStdVH',
                     element: 'ProfitCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerProfitCenter'
I_GLAccountLineItemRawData.PartnerProfitCenter,
@ObjectModel.foreignKey.association: '_PartnerFunctionalArea'
I_GLAccountLineItemRawData.PartnerFunctionalArea,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_BusinessAreaStdVH',
                     element: 'BusinessArea' }
        }]
      @ObjectModel.text.association: '_PartnerBusinessAreaText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerBusinessArea'
I_GLAccountLineItemRawData.PartnerBusinessArea,
@ObjectModel.foreignKey.association: '_PartnerCompany'
I_GLAccountLineItemRawData.PartnerCompany,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SegmentStdVH',
                     element: 'Segment' }
        }]
      @ObjectModel.text.association: '_PartnerSegmentText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerSegment'
I_GLAccountLineItemRawData.PartnerSegment,


/////////////////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_VALUE_DATA Unified Journal Entry: Value Fields
/////////////////////////////////////////////////////////////////////////////////////
@ObjectModel.foreignKey.association: '_BalanceTransactionCurrency'
I_GLAccountLineItemRawData.BalanceTransactionCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
I_GLAccountLineItemRawData.AmountInBalanceTransacCrcy,

@ObjectModel.foreignKey.association: '_TransactionCurrency'
I_GLAccountLineItemRawData.TransactionCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
I_GLAccountLineItemRawData.AmountInTransactionCurrency,

@ObjectModel.foreignKey.association: '_CompanyCodeCurrency'
I_GLAccountLineItemRawData.CompanyCodeCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
I_GLAccountLineItemRawData.AmountInCompanyCodeCurrency,


////////////////////////////////////
// NEW
@ObjectModel.foreignKey.association: '_GlobalCurrency'
I_GLAccountLineItemRawData.GlobalCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.AmountInGlobalCurrency,

// Functional Currency
@ObjectModel.foreignKey.association: '_FunctionalCurrency'
I_GLAccountLineItemRawData.FunctionalCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FunctionalCurrency'} }
I_GLAccountLineItemRawData.AmountInFunctionalCurrency,     

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency1'
I_GLAccountLineItemRawData.FreeDefinedCurrency1,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency1'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency1,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency2'
I_GLAccountLineItemRawData.FreeDefinedCurrency2,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency2'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency2,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency3'
I_GLAccountLineItemRawData.FreeDefinedCurrency3,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency3'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency3,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency4'
I_GLAccountLineItemRawData.FreeDefinedCurrency4,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency4'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency4,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency5'
I_GLAccountLineItemRawData.FreeDefinedCurrency5,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency5'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency5,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency6'
I_GLAccountLineItemRawData.FreeDefinedCurrency6,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency6'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency6,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency7'
I_GLAccountLineItemRawData.FreeDefinedCurrency7,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency7'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency7,

@ObjectModel.foreignKey.association: '_FreeDefinedCurrency8'
I_GLAccountLineItemRawData.FreeDefinedCurrency8,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency8'} }
I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency8,
////////////////////////////////////

////////////////////////////////////
// NEW
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.FixedAmountInGlobalCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
I_GLAccountLineItemRawData.FixedAmountInCoCodeCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.GrpValnFixedAmtInGlobCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.PrftCtrValnFxdAmtInGlobCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.TotalPriceVarcInGlobalCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.GrpValnTotPrcVarcInGlobCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.PrftCtrValnTotPrcVarcInGlbCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.FixedPriceVarcInGlobalCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.GrpValnFixedPrcVarcInGlobCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
I_GLAccountLineItemRawData.PrftCtrValnFxdPrcVarcInGlbCrcy,

I_GLAccountLineItemRawData.ControllingObjectCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'ControllingObjectCurrency'} }
I_GLAccountLineItemRawData.AmountInObjectCurrency,

I_GLAccountLineItemRawData.GrantCurrency,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GrantCurrency'} }
I_GLAccountLineItemRawData.AmountInGrantCurrency,

@ObjectModel.foreignKey.association: '_BaseUnit'
I_GLAccountLineItemRawData.BaseUnit,
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'BaseUnit'} }
I_GLAccountLineItemRawData.Quantity,

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'BaseUnit'} }
I_GLAccountLineItemRawData.FixedQuantity,

@ObjectModel.foreignKey.association: '_CostSourceUnit'
I_GLAccountLineItemRawData.CostSourceUnit,
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'CostSourceUnit'} }
I_GLAccountLineItemRawData.ValuationQuantity,

@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'CostSourceUnit'} }
I_GLAccountLineItemRawData.ValuationFixedQuantity,

@ObjectModel.foreignKey.association: '_ReferenceQuantityUnit'
I_GLAccountLineItemRawData.ReferenceQuantityUnit,
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'ReferenceQuantityUnit'} }
I_GLAccountLineItemRawData.ReferenceQuantity,

@ObjectModel.foreignKey.association: '_AdditionalQuantity1Unit'
I_GLAccountLineItemRawData.AdditionalQuantity1Unit,
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'AdditionalQuantity1Unit'} }
I_GLAccountLineItemRawData.AdditionalQuantity1,

@ObjectModel.foreignKey.association: '_AdditionalQuantity2Unit'
I_GLAccountLineItemRawData.AdditionalQuantity2Unit,
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'AdditionalQuantity2Unit'} }
I_GLAccountLineItemRawData.AdditionalQuantity2,

@ObjectModel.foreignKey.association: '_AdditionalQuantity3Unit'
I_GLAccountLineItemRawData.AdditionalQuantity3Unit,
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'AdditionalQuantity3Unit'} }
I_GLAccountLineItemRawData.AdditionalQuantity3,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_IncmpltSummableValnQtyUnt'
I_GLAccountLineItemRawData.IncmpltSummableValnQtyUnt,       // IncompleteSummableValuationQuantityUnit
      
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'IncmpltSummableValnQtyUnt'} }
I_GLAccountLineItemRawData.IncmpltSummableValnQty,                 // IncompleteSummableValuationQuantity
      
@Aggregation.default: #SUM
@Semantics: { quantity : {unitOfMeasure: 'IncmpltSummableValnQtyUnt'} }
I_GLAccountLineItemRawData.IncmpltSummableValnFxdQty,               // IncompleteSummableValuationFixQuantity

////////////////////////////////////

/////////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_FIX  Unified Journal Entry: Mandatory fields for G/L
////////////////////////////////////////////////////////////////////////////
@ObjectModel.foreignKey.association: '_DebitCreditCode'
I_GLAccountLineItemRawData.DebitCreditCode,
@ObjectModel.foreignKey.association: '_FiscalPeriodForVariant'
@Semantics.fiscal.period: true
I_GLAccountLineItemRawData.FiscalPeriod,
@ObjectModel.foreignKey.association: '_FiscalYearVariant'
@Semantics.fiscal.yearVariant: true
I_GLAccountLineItemRawData.FiscalYearVariant,
@ObjectModel.foreignKey.association: '_FiscalYearPeriodForVariant'
@Semantics.fiscal.yearPeriod: true
I_GLAccountLineItemRawData.FiscalYearPeriod,
I_GLAccountLineItemRawData.PostingDate,
I_GLAccountLineItemRawData.DocumentDate,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AccountingDocumentTypeStdVH',
                     element: 'AccountingDocumentType' }
        }]
      @ObjectModel.text.association: '_AccountingDocumentTypeText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_AccountingDocumentType'
I_GLAccountLineItemRawData.AccountingDocumentType,
I_GLAccountLineItemRawData.AccountingDocumentItem,
I_GLAccountLineItemRawData.AssignmentReference,
@ObjectModel.foreignKey.association: '_AccountingDocumentCategory'
I_GLAccountLineItemRawData.AccountingDocumentCategory,
I_GLAccountLineItemRawData.JournalEntryItemCategory,
@ObjectModel.foreignKey.association: '_PostingKey'
I_GLAccountLineItemRawData.PostingKey,
I_GLAccountLineItemRawData.TransactionTypeDetermination,
@ObjectModel.foreignKey.association: '_SubLedgerAccLineItemType'
I_GLAccountLineItemRawData.SubLedgerAcctLineItemType,
//@ObjectModel.foreignKey.association: '_User'
I_GLAccountLineItemRawData.AccountingDocCreatedByUser,
@Semantics.systemDateTime.lastChangedAt
I_GLAccountLineItemRawData.LastChangeDateTime,
I_GLAccountLineItemRawData.CreationDateTime,
-- cast(div(timestamp, 1000000) as FIS_TIMESTAMP) as CreationDate,
I_GLAccountLineItemRawData.CreationDate,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProfitCenterStdVH',
                     element: 'ProfitCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_EliminationProfitCenter'
I_GLAccountLineItemRawData.EliminationProfitCenter,
I_GLAccountLineItemRawData.OriginObjectType,
@ObjectModel.foreignKey.association: '_GLAccountType'
I_GLAccountLineItemRawData.GLAccountType,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_GLAcctInChtOfAcctsStdVH',
                     element: 'GLAccount' },
          additionalBinding: [{ localElement: 'CountryChartOfAccounts',
                                element: 'ChartOfAccounts' }]
        }]
      @ObjectModel.text.association: '_AlternativeGLAccountText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_AlternativeGLAccount'
I_GLAccountLineItemRawData.AlternativeGLAccount,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ChartOfAccountsStdVH',
                     element: 'ChartOfAccounts' }
        }]
      @ObjectModel.text.association: '_CountryChartOfAccountsText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_CountryChartOfAccounts'
I_GLAccountLineItemRawData.CountryChartOfAccounts,


/////////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_FINCS   Universal Journal Entry: Fields for Group Reporting
////////////////////////////////////////////////////////////////////////////
@ObjectModel.foreignKey.association: '_ConsolidationUnit'      
I_GLAccountLineItemRawData.ConsolidationUnit,
@ObjectModel.foreignKey.association: '_PartnerConsolidationUnit'  
I_GLAccountLineItemRawData.PartnerConsolidationUnit,
@ObjectModel.foreignKey.association: '_Company'  
I_GLAccountLineItemRawData.Company, 
@ObjectModel.foreignKey.association: '_ConsolidationChartOfAccounts' 
I_GLAccountLineItemRawData.ConsolidationChartOfAccounts,
@ObjectModel.foreignKey.association: '_CnsldtnFinancialStatementItem' 
I_GLAccountLineItemRawData.CnsldtnFinancialStatementItem,
@ObjectModel.foreignKey.association: '_CnsldtnSubitemCategory' 
I_GLAccountLineItemRawData.CnsldtnSubitemCategory,
@ObjectModel.foreignKey.association: '_CnsldtnSubitem' 
I_GLAccountLineItemRawData.CnsldtnSubitem,  
      

///////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_GEN  Unified Journal Entry: Fields for several subledgers
//////////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.InvoiceReference,
I_GLAccountLineItemRawData.InvoiceReferenceFiscalYear,
I_GLAccountLineItemRawData.FollowOnDocumentType,
I_GLAccountLineItemRawData.InvoiceItemReference,
I_GLAccountLineItemRawData.ReferencePurchaseOrderCategory,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_PurchasingDocumentStdVH',
                     element: 'PurchasingDocument' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PurchasingDocument'
I_GLAccountLineItemRawData.PurchasingDocument,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_PurchasingDocumentItemStdVH',
                     element: 'PurchasingDocumentItem' },
          additionalBinding: [{ localElement: 'PurchasingDocument',
                                element: 'PurchasingDocument' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PurchasingDocumentItem'
I_GLAccountLineItemRawData.PurchasingDocumentItem,
I_GLAccountLineItemRawData.AccountAssignmentNumber,
I_GLAccountLineItemRawData.DocumentItemText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    'SalesDocument'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'SalesDocument'
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesOrderStdVH',
                     element: 'SalesOrder' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SalesOrder'
cast(I_GLAccountLineItemRawData.SalesDocument as vdm_sales_order preserving type ) as SalesOrder,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    'SalesDocumentItem'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'SalesDocumentItem'
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesOrderItemStdVH',
                     element: 'SalesOrderItem' },
          additionalBinding: [{ localElement: 'SalesOrder',
                                element: 'SalesOrder' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SalesOrderItem'
cast(I_GLAccountLineItemRawData.SalesDocumentItem as sales_order_item preserving type ) as SalesOrderItem,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesDocumentStdVH',
                     element: 'SalesDocument' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SalesDocument'
I_GLAccountLineItemRawData.SalesDocument,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesDocumentItemStdVH',
                     element: 'SalesDocumentItem' },
          additionalBinding: [{ localElement: 'SalesDocument',
                                element: 'SalesDocument' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SalesDocumentItem'
I_GLAccountLineItemRawData.SalesDocumentItem,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductVH',
                     element: 'Product' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Material'
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'Product'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'Product'
cast(I_GLAccountLineItemRawData.Product as matnr preserving type ) as Material,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductVH',
                     element: 'Product' }
        }]
      @ObjectModel.text.association: '_ProductText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Product'
I_GLAccountLineItemRawData.Product,
@ObjectModel.foreignKey.association: '_Plant'
I_GLAccountLineItemRawData.Plant,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_Supplier_VH',
                     element: 'Supplier' }
        }]
      @ObjectModel.text.association: '_SupplierText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Supplier'
I_GLAccountLineItemRawData.Supplier,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_Customer_VH',
                     element: 'Customer' }
        }]
      @ObjectModel.text.association: '_CustomerText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Customer'
I_GLAccountLineItemRawData.Customer,
I_GLAccountLineItemRawData.ServicesRenderedDate,
I_GLAccountLineItemRawData.PerformancePeriodStartDate,
I_GLAccountLineItemRawData.PerformancePeriodEndDate,
@ObjectModel.foreignKey.association: '_ConditionContract'
I_GLAccountLineItemRawData.ConditionContract,

I_GLAccountLineItemRawData.ComponentBreakdown,
I_GLAccountLineItemRawData.CompBreakdownScaleNumerator,

/////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_FI  Unified Journal Entry: Fields for FI subledgers
/////////////////////////////////////////////////////////////////////////
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FinancialAccountTypeStdVH',
                     element: 'FinancialAccountType' }
        }]
      @ObjectModel.text.association: '_FinancialAccountTypeText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_FinancialAccountType'
I_GLAccountLineItemRawData.FinancialAccountType,
@ObjectModel.foreignKey.association: '_SpecialGLCode'
I_GLAccountLineItemRawData.SpecialGLCode,
//@ObjectModel.foreignKey.association: '_TaxCode'
//Foreign key association only possible with full key which would require TaxCalculationProcedure
I_GLAccountLineItemRawData.TaxCode,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_TaxCountry'
I_GLAccountLineItemRawData.TaxCountry,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_HouseBankStdVH',
                     element: 'HouseBank' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_HouseBank'
I_GLAccountLineItemRawData.HouseBank,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_HouseBankAccountStdVH',
                     element: 'HouseBankAccount' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' },
                              { localElement: 'HouseBank',
                                element: 'HouseBank' }]
        }]
      @ObjectModel.text.association: '_HouseBankAccountText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_HouseBankAccount'
I_GLAccountLineItemRawData.HouseBankAccount,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.IsOpenItemManaged,
I_GLAccountLineItemRawData.ClearingDate,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'ClearingJournalEntryFiscalYear'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'ClearingJournalEntryFiscalYear'
cast( I_GLAccountLineItemRawData.ClearingJournalEntryFiscalYear as fis_auggj_no_conv_depre preserving type ) as ClearingDocFiscalYear,
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AccountingDocumentStdVH',
                     element: 'AccountingDocument' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' },
                              { localElement: 'FiscalYear',
                                element: 'FiscalYear' }]
        }]
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'ClearingJournalEntry'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'ClearingJournalEntry'      
@ObjectModel.foreignKey.association: '_ClearingAccountingDocument'
cast( I_GLAccountLineItemRawData.ClearingJournalEntry as fis_augbl_depre preserving type ) as ClearingAccountingDocument,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ClearingJrnlEntryFiscalYear'
I_GLAccountLineItemRawData.ClearingJournalEntryFiscalYear,
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_JournalEntryStdVH',
                     element: 'AccountingDocument' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' },
                              { localElement: 'ClearingJournalEntryFiscalYear',
                                element: 'FiscalYear' }]
        }]
@Analytics.internalName: #LOCAL        
@ObjectModel.foreignKey.association: '_ClearingJournalEntry'
I_GLAccountLineItemRawData.ClearingJournalEntry,

I_GLAccountLineItemRawData.ValueDate,
I_GLAccountLineItemRawData.GeneralLedgerAgingScope,
I_GLAccountLineItemRawData.GeneralLedgerAgingIncrement,

/////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_FAA  Unified Journal Entry: Fields for Asset Accounting
/////////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.AssetDepreciationArea,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_MasterFixedAssetStdVH',
                     element: 'MasterFixedAsset' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' }]
        }]
      @ObjectModel.text.association: '_MasterFixedAssetText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_MasterFixedAsset'
I_GLAccountLineItemRawData.MasterFixedAsset,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FixedAssetStdVH',
                     element: 'FixedAsset' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' },
                              { localElement: 'MasterFixedAsset',
                                element: 'MasterFixedAsset' }]
        }]
      @ObjectModel.text.association: '_FixedAssetText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_FixedAsset'
I_GLAccountLineItemRawData.FixedAsset,
I_GLAccountLineItemRawData.AssetValueDate,
@ObjectModel.foreignKey.association: '_AssetTransactionType'
I_GLAccountLineItemRawData.AssetTransactionType,
@ObjectModel.foreignKey.association: '_MovementCategory'
I_GLAccountLineItemRawData.AssetAcctTransClassfctn,
I_GLAccountLineItemRawData.DepreciationFiscalPeriod,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_MasterFixedAssetStdVH',
                     element: 'MasterFixedAsset' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' }]
        }]
      @ObjectModel.text.association: '_GroupMasterFixedAssetText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_GroupMasterFixedAsset'
I_GLAccountLineItemRawData.GroupMasterFixedAsset,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FixedAssetStdVH',
                     element: 'FixedAsset' },
          additionalBinding: [{ localElement: 'CompanyCode',
                                element: 'CompanyCode' },
                              { localElement: 'GroupMasterFixedAsset',
                                element: 'MasterFixedAsset' }]
        }]
      @ObjectModel.text.association: '_GroupFixedAssetText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_GroupFixedAsset'
I_GLAccountLineItemRawData.GroupFixedAsset,

I_GLAccountLineItemRawData.AssetClass,

@ObjectModel.foreignKey.association: '_PartnerMasterFixedAsset'
I_GLAccountLineItemRawData.PartnerMasterFixedAsset,
@ObjectModel.foreignKey.association: '_PartnerFixedAsset'
I_GLAccountLineItemRawData.PartnerFixedAsset,


//////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_ML Unified Journal Entry: Fields for Material Ledger
//////////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.CostEstimate,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   'InvtrySpecialStockValnType_2'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'InvtrySpecialStockValnType_2'          
@ObjectModel.foreignKey.association: '_InventorySpecialStockValnType'
cast( I_GLAccountLineItemRawData.InventorySpecialStockValnType as fis_invtryspclstockvalntype_d preserving type ) as InventorySpecialStockValnType,   
@Analytics.internalName: #LOCAL         
@ObjectModel.foreignKey.association: '_InventorySpclStockValnType'      
I_GLAccountLineItemRawData.InventorySpecialStockValnType as InvtrySpecialStockValnType_2,

I_GLAccountLineItemRawData.IsSupplierStockValuation,
@ObjectModel.foreignKey.association: '_InventorySpecialStockType'
I_GLAccountLineItemRawData.InventorySpecialStockType,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesDocumentStdVH',
                     element: 'SalesDocument' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_InventorySpclStkSalesDocument'
I_GLAccountLineItemRawData.InventorySpclStkSalesDocument, //  as InventorySpecialStockSalesDocument,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesDocumentItemStdVH',
                     element: 'SalesDocumentItem' },
          additionalBinding: [{ localElement: 'InventorySpclStkSalesDocument',
                                element: 'SalesDocument' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_InventorySpclStkSalesDocItm'
I_GLAccountLineItemRawData.InventorySpclStkSalesDocItm, //  as InventorySpecialStockSalesDocumentItem,
@ObjectModel.foreignKey.association: '_InvtrySpclStockWBSElmntIntID'
cast( I_GLAccountLineItemRawData.InvtrySpclStockWBSElmntIntID as fis_invspstock_wbsint_no_conv preserving type ) as InvtrySpclStockWBSElmntIntID,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WBSElementStdVH',
                     element: 'WBSElement' }
        }]
      @ObjectModel.text.association: '_InvtrySpclStockWBSElmntText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_InventorySpclStockWBSElement'
@API.element.releaseState: #DEPRECATED
@API.element.successor:   'InvtrySpclStockWBSElmntIntID'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'InvtrySpclStockWBSElmntIntID'
cast( I_GLAccountLineItemRawData.InventorySpclStockWBSElement as fis_invspstock_wbs preserving type ) as InventorySpclStockWBSElement, //  as InventorySpecialStockWBSElement,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_Supplier_VH',
                     element: 'Supplier' }
        }]
      @ObjectModel.text.association: '_InvtrySpclStockSupplierText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_InventorySpecialStockSupplier'
I_GLAccountLineItemRawData.InventorySpecialStockSupplier,
@ObjectModel.foreignKey.association: '_InventoryValuationType'
I_GLAccountLineItemRawData.InventoryValuationType,
@ObjectModel.foreignKey.association: '_PurReqValuationArea'
I_GLAccountLineItemRawData.ValuationArea,

I_GLAccountLineItemRawData.MaterialLedgerProcessType,
I_GLAccountLineItemRawData.MaterialLedgerCategory,
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
I_GLAccountLineItemRawData.SlsPriceAmountInCoCodeCrcy,
I_GLAccountLineItemRawData.ProductPriceControl,
I_GLAccountLineItemRawData.CurPlanProjSlsOrdValnStrategy,

////////////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_CFIN   Unified Journal Entry: Fields for Central Finance
//////////////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.SenderCompanyCode,
//@ObjectModel.foreignKey.association: '_SenderGLAccount'
I_GLAccountLineItemRawData.SenderGLAccount,
I_GLAccountLineItemRawData.SenderAccountAssignment,
I_GLAccountLineItemRawData.SenderAccountAssignmentType,


////////////////////////////////////////////////////////////////////////////
//  .INCLUDE  ACDOC_SI_CO  Unified Journal Entry: CO fields
///////////////////////////////////////////////////////////////////////////
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ControllingObjectStdVH',
                     element: 'ControllingObject' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ControllingObject'
I_GLAccountLineItemRawData.ControllingObject,
//@ObjectModel.foreignKey.association: '_CostOriginGroup'
//Foreign Key association would require CostOriginType as additional field in association
//although only value '02' is delivered as fix value of domain there might be customer fix value appends
//cast('02' as HRKTYP) as CostOriginType,
I_GLAccountLineItemRawData.CostOriginGroup,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ControllingObjectStdVH',
                     element: 'ControllingObject' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OriginSenderObject'
I_GLAccountLineItemRawData.OriginSenderObject,
I_GLAccountLineItemRawData.ControllingDebitCreditCode,
I_GLAccountLineItemRawData.OriginCtrlgDebitCreditCode,
I_GLAccountLineItemRawData.ControllingObjectDebitType,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.QuantityIsIncomplete,
@ObjectModel.foreignKey.association: '_OffsettingAccountWithBP'
I_GLAccountLineItemRawData.OffsettingAccount,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FinancialAccountTypeStdVH',
                     element: 'FinancialAccountType' }
        }]
      @ObjectModel.text.association: '_OffsettingAccountTypeText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OffsettingAccountType'
I_GLAccountLineItemRawData.OffsettingAccountType,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ChartOfAccountsStdVH',
                     element: 'ChartOfAccounts' }
        }]
      @ObjectModel.text.association: '_OffsettingChartOfAccountsText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OffsettingChartOfAccounts'
I_GLAccountLineItemRawData.OffsettingChartOfAccounts,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.LineItemIsCompleted,
I_GLAccountLineItemRawData.PersonnelNumber,
@ObjectModel.foreignKey.association: '_ControllingObjectClass'
I_GLAccountLineItemRawData.ControllingObjectClass,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CompanyCodeStdVH',
                     element: 'CompanyCode' }
        }]
      @ObjectModel.text.association: '_PartnerCompanyCodeText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerCompanyCode'
I_GLAccountLineItemRawData.PartnerCompanyCode,
@ObjectModel.foreignKey.association: '_PartnerControllingObjectClass'
I_GLAccountLineItemRawData.PartnerControllingObjectClass,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostCenterStdVH',
                     element: 'CostCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OriginCostCenter'
I_GLAccountLineItemRawData.OriginCostCenter,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProfitCenterStdVH',
                     element: 'ProfitCenter' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OriginProfitCenter'
I_GLAccountLineItemRawData.OriginProfitCenter,

@ObjectModel.foreignKey.association: '_OriginOrder'
I_GLAccountLineItemRawData.OriginOrder,

      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostCenterActivityTypeStdVH',
                     element: 'CostCtrActivityType' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OriginCostCtrActivityType'
I_GLAccountLineItemRawData.OriginCostCtrActivityType,
I_GLAccountLineItemRawData.OriginProduct,
I_GLAccountLineItemRawData.VarianceOriginGLAccount,

I_GLAccountLineItemRawData.AccountAssignment,
@Analytics.internalName: #LOCAL    
@ObjectModel.foreignKey.association: '_AccountAssignmentType'
I_GLAccountLineItemRawData.AccountAssignmentType,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostCenterActivityTypeStdVH',
                     element: 'CostCtrActivityType' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_CostCtrActivityType'
I_GLAccountLineItemRawData.CostCtrActivityType,
@ObjectModel.foreignKey.association: '_Order'
I_GLAccountLineItemRawData.OrderID,
@ObjectModel.foreignKey.association: '_OrderCategory'
I_GLAccountLineItemRawData.OrderCategory,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WBSElmntByIntKeyStdVH',
                     element: 'WBSElementInternalID' }
        }]
      @ObjectModel.text.association: '_WBSElementInternalIDText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_WBSElementInternalID'
I_GLAccountLineItemRawData.WBSElementInternalID,
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WBSElementBasicData',
                     element: 'WBSElementInternalID' }
        }]
      @ObjectModel.text.association: '_PartnerWBSElemntBasicDataText'
      // ]--GENERATED
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerWBSElementBasicData'
I_GLAccountLineItemRawData.PartnerWBSElementInternalID,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WBSElementStdVH',
                     element: 'WBSElement' }
        }]
      @ObjectModel.text.association: '_WBSElementText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_WBSElement'
@API.element.releaseState: #DEPRECATED
@API.element.successor:   'WBSElementInternalID'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'WBSElementInternalID'
cast( I_GLAccountLineItemRawData.WBSElement as fis_wbs preserving type ) as WBSElement,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProjectByInternalKeyStdVH',
                     element: 'ProjectInternalID' }
        }]
      @ObjectModel.text.association: '_ProjectInternalIDText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ProjectInternalID'
I_GLAccountLineItemRawData.ProjectInternalID,
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProjectBasicData',
                     element: 'ProjectInternalID' }
        }]
      @ObjectModel.text.association: '_PartnerProjectBasicDataText'
      // ]--GENERATED
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerProjectBasicData'
I_GLAccountLineItemRawData.PartnerProjectInternalID,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WorkPackageStdVH',
                     element: 'WorkPackage' }
        }]
      @ObjectModel.text.association: '_WorkPackageText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_WorkPackage'
I_GLAccountLineItemRawData.WorkPackage,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProjectStdVH',
                     element: 'Project' }
        }]
      @ObjectModel.text.association: '_ProjectText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Project'
@API.element.releaseState: #DEPRECATED
@API.element.successor:   'ProjectInternalID'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'ProjectInternalID'
cast( I_GLAccountLineItemRawData.Project as fis_project preserving type ) as Project,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_OperatingConcernStdVH',
                     element: 'OperatingConcern' }
        }]
      @ObjectModel.text.association: '_OperatingConcernText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_OperatingConcern'
I_GLAccountLineItemRawData.OperatingConcern,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProjectNetworkStdVH',
                     element: 'ProjectNetwork' }
        }]
      @ObjectModel.text.association: '_ProjectNetworkText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ProjectNetwork'
I_GLAccountLineItemRawData.ProjectNetwork,
//@ObjectModel.foreignKey.association: '_RelatedNetworkActivity'
I_GLAccountLineItemRawData.RelatedNetworkActivity,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_BusinessProcessStdVH',
                     element: 'BusinessProcess' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      @ObjectModel.text.association: '_BusinessProcessText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_BusinessProcess'
I_GLAccountLineItemRawData.BusinessProcess,
I_GLAccountLineItemRawData.CostObject,
@ObjectModel.foreignKey.association: '_BillableControl'
I_GLAccountLineItemRawData.BillableControl,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostAnalysisResourceStdVH',
                     element: 'CostAnalysisResource' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      @ObjectModel.text.association: '_CostAnalysisResourceText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_CostAnalysisResource'
I_GLAccountLineItemRawData.CostAnalysisResource,
I_GLAccountLineItemRawData.CustomerServiceNotification,

@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceDocumentTypeVH',
                     element: 'ServiceDocumentType' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ServiceDocumentType'
I_GLAccountLineItemRawData.ServiceDocumentType,
@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceDocumentVH',
                     element: 'ServiceDocument' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ServiceDocument'
I_GLAccountLineItemRawData.ServiceDocument,
@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceDocumentItemVH',
                     element: 'ServiceDocumentItem' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ServiceDocumentItem'
I_GLAccountLineItemRawData.ServiceDocumentItem,



@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceDocumentTypeVH',
                     element: 'ServiceDocumentType' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerServiceDocumentType'
I_GLAccountLineItemRawData.PartnerServiceDocumentType,
@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceDocumentVH',
                     element: 'ServiceDocument' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerServiceDocument'
I_GLAccountLineItemRawData.PartnerServiceDocument ,
@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceDocumentItemVH',
                     element: 'ServiceDocumentItem' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerServiceDocumentItem'
I_GLAccountLineItemRawData.PartnerServiceDocumentItem ,
@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ServiceContractTypeStdVH',
                     element: 'ServiceDocumentType' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ServiceContractType'
I_GLAccountLineItemRawData.ServiceContractType,
@Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_AcctgServiceContractVH',
                     element: 'ServiceContract' }
        }]
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ServiceContract'
I_GLAccountLineItemRawData.ServiceContract,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ServiceContractItem'
I_GLAccountLineItemRawData.ServiceContractItem,

I_GLAccountLineItemRawData.BusinessSolutionOrder,
I_GLAccountLineItemRawData.BusinessSolutionOrderItem,

@ObjectModel.foreignKey.association: '_ProviderContract'
I_GLAccountLineItemRawData.ProviderContract,
@ObjectModel.foreignKey.association: '_ProviderContractItem'
I_GLAccountLineItemRawData.ProviderContractItem,

I_GLAccountLineItemRawData.RevenueAccountingContract,
I_GLAccountLineItemRawData.PerformanceObligation, 

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_TimeSheetOvertimeCat'
I_GLAccountLineItemRawData.TimeSheetOvertimeCategory,

I_GLAccountLineItemRawData.PartnerAccountAssignment,
I_GLAccountLineItemRawData.PartnerAccountAssignmentType,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CostCenterActivityTypeStdVH',
                     element: 'CostCtrActivityType' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerCostCtrActivityType'
I_GLAccountLineItemRawData.PartnerCostCtrActivityType,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    'PartnerOrder_2'
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  'PartnerOrder_2' 
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_InternalOrderStdVH',
                     element: 'InternalOrder' }
        }]
      @ObjectModel.text.association: '_PartnerOrderText'
      // ]--GENERATED      
@ObjectModel.foreignKey.association: '_PartnerOrder'
cast(I_GLAccountLineItemRawData.PartnerOrder as fis_par_aufnr_depre preserving type ) as PartnerOrder,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerOrder_2'
cast(I_GLAccountLineItemRawData.PartnerOrder as fis_par_aufnr preserving type ) as PartnerOrder_2, 

@ObjectModel.foreignKey.association: '_PartnerOrderCategory'
I_GLAccountLineItemRawData.PartnerOrderCategory,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WBSElementStdVH',
                     element: 'WBSElement' }
        }]
      @ObjectModel.text.association: '_PartnerWBSElementText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerWBSElement'
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'PartnerWBSElementInternalID'
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  'PartnerWBSElementInternalID'
cast( I_GLAccountLineItemRawData.PartnerWBSElement as fis_partner_wbs preserving type ) as PartnerWBSElement,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProjectStdVH',
                     element: 'Project' }
        }]
      @ObjectModel.text.association: '_PartnerProjectText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerProject'
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'PartnerProjectInternalID'
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  'PartnerProjectInternalID'
cast( I_GLAccountLineItemRawData.PartnerProject as fis_part_project preserving type ) as PartnerProject,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesDocumentStdVH',
                     element: 'SalesDocument' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerSalesDocument'
I_GLAccountLineItemRawData.PartnerSalesDocument,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_SalesDocumentItemStdVH',
                     element: 'SalesDocumentItem' },
          additionalBinding: [{ localElement: 'PartnerSalesDocument',
                                element: 'SalesDocument' }]
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerSalesDocumentItem'
I_GLAccountLineItemRawData.PartnerSalesDocumentItem,
I_GLAccountLineItemRawData.PartnerProjectNetwork,
//@ObjectModel.foreignKey.association: '_PartnerProjectNetworkActivity'
I_GLAccountLineItemRawData.PartnerProjectNetworkActivity,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_BusinessProcessStdVH',
                     element: 'BusinessProcess' },
          additionalBinding: [{ localElement: 'ControllingArea',
                                element: 'ControllingArea' }]
        }]
      @ObjectModel.text.association: '_PartnerBusinessProcessText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_PartnerBusinessProcess'
I_GLAccountLineItemRawData.PartnerBusinessProcess,
I_GLAccountLineItemRawData.PartnerCostObject,

      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_WorkPackageWorkItemStdVH',
                     element: 'WorkItem' },
          additionalBinding: [{ localElement: 'WorkPackage',
                                element: 'WorkPackage' }]
        }]
      @ObjectModel.text.association: '_WorkPackageWorkItemText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_WorkPackageWorkItem'
I_GLAccountLineItemRawData.WorkItem,

I_GLAccountLineItemRawData.VarianceOriginGroup,

//////////////////////////////////////////////////////////////////////
//  .INCLUDE  ACDOC_SI_COPA  Unified Journal Entry: CO-PA fields
//////////////////////////////////////////////////////////////////////
@ObjectModel.foreignKey.association: '_BillingDocumentType'
I_GLAccountLineItemRawData.BillingDocumentType,
@ObjectModel.foreignKey.association: '_SalesOrganization'
I_GLAccountLineItemRawData.SalesOrganization,
@ObjectModel.foreignKey.association: '_DistributionChannel'
I_GLAccountLineItemRawData.DistributionChannel,
I_GLAccountLineItemRawData.OrganizationDivision,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductVH',
                     element: 'Product' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SoldMaterial'
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'SoldProduct'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'SoldProduct'
cast(I_GLAccountLineItemRawData.SoldProduct as fis_sold_material preserving type ) as SoldMaterial,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductVH',
                     element: 'Product' }
        }]
      @ObjectModel.text.association: '_SoldProductText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SoldProduct'
I_GLAccountLineItemRawData.SoldProduct,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductGroup',
                     element: 'MaterialGroup' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_MaterialGroup'
@API.element.releaseState: #DEPRECATED
@API.element.successor:    'SoldProductGroup'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: 'SoldProductGroup'
cast(I_GLAccountLineItemRawData.SoldProductGroup as fis_matkl_pa_depr preserving type ) as MaterialGroup,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductGroup',
                     element: 'MaterialGroup' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SoldProductGroup'         //  '_SoldProductGroup_2'  not allowed
I_GLAccountLineItemRawData.SoldProductGroup,
@ObjectModel.foreignKey.association: '_CustomerGroup'
I_GLAccountLineItemRawData.CustomerGroup,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_CustomerSupplierCountry'
I_GLAccountLineItemRawData.CustomerSupplierCountry,
I_GLAccountLineItemRawData.CustomerSupplierIndustry,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_SalesDistrict'
I_GLAccountLineItemRawData.SalesDistrict,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_BillToParty'
I_GLAccountLineItemRawData.BillToParty,
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_ShipToParty'
I_GLAccountLineItemRawData.ShipToParty,
I_GLAccountLineItemRawData.CustomerSupplierCorporateGroup,


//////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_PS  Unified Journal Entry: Fields for Public Sector
/////////////////////////////////////////////////////////////////////
@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_CashLedgerCompanyCode'
I_GLAccountLineItemRawData.CashLedgerCompanyCode,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_CashLedgerAccount'
I_GLAccountLineItemRawData.CashLedgerAccount,

      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FinMgmtAreaStdVH',
                     element: 'FinancialManagementArea' }
        }]
      @ObjectModel.text.association: '_FinancialManagementAreaText'
@ObjectModel.foreignKey.association: '_FinancialManagementArea'
I_GLAccountLineItemRawData.FinancialManagementArea,

I_GLAccountLineItemRawData.CommitmentItem,

      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FundsCenterStdVH',
                     element: 'FundsCenter' },
          additionalBinding: [{ localElement: 'FinancialManagementArea',
                                element: 'FinancialManagementArea' }]
        }]
@ObjectModel.foreignKey.association: '_FundsCenter'
I_GLAccountLineItemRawData.FundsCenter,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_FundedProgram'
I_GLAccountLineItemRawData.FundedProgram,

      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FundStdVH',
                     element: 'Fund' },
          additionalBinding: [{ localElement: 'FinancialManagementArea',
                                element: 'FinancialManagementArea' }]
        }]
      @ObjectModel.text.association: '_FundText'
@ObjectModel.foreignKey.association: '_Fund'
I_GLAccountLineItemRawData.Fund,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_Grant'
I_GLAccountLineItemRawData.GrantID,

      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_BudgetPeriodStdVH',
                     element: 'BudgetPeriod' }
        }]
      @ObjectModel.text.association: '_BudgetPeriodText'
@ObjectModel.foreignKey.association: '_BudgetPeriod'
I_GLAccountLineItemRawData.BudgetPeriod,

      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FundStdVH',
                     element: 'Fund' },
          additionalBinding: [{ localElement: 'FinancialManagementArea',
                                element: 'FinancialManagementArea' }]
        }]
      @ObjectModel.text.association: '_PartnerFundText'
@ObjectModel.foreignKey.association: '_PartnerFund'
I_GLAccountLineItemRawData.PartnerFund,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerGrant'
I_GLAccountLineItemRawData.PartnerGrant,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PartnerBudgetPeriod'
I_GLAccountLineItemRawData.PartnerBudgetPeriod,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetAccount'
I_GLAccountLineItemRawData.PubSecBudgetAccount,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetAccountCoCode'
I_GLAccountLineItemRawData.PubSecBudgetAccountCoCode,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetCnsmpnDate'
I_GLAccountLineItemRawData.PubSecBudgetCnsmpnDate,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetCnsmpnFsclPeriod'
I_GLAccountLineItemRawData.PubSecBudgetCnsmpnFsclPeriod,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetCnsmpnFsclYear'
I_GLAccountLineItemRawData.PubSecBudgetCnsmpnFsclYear,

@Analytics.internalName: #LOCAL
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.PubSecBudgetIsRelevant,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetCnsmpnType'
I_GLAccountLineItemRawData.PubSecBudgetCnsmpnType,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_PubSecBudgetCnsmpnAmtType'
I_GLAccountLineItemRawData.PubSecBudgetCnsmpnAmtType,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_SponsoredProgram'
I_GLAccountLineItemRawData.SponsoredProgram,

@Analytics.internalName: #LOCAL
@ObjectModel.foreignKey.association: '_SponsoredClass'
I_GLAccountLineItemRawData.SponsoredClass,

I_GLAccountLineItemRawData.EarmarkedFundsDocument,
I_GLAccountLineItemRawData.EarmarkedFundsDocumentItem, 

I_GLAccountLineItemRawData.GteeMBudgetValidityNumber,

///////////////////////////////////////////////////////////////////////
// .INCLUDE ACDOC_SI_JVA  Universal Journal Entry: Fields for Financial Services
///////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.FinancialServicesProductGroup,
I_GLAccountLineItemRawData.FinancialServicesBranch,
I_GLAccountLineItemRawData.FinancialDataSource,


 ///////////////////////////////////////////////////////////////////////
 // .INCLUDE ACDOC_SI_JVA  Unified Journal Entry: Fields for Joint Venture Accounting
 ///////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.JointVenture,
I_GLAccountLineItemRawData.JointVentureEquityGroup,
I_GLAccountLineItemRawData.JointVentureCostRecoveryCode,
I_GLAccountLineItemRawData.JointVenturePartner,
I_GLAccountLineItemRawData.JointVentureBillingType,
I_GLAccountLineItemRawData.JointVentureEquityType,
I_GLAccountLineItemRawData.JointVentureProductionDate,
I_GLAccountLineItemRawData.JointVentureBillingDate,
I_GLAccountLineItemRawData.JointVentureOperationalDate,
I_GLAccountLineItemRawData.CutbackRun,
I_GLAccountLineItemRawData.JointVentureAccountingActivity,
I_GLAccountLineItemRawData.PartnerVenture,
I_GLAccountLineItemRawData.PartnerEquityGroup,
I_GLAccountLineItemRawData.SenderCostRecoveryCode,
I_GLAccountLineItemRawData.CutbackAccount,
I_GLAccountLineItemRawData.CutbackCostObject,

 ///////////////////////////////////////////////////////////////////////
 // .INCLUDE ACDOC_SI_RE STRU  0 0 Unified Journal Entry: Fields for Real Estate
 ///////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.REBusinessEntity,
I_GLAccountLineItemRawData.RealEstateBuilding,
I_GLAccountLineItemRawData.RealEstateProperty,
I_GLAccountLineItemRawData.RERentalObject,
I_GLAccountLineItemRawData.RealEstateContract,
I_GLAccountLineItemRawData.REServiceChargeKey,
I_GLAccountLineItemRawData.RESettlementUnitID,
I_GLAccountLineItemRawData.SettlementReferenceDate,
I_GLAccountLineItemRawData.REPartnerBusinessEntity,
I_GLAccountLineItemRawData.RealEstatePartnerBuilding,
I_GLAccountLineItemRawData.RealEstatePartnerProperty,
I_GLAccountLineItemRawData.REPartnerRentalObject,
I_GLAccountLineItemRawData.RealEstatePartnerContract,
I_GLAccountLineItemRawData.REPartnerServiceChargeKey,
I_GLAccountLineItemRawData.REPartnerSettlementUnitID,
I_GLAccountLineItemRawData.PartnerSettlementReferenceDate,


 ///////////////////////////////////////////////////////////////////////
 // .INCLUDE ACDOC_SI_ACR STRU  0 0 Universal Journal Entry: Fields for Accrual object
 ///////////////////////////////////////////////////////////////////////
//   AccrualObject      --(1:N)-->  AccrualSubobject  --(1:N)-->  Accrual(Subobject)Item (this field is not stored in ACDOCA)
//   AccrualObjectType                                            AccrualItemType  are the corresponding types
//@ObjectModel.foreignKey.association: '_AccrualObjectType'
I_GLAccountLineItemRawData.AccrualObjectType,
I_GLAccountLineItemRawData.AccrualObjectLogicalSystem,
//@ObjectModel.foreignKey.association: '_AccrualObject'
I_GLAccountLineItemRawData.AccrualObject,
//@ObjectModel.foreignKey.association: '_AccrualSubobject'
I_GLAccountLineItemRawData.AccrualSubobject,
//@ObjectModel.foreignKey.association: '_AccrualItemType'
I_GLAccountLineItemRawData.AccrualItemType,
I_GLAccountLineItemRawData.AccrualReferenceObject,
I_GLAccountLineItemRawData.AccrualValueDate,


///////////////////////////////////////////////////////////////////////
 // .INCLUDE ACDOC_SI_VAL STRU  0 0 Universal Journal Entry: Fields for Fin. Valuation Object
 ///////////////////////////////////////////////////////////////////////
I_GLAccountLineItemRawData.FinancialValuationObjectType,
I_GLAccountLineItemRawData.FinancialValuationObject,
I_GLAccountLineItemRawData.FinancialValuationSubobject,
I_GLAccountLineItemRawData.NetDueDate,
I_GLAccountLineItemRawData.CreditRiskClass,


 //////////////////////////////////////////////////////////////////////
//  .INCLUDE  ACDOC_SI_LOG  Universal Journal Entry: Fields for Logistics
//////////////////////////////////////////////////////////////////////

I_GLAccountLineItemRawData.WorkCenterInternalID,
I_GLAccountLineItemRawData.OrderOperation,
I_GLAccountLineItemRawData.OrderItem,
I_GLAccountLineItemRawData.PartnerOrderItem,

//////////////////////////////////////////////////
// .INCLUDE  ACDOC_SI_LOG_ACT:  New Fields  PM  //
//////////////////////////////////////////////////
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_MaintOrdSubOpStdVH',
                     element: 'MaintenanceOrderSubOperation' },
          additionalBinding: [{ localElement: 'OrderID',
                                element: 'MaintenanceOrder' },
                              { localElement: 'OrderOperation',
                                element: 'MaintenanceOrderOperation' }]
        }]
      // ]--GENERATED
//  @ObjectModel.foreignKey.association: '_MaintenanceOrderSubOperation'      // Triangle Condition
I_GLAccountLineItemRawData.OrderSuboperation,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_EquipmentStdVH',
                     element: 'Equipment' }
        }]
      @ObjectModel.text.association: '_EquipmentText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Equipment'
I_GLAccountLineItemRawData.Equipment,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_FunctionalLocationStdVH',
                     element: 'FunctionalLocation' }
        }]
      @ObjectModel.text.association: '_FunctionalLocationText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_FunctionalLocation'
I_GLAccountLineItemRawData.FunctionalLocation,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductVH',
                     element: 'Product' }
        }]
      @ObjectModel.text.association: '_AssemblyText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_Assembly'
I_GLAccountLineItemRawData.Assembly,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_MaintActyTypeStdVH',
                     element: 'MaintenanceActivityType' }
        }]
      @ObjectModel.text.association: '_MaintenanceActivityTypeText'
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_MaintenanceActivityType'
I_GLAccountLineItemRawData.MaintenanceActivityType,
@ObjectModel.foreignKey.association: '_MaintOrdPlngDegreeCode'
I_GLAccountLineItemRawData.MaintenanceOrderPlanningCode,
@ObjectModel.foreignKey.association: '_PMNotificationPriorityType'
I_GLAccountLineItemRawData.MaintPriorityType,
@ObjectModel.foreignKey.association: '_PMNotificationPriority'
I_GLAccountLineItemRawData.MaintPriority,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_LogisticsOrderStdVH',
                     element: 'OrderID' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_SuperiorOrder'
I_GLAccountLineItemRawData.SuperiorOrder,
      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_ProductGroup',
                     element: 'MaterialGroup' }
        }]
      // ]--GENERATED
@ObjectModel.foreignKey.association: '_ProductGroup'    //   '_ProductGroup_2' not allowed
I_GLAccountLineItemRawData.ProductGroup,
//@Semantics.booleanIndicator
I_GLAccountLineItemRawData.MaintenanceOrderIsPlanned,


//////////////////////////////////////////////////////////////////////////
// .INCLUDE  ACDOC_SI_TECH:  Universal Journal Entry: Technical Fields  //
////////////////////////////////////////////////////////////////////////// 
I_GLAccountLineItemRawData.JrnlEntryItemMigrationSource,



@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInCompanyCodeCurrency as fis_dr_hsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_hsl preserving type )
   end 
   as DebitAmountInCoCodeCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInCompanyCodeCurrency as fis_cr_hsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_hsl preserving type )
   end
   as CreditAmountInCoCodeCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInTransactionCurrency as fis_dr_wsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_wsl preserving type )
   end 
   as DebitAmountInTransCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInTransactionCurrency as fis_cr_wsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_wsl preserving type )
   end 
   as CreditAmountInTransCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInBalanceTransacCrcy as fis_dr_tsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_tsl preserving type )
   end
   as DebitAmountInBalanceTransCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInBalanceTransacCrcy as fis_cr_tsl preserving type )
                                                            else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_tsl preserving type )
   end
   as CreditAmountInBalanceTransCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInGlobalCurrency as fis_dr_ksl preserving type ) 
                                                            else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_ksl preserving type ) 
   end
   as DebitAmountInGlobalCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInGlobalCurrency as fis_cr_ksl preserving type )   
                                                           else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_ksl preserving type )   
   end
   as CreditAmountInGlobalCrcy,
         
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FunctionalCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFunctionalCurrency as fis_dr_amt_funccrcy preserving type ) 
                                                          else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_amt_funccrcy preserving type ) 
   end
   as DebitAmountInFunctionalCrcy,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FunctionalCurrency'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFunctionalCurrency as fis_cr_amt_funccrcy preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_amt_funccrcy preserving type ) 
   end
   as CreditAmountInFunctionalCrcy,   
                  
@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency1'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency1 as fis_dr_osl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_osl preserving type )
   end
   as DebitAmountInFreeDefinedCrcy1,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency1'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency1 as fis_cr_osl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_osl preserving type )
   end
   as CreditAmountInFreeDefinedCrcy1,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency2'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency2 as fis_dr_vsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_vsl preserving type )
   end
   as DebitAmountInFreeDefinedCrcy2,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency2'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency2 as fis_cr_vsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_vsl preserving type )
   end
   as CreditAmountInFreeDefinedCrcy2,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency3'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency3 as fis_dr_bsl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_bsl preserving type ) 
   end 
   as DebitAmountInFreeDefinedCrcy3,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency3'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency3 as fis_cr_bsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_bsl preserving type )
   end 
   as CreditAmountInFreeDefinedCrcy3,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency4'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency4 as fis_dr_csl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_csl preserving type ) 
   end 
   as DebitAmountInFreeDefinedCrcy4,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency4'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency4 as fis_cr_csl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_csl preserving type )
   end
   as CreditAmountInFreeDefinedCrcy4,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency5'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency5 as fis_dr_dsl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_dsl preserving type ) 
   end 
   as DebitAmountInFreeDefinedCrcy5,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency5'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency5 as fis_cr_dsl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_dsl preserving type ) 
   end 
   as CreditAmountInFreeDefinedCrcy5,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency6'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency6 as fis_dr_esl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_esl preserving type )
   end
   as DebitAmountInFreeDefinedCrcy6,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency6'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency6 as fis_cr_esl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_esl preserving type ) 
   end
   as CreditAmountInFreeDefinedCrcy6,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency7'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency7 as fis_dr_fsl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_fsl preserving type ) 
   end 
   as DebitAmountInFreeDefinedCrcy7,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency7'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency7 as fis_cr_fsl preserving type ) 
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_fsl preserving type ) 
   end
   as CreditAmountInFreeDefinedCrcy7,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency8'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'S' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency8 as fis_dr_gsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_dr_gsl preserving type )
   end 
   as DebitAmountInFreeDefinedCrcy8,

@Aggregation.default: #SUM
@Semantics: { amount : {currencyCode: 'FreeDefinedCurrency8'} }
   case I_GLAccountLineItemRawData.DebitCreditCode  when 'H' then cast( I_GLAccountLineItemRawData.AmountInFreeDefinedCurrency8 as fis_cr_gsl preserving type )
                                                             else cast( cast( 0 as abap.curr( 23,2) ) as fis_cr_gsl preserving type )
   end 
   as CreditAmountInFreeDefinedCrcy8,


//@Semantics.booleanIndicator
cast( ( case when ( I_GLAccountLineItemRawData.AccountAssignmentType != 'OR' and I_GLAccountLineItemRawData.AccountAssignmentType != 'OP' and I_GLAccountLineItemRawData.AccountAssignmentType != 'OV' ) and I_GLAccountLineItemRawData.OrderID != ''
             then 'X'
             else ' '
        end )
as fins_xaufnr_stat preserving type ) as IsStatisticalOrder,

//@Semantics.booleanIndicator
cast( ( case when ( I_GLAccountLineItemRawData.AccountAssignmentType != 'KL' and I_GLAccountLineItemRawData.AccountAssignmentType != 'KS' ) and I_GLAccountLineItemRawData.CostCenter != ''
             then 'X'
             else ' '
        end )
as fins_xkostl_stat preserving type ) as IsStatisticalCostCenter,

//@Semantics.booleanIndicator
cast( ( case when I_GLAccountLineItemRawData.AccountAssignmentType != 'VB' and I_GLAccountLineItemRawData.SalesDocument != ''
             then 'X'
             else ' '
        end )
as fis_xkdpos_stat preserving type ) as IsStatisticalSalesDocument,

//@Semantics.booleanIndicator
cast( ( case when ( I_GLAccountLineItemRawData.AccountAssignmentType != 'PR' ) and ( I_GLAccountLineItemRawData.WBSElementInternalID != '00000000' )
             then 'X'
             else ' '
        end )
as fins_xps_posid_stat preserving type ) as WBSIsStatisticalWBSElement,

@Aggregation.default: #SUM
cast( cast(1 as abap.dec( 12, 0 )) as fis_nbritm preserving type ) as NumberOfItems,



_JournalEntry,
_CompanyCode,
_FiscalYear,
_FiscalYearVariant,
@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_FiscalPeriodForVariant'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_FiscalPeriodForVariant'
_FiscalPeriod,
@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_LedgerFiscalYearForVariant'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_LedgerFiscalYearForVariant'
_LedgerFiscalYear,
@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_FiscalYearPeriodForVariant'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_FiscalYearPeriodForVariant'
_FiscalYearPeriod,
_FiscalPeriodForVariant,
_LedgerFiscalYearForVariant,
_FiscalYearPeriodForVariant,
_CalendarDate,
_FiscalCalendarDate,
_ControllingArea,
_BalanceTransactionCurrency,
_TransactionCurrency,
_CompanyCodeCurrency,
_GlobalCurrency,
I_GLAccountLineItemRawData._FunctionalCurrency,
_FreeDefinedCurrency1,
_FreeDefinedCurrency2,
_FreeDefinedCurrency3,
_FreeDefinedCurrency4,
_FreeDefinedCurrency5,
_FreeDefinedCurrency6,
_FreeDefinedCurrency7,
_FreeDefinedCurrency8,
_BaseUnit,
_CostSourceUnit,
_AdditionalQuantity1Unit,
_AdditionalQuantity2Unit,
_AdditionalQuantity3Unit,
I_GLAccountLineItemRawData._ReferenceQuantityUnit,
I_GLAccountLineItemRawData._IncmpltSummableValnQtyUnt,
_Segment,
_ProfitCenter,
_CurrentProfitCenter,
_CostCenter,
_CurrentCostCenter,
_CostAnalysisResource,
I_GLAccountLineItemRawData._AccountAssignmentType,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_ProjectBasicData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ProjectBasicData'
_Project,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_ProjectBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ProjectBasicDataText'
@UI.hidden: true
_ProjectText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_PartnerProjectBasicData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_PartnerProjectBasicData'
_PartnerProject,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_PartnerProjectBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_PartnerProjectBasicDataText'
@Consumption.hidden: true
_PartnerProjectText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_ProjectBasicData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ProjectBasicData'
_ProjectInternalID,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_ProjectBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ProjectBasicDataText'
@UI.hidden: true
_ProjectInternalIDText,

//@API.element.releaseState: #DEPRECATED
//@API.element.successor:   '_PartnerProjectBasicData'
//@VDM.lifecycle.status:    #DEPRECATED
//@VDM.lifecycle.successor: '_PartnerProjectBasicData'
//_PartnerProjectInternalID,

_ProjectBasicData,
@UI.hidden: true
_ProjectBasicDataText,
_PartnerProjectBasicData,
@UI.hidden: true
_PartnerProjectBasicDataText,



@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_WBSElementBasicData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_WBSElementBasicData'
_WBSElement,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_WBSElementBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_WBSElementBasicDataText'
@UI.hidden: true
_WBSElementText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_PartnerWBSElementBasicData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_PartnerWBSElementBasicData'
_PartnerWBSElement,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_PartnerWBSElmntBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_PartnerWBSElmntBasicDataText'
@UI.hidden: true
_PartnerWBSElementText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_PartnerWBSElmntBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_PartnerWBSElmntBasicDataText'
@UI.hidden: true
_PartnerWBSElemntBasicDataText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_InvtrySpclStkWBSElmntBscData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor:  '_InvtrySpclStkWBSElmntBscData'
_InventorySpclStockWBSElement,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_WBSElementBasicData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_WBSElementBasicData'
_WBSElementInternalID,

@API.element.releaseState: #DEPRECATED
@API.element.successor:   '_WBSElementBasicDataText'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_WBSElementBasicDataText'
@UI.hidden: true
_WBSElementInternalIDText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_InvtrySpclStkWBSElmntBscData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor:  '_InvtrySpclStkWBSElmntBscData'
_InvtrySpclStockWBSElmntIntID,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_InvtrySpclStkWBSElmntBscData'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor:  '_InvtrySpclStkWBSElmntBscData'
_InvtrySpclStockWBSElmntBD,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_InvtrySpclStkWBSElmntBscDataT'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor:  '_InvtrySpclStkWBSElmntBscDataT'
@Consumption.hidden: true
_InvtrySpclStockWBSElmntText,

_WBSElementBasicData,
@UI.hidden: true
_WBSElementBasicDataText,

_PartnerWBSElementBasicData,
@UI.hidden: true
_PartnerWBSElmntBasicDataText,

_InvtrySpclStkWBSElmntBscData,
@UI.hidden: true
_InvtrySpclStkWBSElmntBscDataT,


@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_Product'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_Product'
_Material,
_Product,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_SoldProduct'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_SoldProduct'
_SoldMaterial,
_SoldProduct,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_SoldProductGroup_2'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_SoldProductGroup_2'
_MaterialGroup,
//@API.element.releaseState: #DEPRECATED              not allowed
//@API.element.successor:    '_SoldProductGroup_2'    not allowed
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_SoldProductGroup_2'
_SoldProductGroup,
_SoldProductGroup_2,

//@API.element.releaseState: #DEPRECATED             not allowed
//@API.element.successor:    '_ProductGroup_2'       not allowed
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ProductGroup_2'
_ProductGroup,
_ProductGroup_2,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_SalesDocument'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_SalesDocument'
_SalesOrder,
_SalesDocument,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_SalesDocumentItem'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_SalesDocumentItem'
_SalesOrderItem,
_SalesDocumentItem,


_BusinessArea,
_FunctionalArea,
_GLAccountInChartOfAccounts,
_GLAccountInCompanyCode,
_ChartOfAccounts,
_AccountingDocumentType,
_FinancialAccountType,
_DebitCreditCode,
_Plant,
_WorkPackageWorkItem,
_WorkPackage,
_Ledger,
_SourceLedger,
_Customer,
I_GLAccountLineItemRawData._CustomerCompany,
_CustomerGroup,
_Supplier,
I_GLAccountLineItemRawData._SupplierCompany,

//_Order,
_InternalOrder,
_Order,
I_GLAccountLineItemRawData._OriginOrder,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_PersonWorkAgreement_1'
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  '_PersonWorkAgreement_1'
_Employment,
_PersonWorkAgreement_1,

_FinancialTransactionType,
I_GLAccountLineItemRawData._BusinessTransactionCategory,
_BusinessTransactionType,
_ReferenceDocumentType,
_PredecessorReferenceDocType,

_PartnerCostCenter,
_CurrentPartnerCostCenter,
_PartnerProfitCenter,
_CurrentPartnerProfitCenter,
_PartnerBusinessArea,
_PartnerFunctionalArea,
_PartnerCompanyCode,
_PartnerSegment,

_AccountingDocumentCategory,

_PostingKey,
_SubLedgerAccLineItemType,

_User,

_EliminationProfitCenter,

_ControllingObject,

_GLAccountType,
_AlternativeGLAccount,
//_SenderGLAccount,
_CountryChartOfAccounts,

_PurchasingDocument,
_PurchasingDocumentItem,

_SpecialGLCode,
_TaxCode,
I_GLAccountLineItemRawData._TaxCountry,
_HouseBank,

_ClearingJrnlEntryFiscalYear,
_ClearingJournalEntry,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_ClearingJournalEntry'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ClearingJournalEntry'
_ClearingAccountingDocument,

_MasterFixedAsset,
_GroupMasterFixedAsset,
_FixedAsset,
_GroupFixedAsset,
I_GLAccountLineItemRawData._PartnerMasterFixedAsset,
I_GLAccountLineItemRawData._PartnerFixedAsset,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_InventorySpclStockValnType'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_InventorySpclStockValnType'
_InventorySpecialStockValnType,
_InventorySpclStockValnType,

_InventorySpecialStockType,
_InventorySpclStkSalesDocument,
_InventorySpclStkSalesDocItm,
_InventorySpecialStockSupplier,
_InventoryValuationType,
_OriginSenderObject,
_ControllingObjectClass,
_PartnerControllingObjectClass,
_OriginCostCenter,
_OriginProfitCenter,
_CostCtrActivityType,
_CurrentCostCtrActyType,
_OriginCostCtrActivityType,
_OrderCategory,
//_RelatedNetworkActivity,
//_PartnerProjectNetworkActivity,

_BusinessProcess,
_PartnerCostCtrActivityType,
_CurrentPartnerCostCtrActyType,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_PartnerOrder_2'
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  '_PartnerOrder_2'       
_PartnerOrder,
_PartnerOrder_2,   
_PartnerOrderCategory,
_PartnerSalesDocument,
_PartnerSalesDocumentItem,
_PartnerBusinessProcess,

_BillingDocumentType,

_SalesOrganization,
_DistributionChannel,
_Division,
_Fund,
_PartnerFund,
_FundsCenter,

_MovementCategory,
_AssetTransactionType,

_BudgetPeriod,

_CostOriginGroup,

_CustomerSupplierCountry,
_CustomerSupplierIndustryText,
_SalesDistrict,
_BillToParty,
_ShipToParty,

_FinancialManagementArea,
 //_FundedProgram

_HouseBankAccount,

_LogicalSystem,

_OperatingConcern,

_PartnerCompany,

_ProjectNetwork,

_PurReqValuationArea,

_BillableControl,

_LedgerCompanyCodeCrcyRoles,
_WorkCenter,
_OffsettingAccountType,
_OffsettingChartOfAccounts,
_OffsettingAccount,
_OffsettingAccountWithBP,

_ConditionContract,
_Equipment,
_FunctionalLocation,
_MaintenanceActivityType,
_MaintOrdPlngDegreeCode,
_PMNotificationPriorityType,
_PMNotificationPriority,
_MaintenanceOrderSubOperation,
_Assembly,
_SuperiorOrder,
_ServiceDocumentType,
_ServiceDocument,
_ServiceDocumentItem,
_PartnerServiceDocumentType,
_PartnerServiceDocument,
_PartnerServiceDocumentItem,
_ServiceContract,
_ServiceContractItem,
_ServiceContractType,
_TimeSheetOvertimeCat,

_AccrualObjectType,
_AccrualObject,
_AccrualSubobject,
_AccrualItemType,

_CreditRiskClass,
_FinValuationObjectType,

_SemTagGLAccount,

I_GLAccountLineItemRawData._CashLedgerCompanyCode,
I_GLAccountLineItemRawData._CashLedgerAccount,
I_GLAccountLineItemRawData._FundedProgram,
I_GLAccountLineItemRawData._Grant,
I_GLAccountLineItemRawData._PartnerGrant,
I_GLAccountLineItemRawData._PartnerBudgetPeriod,
I_GLAccountLineItemRawData._PubSecBudgetAccountCoCode,
I_GLAccountLineItemRawData._PubSecBudgetAccount,
I_GLAccountLineItemRawData._PubSecBudgetCnsmpnDate,
I_GLAccountLineItemRawData._PubSecBudgetCnsmpnFsclPeriod,
I_GLAccountLineItemRawData._PubSecBudgetCnsmpnFsclYear,
I_GLAccountLineItemRawData._PubSecBudgetCnsmpnType,
I_GLAccountLineItemRawData._PubSecBudgetCnsmpnAmtType,
_SponsoredProgram,
_SponsoredClass,

I_GLAccountLineItemRawData._ConsolidationUnit,
I_GLAccountLineItemRawData._PartnerConsolidationUnit,
I_GLAccountLineItemRawData._Company,
I_GLAccountLineItemRawData._ConsolidationChartOfAccounts,
I_GLAccountLineItemRawData._CnsldtnFinancialStatementItem,
I_GLAccountLineItemRawData._CnsldtnSubitemCategory,
I_GLAccountLineItemRawData._CnsldtnSubitem,     

I_GLAccountLineItemRawData._ProviderContract,
I_GLAccountLineItemRawData._ProviderContractItem,  

_OrganizationalChange,

// Just for Authorization Check!!! DO NOT USE!!! WILL BE DEPRECATED!!!
@API.element.releaseState: #DEPRECATED
@API.element.successor:    ''
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  ''
cast( '' as fis_brgru_glaccount)  as GLAccountAuthorizationGroup,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    ''
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  ''
cast( '' as fis_brgru_supplier)  as SupplierBasicAuthorizationGrp,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    ''
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  ''
cast( '' as fis_brgru_customer)  as CustomerBasicAuthorizationGrp,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    ''
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  ''
cast( '' as fis_brgru_acctgdoctype)  as AcctgDocTypeAuthorizationGroup,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    ''
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  ''
cast( '' as aufart) as OrderType,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    ''
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  ''
cast( '' as auart)  as SalesOrderType,

      //--[ GENERATED:012:GFBfhxvv7jY4pHq{eVxSQ0
      @Consumption.hidden: true
      _AccountingDocumentTypeText,
      @Consumption.hidden: true
      _BudgetPeriodText,
      @Consumption.hidden: true
      _BusinessTransactionTypeText,
      @Consumption.hidden: true
      _BusinessAreaText,
      @Consumption.hidden: true
      _PartnerBusinessAreaText,
      @Consumption.hidden: true
      _BusinessProcessText,
      @Consumption.hidden: true
      _PartnerBusinessProcessText,
      @Consumption.hidden: true
      _ChartOfAccountsText,
      @Consumption.hidden: true
      _CountryChartOfAccountsText,
      @Consumption.hidden: true
      _OffsettingChartOfAccountsText,
      @Consumption.hidden: true
      _PartnerCompanyCodeText,
      @Consumption.hidden: true
      _ControllingAreaText,
      @Consumption.hidden: true
      _CostAnalysisResourceText,
      @Consumption.hidden: true
      _CustomerText,
      @Consumption.hidden: true
      _EquipmentText,
      @Consumption.hidden: true
      _FinancialManagementAreaText,
      @Consumption.hidden: true
      _FinancialAccountTypeText,
      @Consumption.hidden: true
      _OffsettingAccountTypeText,
      @Consumption.hidden: true
      _FixedAssetText,
      @Consumption.hidden: true
      _GroupFixedAssetText,
      @Consumption.hidden: true
      _FunctionalLocationText,
      @Consumption.hidden: true
      _FundText,
      @Consumption.hidden: true
      _PartnerFundText,
      @Consumption.hidden: true
      _AlternativeGLAccountText,
      @Consumption.hidden: true
      _GLAcctInChartOfAccountsText,
      @Consumption.hidden: true
      _HouseBankAccountText,
@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_PartnerOrderText_2'
@VDM.lifecycle.status:     #DEPRECATED
@VDM.lifecycle.successor:  '_PartnerOrderText_2'      
      @Consumption.hidden: true
      _PartnerOrderText,
      @Consumption.hidden: true
      _PartnerOrderText_2,      
      @Consumption.hidden: true
      _LedgerText,
      @Consumption.hidden: true
      _SourceLedgerText,
      @Consumption.hidden: true
      _MaintenanceActivityTypeText,
      @Consumption.hidden: true
      _GroupMasterFixedAssetText,
      @Consumption.hidden: true
      _MasterFixedAssetText,
      @Consumption.hidden: true
      _OperatingConcernText,
      @Consumption.hidden: true
      _AssemblyText,
      @Consumption.hidden: true
      _ProductText,
      @Consumption.hidden: true
      _SoldProductText,
      @Consumption.hidden: true
      _ProjectNetworkText,

      @Consumption.hidden: true
      _PartnerSegmentText,
      @Consumption.hidden: true
      _SegmentText,
      @Consumption.hidden: true
      _InvtrySpclStockSupplierText,
      @Consumption.hidden: true
      _SupplierText,

      @Consumption.hidden: true
      _WorkPackageText,
      @Consumption.hidden: true
      _WorkPackageWorkItemText,
      @Consumption.hidden: true
      _DebitCreditCodeText,
      @Consumption.hidden: true
      _FunctionalAreaText,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_ProfitCenterTxt'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_ProfitCenterTxt'
@Consumption.hidden: true
_ProfitCenterText,
@Consumption.hidden: true
_ProfitCenterTxt,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_CostCenterTxt'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_CostCenterTxt'
@Consumption.hidden: true
_CostCenterText,
@Consumption.hidden: true
_CostCenterTxt,

@API.element.releaseState: #DEPRECATED
@API.element.successor:    '_GLAccountTxt'
@VDM.lifecycle.status:    #DEPRECATED
@VDM.lifecycle.successor: '_GLAccountTxt'
@Consumption.hidden: true
_GLAccountText,
@Consumption.hidden: true
_GLAccountTxt,

      @Consumption.hidden: true
      _CompanyCodeText,
      @Consumption.hidden: true
      _OffsettingAccountText
      // ]--GENERATED


//_Extension  Extensions must be local

}
where ( I_GLAccountLineItemRawData.FiscalPeriod > '000' ) or
      ( I_GLAccountLineItemRawData.FiscalPeriod = '000'  and ( I_GLAccountLineItemRawData.AccountingDocumentCategory = 'J' or I_GLAccountLineItemRawData.AccountingDocumentCategory = 'L' ) )

// This view (and Line Item Browser) reads the following items:
//FiscalPeriod     AccountingDocumentCategory              GLRecordType
//-----------------------------------------------------------------------------
//  >000           all  (including C for migration)        all actual items
//  =000                    J                                    5
//  =000                    L                                 0 and 5        (since 20210225)

//This view does NOT read:
//  =000                    C                                 0 and 5     (independent of PostingDate)
```
