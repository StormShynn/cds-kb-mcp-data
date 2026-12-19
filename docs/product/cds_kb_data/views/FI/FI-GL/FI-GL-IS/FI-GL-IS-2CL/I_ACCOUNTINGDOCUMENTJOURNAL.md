---
name: I_ACCOUNTINGDOCUMENTJOURNAL
description: "Accounting DocumentUMENTJOURNAL"
semantic_vi: "View I_ACCOUNTINGDOCUMENTJOURNAL hiển thị dữ liệu nhật ký tài khoản kế toán, được sử dụng để theo dõi và quản lý các giao dịch tài chính trong một công ty. Nó thường được sử dụng trong kế toán và báo cáo tài chính."
keywords:
  - "accounting document"
  - "tài khoản kế toán"
  - "financial transaction"
  - "giao dịch tài chính"
  - "journal entry"
  - "nhật ký tài khoản"
  - "accounting document journal"
  - "tài khoản kế toán nhật ký"
  - "sap fi-gl"
  - "fi-gl-is-2cl"
  - "financial accounting"
  - "kế toán tài chính"
semantic_en: "The I_ACCOUNTINGDOCUMENTJOURNAL view exposes accounting document journal data, which is used to track and manage financial transactions in a company. It is typically used in financial accounting and reporting."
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
  - accounting-document
  - document
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_ACCOUNTINGDOCUMENTJOURNAL

**Accounting DocumentUMENTJOURNAL**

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
| `CompanyCode` | ✓ | |  |  | `CHAR(4)` | Company Code |
| `AccountingDocument` | ✓ | |  |  | `CHAR(10)` | Journal Entry |
| `Ledger` | ✓ | |  |  | `CHAR(2)` | Ledger in General Ledger Accounting |
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `LedgerGLLineItem` | ✓ | |  |  | `CHAR(6)` | General Ledger Journal Entry Line Item |
| `FiscalPeriod` |  | |  |  | `NUMC(3)` | Fiscal Period |
| `PostingDate` |  | |  |  | `DATS(8)` | Posting Date |
| `CreationDate` |  | |  |  | `DATS(8)` | Creation Date |
| `CreationDateTime` |  | |  |  | `DEC(15)` | Creation Date Time |
| `AccountingDocumentType` |  | |  |  | `CHAR(2)` | Journal Entry Type |
| `AccountingDocCreatedByUser` |  | |  |  | `CHAR(12)` | User that created the journal entry |
| `GLAccount` |  | |  |  | `CHAR(10)` | G/L Account |
| `PostingKey` |  | |  |  | `CHAR(2)` | Posting Key |
| `FinancialTransactionType` |  | |  |  | `CHAR(3)` | Financial Transaction Type |
| `Segment` |  | |  |  | `CHAR(10)` | Segment for Segmental Reporting |
| `ProfitCenter` |  | |  |  | `CHAR(10)` | Profit Center |
| `BalanceTransactionCurrency` |  | |  |  | `CUKY(5)` | Balance Transaction Currency |
| `CompanyCodeCurrency` |  | |  |  | `CUKY(5)` | Company Code Currency |
| `DebitAmountInCoCodeCrcy` |  | |  |  | `CURR(23)` | Debit Amount in Company Code Currency |
| `CreditAmountInCoCodeCrcy` |  | |  |  | `CURR(23)` | Credit Amount in Company Code Currency |
| `FunctionalCurrency` |  | |  |  | `CUKY(5)` | Functional Currency |
| `DebitAmountInFunctionalCrcy` |  | |  |  | `CURR(23)` | Debit Amount in Functional Currency |
| `CreditAmountInFunctionalCrcy` |  | |  |  | `CURR(23)` | Credit Amount in Functional Currency |
| `DebitAmountInTransCrcy` |  | |  |  | `CURR(23)` | Debit Amount in Transaction Currency |
| `CreditAmountInTransCrcy` |  | |  |  | `CURR(23)` | Credit Amount in Transaction Currency |
| `CreditAmountInBalanceTransCrcy` |  | |  |  | `CURR(23)` | Credit Amount in Balance Transaction Currency |
| `DebitAmountInBalanceTransCrcy` |  | |  |  | `CURR(23)` | Debit Amount in Balance Transaction Currency |
| `BaseUnit` |  | |  |  | `UNIT(3)` | Base Unit of Measure |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Transaction Currency |
| `AccountingDocumentItem` |  | |  |  | `NUMC(3)` | Journal Entry Posting View Item |
| `AccountingDocumentCategory` |  | |  |  | `CHAR(1)` | Journal Entry Category |
| `AccountAssignmentNumber` |  | |  |  | `NUMC(2)` | Account Assignment Number |
| `AccountAssignmentType` |  | |  |  | `CHAR(2)` | Account Assignment Type |
| `AccountAssignment` |  | |  |  | `CHAR(30)` | Account Assignment |
| `AssetValueDate` |  | |  |  | `DATS(8)` | Asset Value Date |
| `AssetTransactionType` |  | |  |  | `CHAR(3)` | Asset Transaction Type |
| `AssetAcctTransClassfctn` |  | |  |  | `CHAR(2)` | Transaction Type Category |
| `AlternativeGLAccount` |  | |  |  | `CHAR(10)` | Alternative G/L Account Number In Company Code |
| `AssignmentReference` |  | |  |  | `CHAR(18)` | Assignment Reference |
| `AssetDepreciationArea` |  | |  |  | `NUMC(2)` | Asset Depreciation Area (Real or Derived) |
| `BudgetPeriod` |  | |  |  | `CHAR(10)` | Budget Period |
| `BusinessProcess` |  | |  |  | `CHAR(12)` | Business Process |
| `BusinessTransactionType` |  | |  |  | `CHAR(4)` | Business Transaction Type |
| `BillingDocumentType` |  | |  |  | `CHAR(4)` | Billing Type |
| `BusinessArea` |  | |  |  | `CHAR(4)` | Business Area |
| `ControllingObjectDebitType` |  | |  |  | `NUMC(1)` | Controlling Object Debit Type |
| `ClearingDate` |  | |  |  | `DATS(8)` | Clearing Date |
| `ClearingAccountingDocument` |  | |  |  | `CHAR(10)` | Clearing Journal Entry (Deprecated) |
| `ClearingDocFiscalYear` |  | |  |  | `NUMC(4)` | Fiscal Year of Clearing Journal Entry (Deprecated) |
| `Customer` |  | |  |  | `CHAR(10)` | Customer Number |
| `ChartOfAccounts` |  | |  |  | `CHAR(4)` | Chart of Accounts |
| `CustomerGroup` |  | |  |  | `CHAR(2)` | Customer Group |
| `ControllingArea` |  | |  |  | `CHAR(4)` | Controlling Area |
| `CostCenter` |  | |  |  | `CHAR(10)` | Cost Center |
| `CountryChartOfAccounts` |  | |  |  | `CHAR(4)` | Alternative Chart of Accounts for Country/Region |
| `CostObject` |  | |  |  | `CHAR(12)` | Cost Object |
| `CostEstimate` |  | |  |  | `NUMC(12)` | Cost Estimate |
| `CustomerServiceNotification` |  | |  |  | `CHAR(12)` | Customer Service Notification |
| `ControllingObjectClass` |  | |  |  | `CHAR(2)` | Controlling Object Class |
| `CostCtrActivityType` |  | |  |  | `CHAR(6)` | Activity Type |
| `DepreciationFiscalPeriod` |  | |  |  | `NUMC(3)` | Fiscal Period of Depreciation |
| `DistributionChannel` |  | |  |  | `CHAR(2)` | Distribution Channel |
| `DocumentItemText` |  | |  |  | `CHAR(50)` | Item Text |
| `DocumentDate` |  | |  |  | `DATS(8)` | Journal Entry Date |
| `DebitCreditCode` |  | |  |  | `CHAR(1)` | Debit/Credit Code |
| `EliminationProfitCenter` |  | |  |  | `CHAR(10)` | Elimination Profit Center |
| `FunctionalArea` |  | |  |  | `CHAR(16)` | Functional Area |
| `FiscalYearVariant` |  | |  |  | `CHAR(2)` | Fiscal Year Variant |
| `FiscalYearPeriod` |  | |  |  | `NUMC(7)` | Fiscal Year Period |
| `FreeDefinedCurrency1` |  | |  |  | `CUKY(5)` | Freely Defined Currency 1 |
| `FreeDefinedCurrency2` |  | |  |  | `CUKY(5)` | Freely Defined Currency 2 |
| `FreeDefinedCurrency3` |  | |  |  | `CUKY(5)` | Freely Defined Currency 3 |
| `FinancialManagementArea` |  | |  |  | `CHAR(4)` | Financial Management Area |
| `Fund` |  | |  |  | `CHAR(10)` | Fund |
| `FollowOnDocumentType` |  | |  |  | `CHAR(1)` | Follow-On Document Type |
| `FinancialAccountType` |  | |  |  | `CHAR(1)` | Account Type |
| `FixedAsset` |  | |  |  | `CHAR(4)` | Asset Subnumber |
| `GrantID` |  | |  |  | `CHAR(20)` | Grant |
| `GLAccountType` |  | |  |  | `CHAR(1)` | Type of a General Ledger Account |
| `GroupMasterFixedAsset` |  | |  |  | `CHAR(12)` | Group Asset |
| `GroupFixedAsset` |  | |  |  | `CHAR(4)` | Group Asset Subnumber |
| `HouseBank` |  | |  |  | `CHAR(5)` | House Bank Key |
| `HouseBankAccount` |  | |  |  | `CHAR(5)` | House Bank Account |
| `InvoiceReference` |  | |  |  | `CHAR(10)` | Invoice Reference |
| `InvoiceReferenceFiscalYear` |  | |  |  | `NUMC(4)` | Invoice Reference Fiscal Year |
| `InvoiceItemReference` |  | |  |  | `NUMC(3)` | Invoice Item Reference |
| `InventorySpecialStockValnType` |  | |  |  | `CHAR(1)` | Inventory Special Stock Valuation Type (Deprecated) |
| `InventorySpecialStockType` |  | |  |  | `CHAR(1)` | Inventory Special Stock Type |
| `InventoryValuationType` |  | |  |  | `CHAR(10)` | Inventory Valuation Type |
| `InventorySpclStkSalesDocument` |  | |  |  | `CHAR(10)` | Inventory Special Stock Sales Document |
| `InventorySpclStkSalesDocItm` |  | |  |  | `NUMC(6)` | Inventory Special Stock Sales Document Item |
| `InventorySpclStockWBSElement` |  | |  |  | `CHAR(24)` | Inventory Special Stock WBS Element |
| `InventorySpecialStockSupplier` |  | |  |  | `CHAR(10)` | Supplier of Inventory Special Stock |
| `IsReversal` |  | |  |  | `CHAR(1)` | Indicator: Item is Reversing Another Item |
| `IsReversed` |  | |  |  | `CHAR(1)` | Indicator: Item is Reversed |
| `IsSettlement` |  | |  |  | `CHAR(1)` | Indicator: Item is Settling or Transferring Another Item |
| `IsSettled` |  | |  |  | `CHAR(1)` | Indicator: Line Item is Settled or Transferred |
| `IsOpenItemManaged` |  | |  |  | `CHAR(1)` | Managed on an Open Item Basis |
| `JointVenture` |  | |  |  | `CHAR(6)` | Joint Venture |
| `JointVentureEquityGroup` |  | |  |  | `CHAR(3)` | Joint Venture Equity Group |
| `JointVentureCostRecoveryCode` |  | |  |  | `CHAR(2)` | Joint Venture Cost Recovery Code |
| `JointVentureEquityType` |  | |  |  | `CHAR(3)` | Joint Venture Equity Type |
| `LedgerFiscalYear` |  | |  |  | `NUMC(4)` | Fiscal Year of Ledger |
| `LogicalSystem` |  | |  |  | `CHAR(10)` | Logical System |
| `LineItemIsCompleted` |  | |  |  | `CHAR(1)` | Indicator: Line Item is Completed |
| `MaterialGroup` |  | |  |  | `CHAR(9)` | Product Sold Group (Deprecated) |
| `Material` |  | |  |  | `CHAR(40)` | Material Number |
| `MasterFixedAsset` |  | |  |  | `CHAR(12)` | Fixed Asset (Main Asset Number) |
| `OffsettingAccount` |  | |  |  | `CHAR(10)` | Offsetting Account |
| `OffsettingAccountType` |  | |  |  | `CHAR(1)` | Offsetting Account Type |
| `OriginCostCenter` |  | |  |  | `CHAR(10)` | Origin Cost Center |
| `OriginCostCtrActivityType` |  | |  |  | `CHAR(6)` | Origin Cost Center Activity Type |
| `OrderID` |  | |  |  | `CHAR(12)` | Order ID |
| `OrderCategory` |  | |  |  | `NUMC(2)` | Order Category |
| `OperatingConcern` |  | |  |  | `CHAR(4)` | Operating Concern |
| `OrganizationDivision` |  | |  |  | `CHAR(2)` | Division |
| `OriginObjectType` |  | |  |  | `NUMC(2)` | Type of Origin Object |
| `Plant` |  | |  |  | `CHAR(4)` | Plant |
| `PurchasingDocument` |  | |  |  | `CHAR(10)` | Purchasing Document |
| `PurchasingDocumentItem` |  | |  |  | `NUMC(5)` | Purchasing Document Item |
| `PersonnelNumber` |  | |  |  | `NUMC(8)` | Personnel Number |
| `PartnerCompanyCode` |  | |  |  | `CHAR(4)` | Partner Company Code |
| `PartnerControllingObjectClass` |  | |  |  | `CHAR(2)` | Partner Controlling Object Class |
| `Project` |  | |  |  | `CHAR(24)` | Project |
| `ProjectNetwork` |  | |  |  | `CHAR(12)` | Network Number for Account Assignment |
| `PartnerCostCtrActivityType` |  | |  |  | `CHAR(6)` | Partner Cost Center Activity Type |
| `PartnerOrder` |  | |  |  | `CHAR(12)` | Partner Order (Deprecated) |
| `PartnerOrder_2` |  | |  |  | `CHAR(12)` | Partner Order |
| `PartnerOrderCategory` |  | |  |  | `NUMC(2)` | Partner Order Category |
| `PartnerWBSElement` |  | |  |  | `CHAR(24)` | Partner WBS Element |
| `PartnerProject` |  | |  |  | `CHAR(24)` | Partner Project |
| `PartnerSalesDocument` |  | |  |  | `CHAR(10)` | Partner Sales Document |
| `PartnerSalesDocumentItem` |  | |  |  | `NUMC(6)` | Partner Sales Document Item |
| `PartnerAccountAssignment` |  | |  |  | `CHAR(30)` | Partner Account Assignment |
| `PartnerAccountAssignmentType` |  | |  |  | `CHAR(2)` | Partner Account Assignment Type |
| `PartnerProjectNetwork` |  | |  |  | `CHAR(12)` | Partner Project Network |
| `PartnerProjectNetworkActivity` |  | |  |  | `CHAR(4)` | Partner Project Network Activity |
| `PartnerBusinessProcess` |  | |  |  | `CHAR(12)` | Partner Business Process |
| `PartnerCostObject` |  | |  |  | `CHAR(12)` | Partner Cost Object |
| `PartnerCostCenter` |  | |  |  | `CHAR(10)` | Partner Cost Center |
| `PartnerProfitCenter` |  | |  |  | `CHAR(10)` | Partner Profit Center |
| `PartnerFunctionalArea` |  | |  |  | `CHAR(16)` | Partner Functional Area |
| `PartnerBusinessArea` |  | |  |  | `CHAR(4)` | Partner Business Area |
| `PartnerCompany` |  | |  |  | `CHAR(6)` | Company ID of Trading Partner |
| `PartnerSegment` |  | |  |  | `CHAR(10)` | Partner Segment for Segmental Reporting |
| `PredecessorReferenceDocType` |  | |  |  | `CHAR(5)` | Predecessor Reference Document Type |
| `PredecessorReferenceDocCntxt` |  | |  |  | `CHAR(10)` | Predecessor Reference Document Context |
| `PredecessorReferenceDocument` |  | |  |  | `CHAR(10)` | Predecessor Reference Document |
| `PredecessorReferenceDocItem` |  | |  |  | `NUMC(6)` | Predecessor Reference Document Item |
| `PartnerFund` |  | |  |  | `CHAR(10)` | Partner Fund |
| `PartnerGrant` |  | |  |  | `CHAR(20)` | Partner Grant |
| `PartnerBudgetPeriod` |  | |  |  | `CHAR(10)` | FM: Partner Budget Period |
| `QuantityIsIncomplete` |  | |  |  | `NUMC(1)` | Indicator: Quantity is Incomplete |
| `RelatedNetworkActivity` |  | |  |  | `CHAR(4)` | Related Network Activity |
| `ReferencePurchaseOrderCategory` |  | |  |  | `NUMC(3)` | Category of Reference Purchase Order |
| `ReferenceDocumentContext` |  | |  |  | `CHAR(10)` | Reference Document Context |
| `ReferenceDocument` |  | |  |  | `CHAR(10)` | Reference Doc. Number |
| `ReferenceDocumentType` |  | |  |  | `CHAR(5)` | Reference Document Type |
| `ReferenceDocumentItem` |  | |  |  | `NUMC(6)` | Reference Document Item |
| `ReferenceDocumentItemGroup` |  | |  |  | `NUMC(6)` | Reference Document Item Group |
| `ReversalReferenceDocumentCntxt` |  | |  |  | `CHAR(10)` | Reversal Reference Document Context |
| `ReversalReferenceDocument` |  | |  |  | `CHAR(10)` | Reversal Reference Document |
| `SoldMaterial` |  | |  |  | `CHAR(40)` | Sold Material |
| `SourceLedger` |  | |  |  | `CHAR(2)` | Source Ledger |
| `SenderGLAccount` |  | |  |  | `CHAR(10)` | Sender G/L Account |
| `SenderAccountAssignment` |  | |  |  | `CHAR(30)` | Sender Account Assignment |
| `SenderAccountAssignmentType` |  | |  |  | `CHAR(2)` | Account Assignment Type in Sender System |
| `SalesOrder` |  | |  |  | `CHAR(10)` | Sales Order |
| `SalesOrderItem` |  | |  |  | `NUMC(6)` | Sales Order Item |
| `SpecialGLCode` |  | |  |  | `CHAR(1)` | Special G/L Indicator |
| `SalesOrganization` |  | |  |  | `CHAR(4)` | Sales Organization |
| `SettlementReferenceDate` |  | |  |  | `DATS(8)` | Settlement Reference Date |
| `TransactionTypeDetermination` |  | |  |  | `CHAR(3)` | Transaction Key |
| `TaxCode` |  | |  |  | `CHAR(2)` | Tax on Sales/Purchases Code |
| `ValuationArea` |  | |  |  | `CHAR(4)` | Valuation Area |
| `Supplier` |  | |  |  | `CHAR(10)` | Supplier |
| `WBSElement` |  | |  |  | `CHAR(24)` | WBS Element |
| `PartnerProjectExternalID` |  | |  |  | `CHAR(24)` | Partner Project External ID |
| `WBSElementExternalID` |  | |  |  | `CHAR(24)` | WBS Element External ID |
| `InvtrySpclStockWBSElmntExtID` |  | |  |  | `CHAR(24)` | Inventory Special Stock WBS Element External ID |
| `ProjectExternalID` |  | |  |  | `CHAR(24)` | Project External ID |
| `PartnerWBSElementExternalID` |  | |  |  | `CHAR(24)` | Partner WBS Element External ID |
| `CostCenterHierarchyNode` |  | |  | `cast('' as fis_cctr_hrynid_50)` | `CHAR(50)` | Cost Center Hierarchy Node |
| `CostCenterHierarchy` |  | |  | `cast('' as fis_cctr_hryid_42)` | `CHAR(42)` | Cost Center Hierarchy |
| `GLAccountHierarchyNode` |  | |  | `cast('' as fis_glacct_hrynid_50)` | `CHAR(50)` | G/L Account Hierarchy Node |
| `GLAccountHierarchy` |  | |  | `cast('' as fis_glaccthier)` | `CHAR(42)` | G/L Account Hierarchy |
| `ProfitCenterHierarchyNode` |  | |  | `cast('' as fis_cctr_hrynid_50)` | `CHAR(50)` | Cost Center Hierarchy Node |
| `ProfitCenterHierarchy` |  | |  | `cast('' as fis_prctr_hryid_42 )` | `CHAR(42)` | Profit Center Hierarchy |
| `DocumentReferenceID` |  | | `_JournalEntry` | `DocumentReferenceID` | `CHAR(16)` | Document Reference ID |
| `AccountingDocumentHeaderText` |  | | `_JournalEntry` | `AccountingDocumentHeaderText` | `CHAR(25)` | Document Header Text |
| `_LedgerText` | | ✓ | | | | |
| `_Ledger` | | ✓ | | | | |
| `_JournalEntry` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_CompanyCodeCurrency` | | ✓ | | | | |
| `_FunctionalCurrency` | | ✓ | | | | |
| `_BalanceTransactionCurrency` | | ✓ | | | | |
| `_TransactionCurrency` | | ✓ | | | | |
| `_FreeDefinedCurrency1` | | ✓ | | | | |
| `_FreeDefinedCurrency2` | | ✓ | | | | |
| `_FreeDefinedCurrency3` | | ✓ | | | | |
| `_GLAccountInCompanyCode` | | ✓ | | | | |
| `_Supplier` | | ✓ | | | | |
| `_Customer` | | ✓ | | | | |
| `_AccountingDocumentType` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_LedgerText` | `I_LedgerText` | [0..*] |
| `_Extension` | `E_JournalEntryItem` | [1..1] |

## Source Code

```abap
@AbapCatalog: { sqlViewName: 'IFIACCDOCJRNL',
                buffering.status: #NOT_ALLOWED,
//                compiler.compareFilter: true,
                preserveKey: true }
@AccessControl: { privilegedAssociations: ['_LedgerText'],
                  authorizationCheck: #CHECK,
                  personalData.blocking: #REQUIRED }
@Analytics: { dataCategory: #CUBE }
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'Journal'
@ObjectModel: { representativeKey: 'LedgerGLLineItem',
                usageType: { sizeCategory: #XXL,
                             dataClass:  #MIXED,
                             serviceQuality: #D },
                supportedCapabilities: [#ANALYTICAL_PROVIDER, #EXTRACTION_DATA_SOURCE],
                modelingPattern: #ANALYTICAL_CUBE }
@Metadata: { allowExtensions: true,
             ignorePropagatedAnnotations: true }
@VDM.viewType: #COMPOSITE
@Consumption.dbHints: ['USE_HEX_PLAN','NO_JOIN_THRU_AGGR']
@AccessControl.auditFilter: #ENABLED

@Analytics.dataExtraction.enabled: true
@ObjectModel.sapObjectNodeType.name: 'GeneralLedgerAccountLineItem'

define view I_AccountingDocumentJournal
  with parameters
    @Consumption.hidden: true
    @Environment.systemField: #SYSTEM_LANGUAGE
    P_Language : sylangu
  as select from I_JournalEntryItemCube

  //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
  association [0..*] to I_LedgerText       as _LedgerText on  $projection.Ledger = _LedgerText.Ledger
  // ]--GENERATED
  association [1..1] to E_JournalEntryItem as _Extension  on  $projection.SourceLedger       = _Extension.SourceLedger
                                                          and $projection.CompanyCode        = _Extension.CompanyCode
                                                          and $projection.FiscalYear         = _Extension.FiscalYear
                                                          and $projection.AccountingDocument = _Extension.AccountingDocument
                                                          and $projection.LedgerGLLineItem   = _Extension.LedgerGLLineItem
{
      //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CompanyCodeStdVH',
                     element: 'CompanyCode' }
        }]
      // ]--GENERATED
      @ObjectModel.foreignKey.association: '_CompanyCode'
  key CompanyCode,
      //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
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
  key AccountingDocument,
      //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_LedgerStdVH',
                     element: 'Ledger' }
        }]
      @ObjectModel.text.association: '_LedgerText'
      // ]--GENERATED
      @ObjectModel.foreignKey.association: '_Ledger'
  key Ledger,
      @ObjectModel.foreignKey.association: '_FiscalYear'
  key FiscalYear,
  key LedgerGLLineItem,

      FiscalPeriod,

      PostingDate,

      CreationDate,
      CreationDateTime,

      AccountingDocumentType,

      AccountingDocCreatedByUser,

      GLAccount,


      _GLAccountInChartOfAccounts._Text[1:Language = :P_Language].GLAccountName,


      PostingKey,

      FinancialTransactionType,

      Segment,

      ProfitCenter,

      @ObjectModel.foreignKey.association: '_BalanceTransactionCurrency'
      @Semantics.currencyCode: true
      BalanceTransactionCurrency,

      @ObjectModel.foreignKey.association: '_CompanyCodeCurrency'
      @Semantics.currencyCode: true
      CompanyCodeCurrency,

      @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
      @DefaultAggregation: #SUM
      DebitAmountInCoCodeCrcy,

      @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
      @DefaultAggregation: #SUM
      CreditAmountInCoCodeCrcy,

      ////////////////////////////////////
      // NEW
      @ObjectModel.foreignKey.association: '_FunctionalCurrency'
      @Semantics.currencyCode:true
      FunctionalCurrency,

      @Semantics: { amount : {currencyCode: 'FunctionalCurrency'} }
      @DefaultAggregation: #SUM
      DebitAmountInFunctionalCrcy,

      @Semantics: { amount : {currencyCode: 'FunctionalCurrency'} }
      @DefaultAggregation: #SUM
      CreditAmountInFunctionalCrcy,
      ////////////////////////////////////


      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      @DefaultAggregation: #SUM
      DebitAmountInTransCrcy,

      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      @DefaultAggregation: #SUM
      CreditAmountInTransCrcy,

      @DefaultAggregation: #SUM
      @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
      CreditAmountInBalanceTransCrcy,

      @DefaultAggregation: #SUM
      @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
      DebitAmountInBalanceTransCrcy,

      BaseUnit,

      @ObjectModel.foreignKey.association: '_TransactionCurrency'
      @Semantics.currencyCode: true
      TransactionCurrency,


      AccountingDocumentItem,


      AccountingDocumentCategory,


      AccountAssignmentNumber,


      AccountAssignmentType,


      AccountAssignment,


      AssetValueDate,


      AssetTransactionType,


      AssetAcctTransClassfctn,


      AlternativeGLAccount,


      AssignmentReference,


      AssetDepreciationArea,


      BudgetPeriod,


      BusinessProcess,


      BusinessTransactionType,


      BillingDocumentType,


      BusinessArea,


      ControllingObjectDebitType,


      ClearingDate,


      ClearingAccountingDocument,


      ClearingDocFiscalYear,


      Customer,


      ChartOfAccounts,


      CustomerGroup,


      ControllingArea,


      CostCenter,


      CountryChartOfAccounts,


      CostObject,


      CostEstimate,


      CustomerServiceNotification,


      ControllingObjectClass,


      CostCtrActivityType,


      DepreciationFiscalPeriod,


      DistributionChannel,


      DocumentItemText,


      DocumentDate,


      DebitCreditCode,


      EliminationProfitCenter,



      FunctionalArea,


      FiscalYearVariant,


      FiscalYearPeriod,


      @ObjectModel.foreignKey.association: '_FreeDefinedCurrency1'
      @Semantics.currencyCode:true
      FreeDefinedCurrency1,


      @ObjectModel.foreignKey.association: '_FreeDefinedCurrency2'
      @Semantics.currencyCode:true
      FreeDefinedCurrency2,


      @ObjectModel.foreignKey.association: '_FreeDefinedCurrency3'
      @Semantics.currencyCode:true
      FreeDefinedCurrency3,

      FinancialManagementArea,

      Fund,

      FollowOnDocumentType,


      FinancialAccountType,
      FixedAsset,

      GrantID,
      GLAccountType,
      GroupMasterFixedAsset,
      GroupFixedAsset,

      HouseBank,
      HouseBankAccount,

      InvoiceReference,
      InvoiceReferenceFiscalYear,
      InvoiceItemReference,
      InventorySpecialStockValnType,
      InventorySpecialStockType,
      InventoryValuationType,
      InventorySpclStkSalesDocument,
      InventorySpclStkSalesDocItm,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor:   'InvtrySpclStockWBSElmntExtID'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'InvtrySpclStockWBSElmntExtID'
      InventorySpclStockWBSElement,
      InventorySpecialStockSupplier,
      //        @Semantics.booleanIndicator
      IsReversal,
      //        @Semantics.booleanIndicator
      IsReversed,
      //        @Semantics.booleanIndicator
      IsSettlement,
      //        @Semantics.booleanIndicator
      IsSettled,
      //        @Semantics.booleanIndicator
      IsOpenItemManaged,

      JointVenture,
      JointVentureEquityGroup,
      JointVentureCostRecoveryCode,
      JointVentureEquityType,

      LedgerFiscalYear,
      LogicalSystem,
      LineItemIsCompleted,

      MaterialGroup,
      Material,
      MasterFixedAsset,

      OffsettingAccount,
      OffsettingAccountType,
      OriginCostCenter,
      OriginCostCtrActivityType,
      OrderID,
      OrderCategory,
      OperatingConcern,
      OrganizationDivision,
      OriginObjectType,

      Plant,
      PurchasingDocument,
      PurchasingDocumentItem,
      PersonnelNumber,
      PartnerCompanyCode,
      PartnerControllingObjectClass,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor:    'ProjectExternalID'
      @VDM.lifecycle.status:     #DEPRECATED
      @VDM.lifecycle.successor:  'ProjectExternalID'
      Project,
      ProjectNetwork,
      PartnerCostCtrActivityType,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor:   'PartnerOrder_2'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'PartnerOrder_2'
      PartnerOrder,
      @Analytics.internalName: #LOCAL
      PartnerOrder_2,
      PartnerOrderCategory,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor:   'PartnerWBSElementExternalID'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'PartnerWBSElementExternalID'
      PartnerWBSElement,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor:   'PartnerProjectExternalID'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'PartnerProjectExternalID'
      PartnerProject,
      PartnerSalesDocument,
      PartnerSalesDocumentItem,
      PartnerAccountAssignment,
      PartnerAccountAssignmentType,
      PartnerProjectNetwork,
      PartnerProjectNetworkActivity,
      PartnerBusinessProcess,
      PartnerCostObject,
      PartnerCostCenter,
      PartnerProfitCenter,
      PartnerFunctionalArea,
      PartnerBusinessArea,
      PartnerCompany,
      PartnerSegment,
      PredecessorReferenceDocType,
      PredecessorReferenceDocCntxt,
      PredecessorReferenceDocument,
      PredecessorReferenceDocItem,
      PartnerFund,
      PartnerGrant,
      PartnerBudgetPeriod,

      QuantityIsIncomplete,

      RelatedNetworkActivity,
      ReferencePurchaseOrderCategory,
      ReferenceDocumentContext,
      ReferenceDocument,
      ReferenceDocumentType,
      ReferenceDocumentItem,
      ReferenceDocumentItemGroup,
      ReversalReferenceDocumentCntxt,
      ReversalReferenceDocument,

      SoldMaterial,
      SourceLedger,
      SenderGLAccount,
      SenderAccountAssignment,
      SenderAccountAssignmentType,
      SalesOrder,
      SalesOrderItem,
      SpecialGLCode,
      SalesOrganization,
      SettlementReferenceDate,

      _Segment._Text[1:Language = :P_Language].SegmentName,


      _AccountingDocumentType._Text[1:Language = :P_Language].AccountingDocumentTypeName,
      TransactionTypeDetermination,
      TaxCode,

      ValuationArea,
      Supplier,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor:   'WBSElementExternalID'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'WBSElementExternalID'
      WBSElement,
      PartnerProjectExternalID,
      WBSElementExternalID,
      InvtrySpclStockWBSElmntExtID,
      ProjectExternalID,
      PartnerWBSElementExternalID,
      cast('' as fis_cctr_hrynid_50)   as CostCenterHierarchyNode,
      cast('' as fis_cctr_hryid_42)    as CostCenterHierarchy,
      cast('' as fis_glacct_hrynid_50) as GLAccountHierarchyNode,
      cast('' as fis_glaccthier)       as GLAccountHierarchy,
      cast('' as fis_cctr_hrynid_50)   as ProfitCenterHierarchyNode,
      cast('' as fis_prctr_hryid_42 )     as ProfitCenterHierarchy,
      _JournalEntry.DocumentReferenceID,
      _Ledger,
      _JournalEntry.AccountingDocumentHeaderText,
      _JournalEntry,
      _FiscalYear,
      _CompanyCode,
      _CompanyCodeCurrency,
      _FunctionalCurrency,
      _BalanceTransactionCurrency,
      _TransactionCurrency,
      _FreeDefinedCurrency1,
      _FreeDefinedCurrency2,
      _FreeDefinedCurrency3,
      _GLAccountInCompanyCode,
      _Supplier,
      _Customer,
      _AccountingDocumentType,
      //--[ GENERATED:012:29JlHNUf7jY4ioM8lnJMdG
      @Consumption.hidden: true
      _LedgerText
      // ]--GENERATED

}
where
  AccountingDocumentCategory <> 'C';
```
