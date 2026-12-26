---
name: I_FINSGLAVGDAILYBALKEYFIGC
description: "Finsglavgdailybalkeyfigc"
app_component: FI-GL-GL-ADB-2CL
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
  - FI-GL-GL
  - interface-view
  - component:FI-GL-GL-ADB-2CL
  - lob:Finance
---
# I_FINSGLAVGDAILYBALKEYFIGC

**Finsglavgdailybalkeyfigc**

| Property | Value |
|---|---|
| App Component | `FI-GL-GL-ADB-2CL` |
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
| `Ledger` | ✓ | |  |  | `CHAR(2)` | Source Ledger |
| `CompanyCode` | ✓ | |  |  | `CHAR(4)` | Company Code |
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `AccountingDocument` | ✓ | |  |  | `CHAR(10)` | Document Number of an Accounting Document |
| `LedgerGLLineItem` | ✓ | |  |  | `CHAR(6)` | Six-Character General Ledger Line Item |
| `LedgerFiscalYear` |  | |  |  | `NUMC(4)` | Fiscal Year of Ledger |
| `GLRecordType` |  | |  |  | `CHAR(1)` | Record Type |
| `GLAccount` |  | |  |  | `CHAR(10)` | G/L Account |
| `BusinessArea` |  | |  |  | `CHAR(4)` | Business Area |
| `PartnerBusinessArea` |  | |  |  | `CHAR(4)` | Trading Partner's Business Area |
| `AccountingDocumentCategory` |  | |  |  | `CHAR(1)` | Document Status |
| `CostCenter` |  | |  |  | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  |  | `CHAR(10)` | Profit Center |
| `FunctionalArea` |  | |  |  | `CHAR(16)` | Functional Area |
| `ControllingArea` |  | |  |  | `CHAR(4)` | Controlling Area |
| `Segment` |  | |  |  | `CHAR(10)` | Segment for Segmental Reporting |
| `PartnerCostCenter` |  | |  |  | `CHAR(10)` | Partner Cost Center |
| `PartnerProfitCenter` |  | |  |  | `CHAR(10)` | Partner Profit Center |
| `PartnerFunctionalArea` |  | |  |  | `CHAR(16)` | Partner Functional Area |
| `PartnerCompany` |  | |  |  | `CHAR(6)` | Company ID of Trading Partner |
| `FiscalPeriod` |  | |  |  | `NUMC(3)` | Posting Period |
| `FiscalYearVariant` |  | |  |  | `CHAR(2)` | Fiscal Year Variant |
| `FiscalYearPeriod` |  | |  |  | `NUMC(7)` | Fiscal Year Period |
| `AccountingDocumentType` |  | |  |  | `CHAR(2)` | Journal Entry Type |
| `PostingKey` |  | |  |  | `CHAR(2)` | Posting Key |
| `ChartOfAccounts` |  | |  |  | `CHAR(4)` | Chart of Accounts |
| `CountryChartOfAccounts` |  | |  |  | `CHAR(4)` | Alternative Chart of Accounts for Country/Region |
| `PostingDate` |  | |  |  | `DATS(8)` | Posting Date in the Document |
| `DocumentDate` |  | |  |  | `DATS(8)` | Document Date in Document |
| `PartnerSegment` |  | |  |  | `CHAR(10)` | Partner Segment for Segmental Reporting |
| `DebitCreditCode` |  | |  |  | `CHAR(1)` | Debit/Credit Indicator |
| `JrnlEntrAltvFYConsecutiveID` |  | |  |  | `CHAR(10)` | Ledger specific Accounting Document Number |
| `AccountingDocumentItem` |  | |  |  | `NUMC(3)` | Number of Line Item Within Accounting Document |
| `AssignmentReference` |  | |  |  | `CHAR(18)` | Assignment Number |
| `JournalEntryItemCategory` |  | |  |  | `CHAR(5)` | Journal Entry Item Category |
| `CreationDateTime` |  | |  |  | `DEC(15)` | Time Stamp of Creation |
| `GLAccountType` |  | |  |  | `CHAR(1)` | Type of a General Ledger Account |
| `DocumentItemText` |  | |  |  | `CHAR(50)` | Item Text |
| `ConsolidationUnit` |  | |  |  | `CHAR(18)` | Consolidation Unit |
| `PartnerConsolidationUnit` |  | |  |  | `CHAR(18)` | Partner Consolidation Unit |
| `Company` |  | |  |  | `CHAR(6)` | Company |
| `ConsolidationChartOfAccounts` |  | |  |  | `CHAR(2)` | Consolidation Chart of Accounts |
| `CnsldtnFinancialStatementItem` |  | |  |  | `CHAR(10)` | Consolidation Financial Statement Item |
| `CnsldtnSubitemCategory` |  | |  |  | `CHAR(3)` | Consolidation Subitem Category |
| `CnsldtnSubitem` |  | |  |  | `CHAR(10)` | Consolidation Subitem |
| `CustomerGroup` |  | |  |  | `CHAR(2)` | Customer Group |
| `CustomerSupplierCountry` |  | |  |  | `CHAR(3)` | Customer or Supplier Country/Region |
| `CustomerSupplierIndustry` |  | |  |  | `CHAR(4)` | Customer Supplier Industry |
| `FinancialServicesProductGroup` |  | |  |  | `CHAR(10)` | Product Group (Financial Services) |
| `FinancialServicesBranch` |  | |  |  | `CHAR(10)` | Branch (Financial Services) |
| `FinancialDataSource` |  | |  |  | `CHAR(10)` | Data Source |
| `BalanceTransactionCurrency` |  | |  |  | `CUKY(5)` | Balance Transaction Currency |
| `AmountInBalanceTransacCrcy` |  | |  |  | `CURR(23)` | Amount in Balance Transaction Currency |
| `PriorDayBalInBalTransCrcy` |  | |  |  | `DEC(23)` |  |
| `CurDayActyAmtInBalTransCrcy` |  | |  |  | `DEC(23)` |  |
| `PriorMonthBalInBalTransCrcy` |  | |  |  | `DEC(23)` |  |
| `CurMonthActyAmtInBalTransCrcy` |  | |  |  | `DEC(23)` |  |
| `YTDBalInBalTransCrcy` |  | |  |  | `DEC(23)` |  |
| `MTDAvgDailyBalInBalTransCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDAvgDailyBalInBalTransCrcy` |  | |  |  | `DEC(31)` |  |
| `YTDAvgDailyBalInBalTransCrcy` |  | |  |  | `DEC(31)` |  |
| `MTDAvgActyAmtInBalTransCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDActyAmtInBalTransCrcy` |  | |  |  | `DEC(23)` |  |
| `CompanyCodeCurrency` |  | |  |  | `CUKY(5)` | Company Code Currency |
| `AmountInCompanyCodeCurrency` |  | |  |  | `CURR(23)` | Amount in Company Code Currency |
| `PriorDayBalInCCCrcy` |  | |  |  | `DEC(23)` |  |
| `CurDayActyAmtInCCCrcy` |  | |  |  | `DEC(23)` |  |
| `PriorMonthBalInCCCrcy` |  | |  |  | `DEC(23)` |  |
| `CurMonthActyAmtInCCCrcy` |  | |  |  | `DEC(23)` |  |
| `YTDBalInCCCrcy` |  | |  |  | `DEC(23)` |  |
| `MTDAvgDailyBalInCCCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDAvgDailyBalInCCCrcy` |  | |  |  | `DEC(31)` |  |
| `YTDAvgDailyBalInCCCrcy` |  | |  |  | `DEC(31)` |  |
| `MTDAvgActyAmtInCCCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDActyAmtInCCCrcy` |  | |  |  | `DEC(23)` |  |
| `GlobalCurrency` |  | |  |  | `CUKY(5)` | Global Currency |
| `AmountInGlobalCurrency` |  | |  |  | `CURR(23)` | Amount in Global Currency |
| `PriorDayBalInGlobCrcy` |  | |  |  | `DEC(23)` |  |
| `CurDayActyAmtInGlobCrcy` |  | |  |  | `DEC(23)` |  |
| `PriorMonthBalInGlobCrcy` |  | |  |  | `DEC(23)` |  |
| `CurMonthActyAmtInGlobCrcy` |  | |  |  | `DEC(23)` |  |
| `YTDBalInGlobCrcy` |  | |  |  | `DEC(23)` |  |
| `MTDAvgDailyBalInGlobCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDAvgDailyBalInGlobCrcy` |  | |  |  | `DEC(31)` |  |
| `YTDAvgDailyBalInGlobCrcy` |  | |  |  | `DEC(31)` |  |
| `MTDAvgActyAmtInGlobCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDActyAmtInGlobCrcy` |  | |  |  | `DEC(23)` |  |
| `FunctionalCurrency` |  | |  |  | `CUKY(5)` | Functional Currency |
| `AmountInFunctionalCurrency` |  | |  |  | `CURR(23)` | Amount in Functional Currency |
| `PriorDayBalInFuncnlCrcy` |  | |  |  | `DEC(23)` |  |
| `CurDayActyAmtInFuncnlCrcy` |  | |  |  | `DEC(23)` |  |
| `PriorMonthBalInFuncnlCrcy` |  | |  |  | `DEC(23)` |  |
| `CurMonthActyAmtInFuncnlCrcy` |  | |  |  | `DEC(23)` |  |
| `YTDBalInFuncnlCrcy` |  | |  |  | `DEC(23)` |  |
| `MTDAvgDailyBalInFuncnlCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDAvgDailyBalInFuncnlCrcy` |  | |  |  | `DEC(31)` |  |
| `YTDAvgDailyBalInFuncnlCrcy` |  | |  |  | `DEC(31)` |  |
| `MTDAvgActyAmtInFuncnlCrcy` |  | |  |  | `DEC(31)` |  |
| `QTDActyAmtInFuncnlCrcy` |  | |  |  | `DEC(23)` |  |
| `FreeDefinedCurrency1` |  | |  |  | `CUKY(5)` | Freely Defined Currency 1 |
| `AmountInFreeDefinedCurrency1` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 1 |
| `PriorDayBalInFDCrcy1` |  | |  |  | `DEC(23)` |  |
| `CurDayActyAmtInFDCrcy1` |  | |  |  | `DEC(23)` |  |
| `PriorMonthBalInFDCrcy1` |  | |  |  | `DEC(23)` |  |
| `CurMonthActyAmtInFDCrcy1` |  | |  |  | `DEC(23)` |  |
| `YTDBalInFDCrcy1` |  | |  |  | `DEC(23)` |  |
| `MTDAvgDailyBalInFDCrcy1` |  | |  |  | `DEC(31)` |  |
| `QTDAvgDailyBalInFDCrcy1` |  | |  |  | `DEC(31)` |  |
| `YTDAvgDailyBalInFDCrcy1` |  | |  |  | `DEC(31)` |  |
| `MTDAvgActyAmtInFDCrcy1` |  | |  |  | `DEC(31)` |  |
| `QTDActyAmtInFDCrcy1` |  | |  |  | `DEC(23)` |  |
| `FreeDefinedCurrency2` |  | |  |  | `CUKY(5)` | Freely Defined Currency 2 |
| `AmountInFreeDefinedCurrency2` |  | |  |  | `CURR(23)` | Amount in Freely Defined Currency 2 |
| `PriorDayBalInFDCrcy2` |  | |  |  | `DEC(23)` |  |
| `CurDayActyAmtInFDCrcy2` |  | |  |  | `DEC(23)` |  |
| `PriorMonthBalInFDCrcy2` |  | |  |  | `DEC(23)` |  |
| `CurMonthActyAmtInFDCrcy2` |  | |  |  | `DEC(23)` |  |
| `YTDBalInFDCrcy2` |  | |  |  | `DEC(23)` |  |
| `MTDAvgDailyBalInFDCrcy2` |  | |  |  | `DEC(31)` |  |
| `QTDAvgDailyBalInFDCrcy2` |  | |  |  | `DEC(31)` |  |
| `YTDAvgDailyBalInFDCrcy2` |  | |  |  | `DEC(31)` |  |
| `MTDAvgActyAmtInFDCrcy2` |  | |  |  | `DEC(31)` |  |
| `QTDActyAmtInFDCrcy2` |  | |  |  | `DEC(23)` |  |
| `_JournalEntry` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_CompanyCodeText` | | ✓ | | | | |
| `_FiscalYearVariant` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_LedgerFiscalYear` | | ✓ | | | | |
| `_FiscalPeriod` | | ✓ | | | | |
| `_FiscalYearPeriod` | | ✓ | | | | |
| `_LedgerFiscalYearForVariant` | | ✓ | | | | |
| `_FiscalPeriodForVariant` | | ✓ | | | | |
| `_FiscalYearPeriodForVariant` | | ✓ | | | | |
| `_FiscalCalendarDate` | | ✓ | | | | |
| `_ControllingArea` | | ✓ | | | | |
| `_ControllingAreaText` | | ✓ | | | | |
| `_BalanceTransactionCurrency` | | ✓ | | | | |
| `_CompanyCodeCurrency` | | ✓ | | | | |
| `_GlobalCurrency` | | ✓ | | | | |
| `_FreeDefinedCurrency1` | | ✓ | | | | |
| `_FreeDefinedCurrency2` | | ✓ | | | | |
| `_Segment` | | ✓ | | | | |
| `_SegmentText` | | ✓ | | | | |
| `_ProfitCenter` | | ✓ | | | | |
| `_ProfitCenterText` | | ✓ | | | | |
| `_CostCenter` | | ✓ | | | | |
| `_CostCenterText` | | ✓ | | | | |
| `_BusinessArea` | | ✓ | | | | |
| `_BusinessAreaText` | | ✓ | | | | |
| `_FunctionalArea` | | ✓ | | | | |
| `_FunctionalAreaText` | | ✓ | | | | |
| `_GLAccountInChartOfAccounts` | | ✓ | | | | |
| `_GLAcctInChartOfAccountsText` | | ✓ | | | | |
| `_GLAccountInCompanyCode` | | ✓ | | | | |
| `_ChartOfAccounts` | | ✓ | | | | |
| `_ChartOfAccountsText` | | ✓ | | | | |
| `_AccountingDocumentType` | | ✓ | | | | |
| `_AccountingDocumentTypeText` | | ✓ | | | | |
| `_Ledger` | | ✓ | | | | |
| `_LedgerText` | | ✓ | | | | |
| `_PartnerCostCenter` | | ✓ | | | | |
| `_PartnerProfitCenter` | | ✓ | | | | |
| `_PartnerBusinessArea` | | ✓ | | | | |
| `_PartnerBusinessAreaText` | | ✓ | | | | |
| `_PartnerFunctionalArea` | | ✓ | | | | |
| `_PartnerSegment` | | ✓ | | | | |
| `_PartnerSegmentText` | | ✓ | | | | |
| `_AccountingDocumentCategory` | | ✓ | | | | |
| `_PostingKey` | | ✓ | | | | |
| `_GLAccountType` | | ✓ | | | | |
| `_CountryChartOfAccounts` | | ✓ | | | | |
| `_CountryChartOfAccountsText` | | ✓ | | | | |
| `_PartnerCompany` | | ✓ | | | | |
| `_GLAccountTxt` | | ✓ | | | | |
| `_SemTagGLAccount` | | ✓ | | | | |
| `_CustomerGroup` | | ✓ | | | | |
| `_CustomerSupplierCountry` | | ✓ | | | | |
| `_CustomerSupplierIndustry` | | ✓ | | | | |
| `_FinServicesProductGroup` | | ✓ | | | | |
| `_FinancialServicesBranch` | | ✓ | | | | |
| `_FinancialDataSource` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_JournalEntry` | `I_JournalEntry` | [1..1] |
| `_CompanyCode` | `I_CompanyCode` | [1..1] |
| `_CompanyCodeText` | `I_CompanyCode` | [0..1] |
| `_FiscalYearVariant` | `I_FiscalYearVariant` | [1..1] |
| `_FiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_LedgerFiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_FiscalPeriod` | `I_FiscalYearPeriodForCmpnyCode` | [0..1] |
| `_FiscalYearPeriod` | `I_FiscalCalYearPeriodForCoCode` | [0..1] |
| `_LedgerFiscalYearForVariant` | `I_FiscalYearForVariant` | [0..1] |
| `_FiscalPeriodForVariant` | `I_FiscalPeriodForVariant` | [0..1] |
| `_FiscalYearPeriodForVariant` | `I_FiscalYearPeriodForVariant` | [0..1] |
| `_FiscalCalendarDate` | `I_FiscalCalendarDate` | [0..1] |
| `_ControllingArea` | `I_ControllingArea` | [0..1] |
| `_ControllingAreaText` | `I_ControllingArea` | [0..1] |
| `_BalanceTransactionCurrency` | `I_Currency` | [0..1] |
| `_CompanyCodeCurrency` | `I_Currency` | [1..1] |
| `_GlobalCurrency` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency1` | `I_Currency` | [0..1] |
| `_FreeDefinedCurrency2` | `I_Currency` | [0..1] |
| `_Segment` | `I_Segment` | [0..1] |
| `_SegmentText` | `I_SegmentText` | [0..*] |
| `_ProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_ProfitCenterText` | `I_ProfitCenterText` | [0..*] |
| `_CostCenter` | `I_CostCenter` | [0..*] |
| `_CostCenterText` | `I_CostCenterText` | [0..*] |
| `_BusinessArea` | `I_BusinessArea` | [0..1] |
| `_BusinessAreaText` | `I_BusinessAreaText` | [0..*] |
| `_FunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_FunctionalAreaText` | `I_FunctionalAreaText` | [0..*] |
| `_GLAccountInChartOfAccounts` | `I_GLAccountInChartOfAccounts` | [0..1] |
| `_GLAcctInChartOfAccountsText` | `I_GLAccountText` | [0..*] |
| `_GLAccountInCompanyCode` | `I_GLAccountInCompanyCode` | [0..1] |
| `_ChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_ChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_AccountingDocumentType` | `I_AccountingDocumentType` | [0..1] |
| `_AccountingDocumentTypeText` | `I_AccountingDocumentTypeText` | [0..*] |
| `_Ledger` | `I_Ledger` | [1..1] |
| `_LedgerText` | `I_LedgerText` | [0..*] |
| `_PartnerCostCenter` | `I_CostCenter` | [0..*] |
| `_PartnerProfitCenter` | `I_ProfitCenter` | [0..*] |
| `_PartnerBusinessArea` | `I_BusinessArea` | [0..1] |
| `_PartnerBusinessAreaText` | `I_BusinessAreaText` | [0..*] |
| `_PartnerFunctionalArea` | `I_FunctionalArea` | [0..1] |
| `_PartnerSegment` | `I_Segment` | [0..1] |
| `_PartnerSegmentText` | `I_SegmentText` | [0..*] |
| `_AccountingDocumentCategory` | `I_AccountingDocumentCategory` | [0..1] |
| `_PostingKey` | `I_PostingKey` | [0..1] |
| `_GLAccountType` | `I_GLAccountType` | [0..1] |
| `_CountryChartOfAccounts` | `I_ChartOfAccounts` | [0..1] |
| `_CountryChartOfAccountsText` | `I_ChartOfAccountsText` | [0..*] |
| `_PartnerCompany` | `I_Partnercompany` | [1..1] |
| `_GLAccountTxt` | `I_GLAccountText` | [0..*] |
| `_SemTagGLAccount` | `I_SemTagGLAccount` | [0..*] |
| `_CustomerGroup` | `I_CustomerGroup` | [0..1] |
| `_CustomerSupplierCountry` | `I_Country` | [0..1] |
| `_CustomerSupplierIndustry` | `I_CustomerSupplierIndustry` | [0..1] |
| `_FinServicesProductGroup` | `I_FinServicesProductGroup` | [0..1] |
| `_FinancialServicesBranch` | `I_FinancialServicesBranch` | [0..1] |
| `_FinancialDataSource` | `I_FinancialDataSource` | [0..1] |
| `_Extension` | `E_JournalEntryItem` | [1..1] |

## Source Code

```abap
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@VDM.viewType: #COMPOSITE
@AccessControl:{ authorizationCheck: #MANDATORY,
                 personalData.blocking:#REQUIRED }
@Metadata:{ ignorePropagatedAnnotations: true,
            allowExtensions: true }
@ObjectModel:{ supportedCapabilities: [ #ANALYTICAL_PROVIDER ],
               modelingPattern: #ANALYTICAL_CUBE,
               usageType: { sizeCategory: #XXL,
                          serviceQuality: #D,
                          dataClass: #MIXED } }
@Analytics: {  dataCategory: #CUBE,
               internalName: #LOCAL }
@EndUserText.label: 'ADB Key Figures - Cube'

define view entity I_FinSGLAvgDailyBalKeyFigC
  with parameters
    P_ReportingDate : sydate,
    P_CreationDate  : sydate,
    P_CreationTime  : syuzeit
  as select from P_FinsGLAvgDailyBalCalc(
                 P_ReportingDate : $parameters.P_ReportingDate,
                 P_CreationDate  : $parameters.P_CreationDate,
                 P_CreationTime  : $parameters.P_CreationTime
                 ) as I_FinSGLAvgDailyBalKeyFig

  association [1..1] to I_JournalEntry                 as _JournalEntry                on  $projection.CompanyCode        = _JournalEntry.CompanyCode
                                                                                       and $projection.FiscalYear         = _JournalEntry.FiscalYear
                                                                                       and $projection.AccountingDocument = _JournalEntry.AccountingDocument
  association [1..1] to I_CompanyCode                  as _CompanyCode                 on  $projection.CompanyCode = _CompanyCode.CompanyCode
  association [0..1] to I_CompanyCode                  as _CompanyCodeText             on  $projection.CompanyCode = _CompanyCodeText.CompanyCode
  association [1..1] to I_FiscalYearVariant            as _FiscalYearVariant           on  $projection.FiscalYearVariant = _FiscalYearVariant.FiscalYearVariant
  association [0..1] to I_FiscalYearForCompanyCode     as _FiscalYear                  on  $projection.FiscalYear  = _FiscalYear.FiscalYear
                                                                                       and $projection.CompanyCode = _FiscalYear.CompanyCode
  association [0..1] to I_FiscalYearForCompanyCode     as _LedgerFiscalYear            on  $projection.LedgerFiscalYear = _LedgerFiscalYear.FiscalYear
                                                                                       and $projection.CompanyCode      = _LedgerFiscalYear.CompanyCode
  association [0..1] to I_FiscalYearPeriodForCmpnyCode as _FiscalPeriod                on  $projection.LedgerFiscalYear = _FiscalPeriod.FiscalYear
                                                                                       and $projection.FiscalPeriod     = _FiscalPeriod.FiscalPeriod
                                                                                       and $projection.CompanyCode      = _FiscalPeriod.CompanyCode
  association [0..1] to I_FiscalCalYearPeriodForCoCode as _FiscalYearPeriod            on  $projection.FiscalYearPeriod = _FiscalYearPeriod.FiscalYearPeriod
                                                                                       and $projection.CompanyCode      = _FiscalYearPeriod.CompanyCode
  association [0..1] to I_FiscalYearForVariant         as _LedgerFiscalYearForVariant  on  $projection.LedgerFiscalYear  = _LedgerFiscalYearForVariant.FiscalYear
                                                                                       and $projection.FiscalYearVariant = _LedgerFiscalYearForVariant.FiscalYearVariant
  association [0..1] to I_FiscalPeriodForVariant       as _FiscalPeriodForVariant      on  $projection.LedgerFiscalYear  = _FiscalPeriodForVariant.FiscalYear
                                                                                       and $projection.FiscalPeriod      = _FiscalPeriodForVariant.FiscalPeriod
                                                                                       and $projection.FiscalYearVariant = _FiscalPeriodForVariant.FiscalYearVariant
  association [0..1] to I_FiscalYearPeriodForVariant   as _FiscalYearPeriodForVariant  on  $projection.FiscalYearPeriod  = _FiscalYearPeriodForVariant.FiscalYearPeriod
                                                                                       and $projection.FiscalYearVariant = _FiscalYearPeriodForVariant.FiscalYearVariant

  association [0..1] to I_FiscalCalendarDate           as _FiscalCalendarDate          on  $projection.PostingDate       = _FiscalCalendarDate.CalendarDate
                                                                                       and $projection.FiscalYearVariant = _FiscalCalendarDate.FiscalYearVariant
  association [0..1] to I_ControllingArea              as _ControllingArea             on  $projection.ControllingArea = _ControllingArea.ControllingArea
  association [0..1] to I_ControllingArea              as _ControllingAreaText         on  $projection.ControllingArea = _ControllingAreaText.ControllingArea

  association [0..1] to I_Currency                     as _BalanceTransactionCurrency  on  $projection.BalanceTransactionCurrency = _BalanceTransactionCurrency.Currency
  association [1..1] to I_Currency                     as _CompanyCodeCurrency         on  $projection.CompanyCodeCurrency = _CompanyCodeCurrency.Currency

  association [0..1] to I_Currency                     as _GlobalCurrency              on  $projection.GlobalCurrency = _GlobalCurrency.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency1        on  $projection.FreeDefinedCurrency1 = _FreeDefinedCurrency1.Currency
  association [0..1] to I_Currency                     as _FreeDefinedCurrency2        on  $projection.FreeDefinedCurrency2 = _FreeDefinedCurrency2.Currency

  association [0..1] to I_Segment                      as _Segment                     on  $projection.Segment = _Segment.Segment
  association [0..*] to I_SegmentText                  as _SegmentText                 on  $projection.Segment = _SegmentText.Segment
  association [0..*] to I_ProfitCenter                 as _ProfitCenter                on  $projection.ControllingArea = _ProfitCenter.ControllingArea
                                                                                       and $projection.ProfitCenter    = _ProfitCenter.ProfitCenter
  association [0..*] to I_ProfitCenterText             as _ProfitCenterText            on  $projection.ControllingArea = _ProfitCenterText.ControllingArea
                                                                                       and $projection.ProfitCenter    = _ProfitCenterText.ProfitCenter
  association [0..*] to I_CostCenter                   as _CostCenter                  on  $projection.ControllingArea = _CostCenter.ControllingArea
                                                                                       and $projection.CostCenter      = _CostCenter.CostCenter
  association [0..*] to I_CostCenterText               as _CostCenterText              on  $projection.ControllingArea = _CostCenterText.ControllingArea
                                                                                       and $projection.CostCenter      = _CostCenterText.CostCenter
  association [0..1] to I_BusinessArea                 as _BusinessArea                on  $projection.BusinessArea = _BusinessArea.BusinessArea
  association [0..*] to I_BusinessAreaText             as _BusinessAreaText            on  $projection.BusinessArea = _BusinessAreaText.BusinessArea
  association [0..1] to I_FunctionalArea               as _FunctionalArea              on  $projection.FunctionalArea = _FunctionalArea.FunctionalArea
  association [0..*] to I_FunctionalAreaText           as _FunctionalAreaText          on  $projection.FunctionalArea = _FunctionalAreaText.FunctionalArea

  association [0..1] to I_GLAccountInChartOfAccounts   as _GLAccountInChartOfAccounts  on  $projection.ChartOfAccounts = _GLAccountInChartOfAccounts.ChartOfAccounts
                                                                                       and $projection.GLAccount       = _GLAccountInChartOfAccounts.GLAccount
  association [0..*] to I_GLAccountText                as _GLAcctInChartOfAccountsText on  $projection.ChartOfAccounts = _GLAcctInChartOfAccountsText.ChartOfAccounts
                                                                                       and $projection.GLAccount       = _GLAcctInChartOfAccountsText.GLAccount
  association [0..1] to I_GLAccountInCompanyCode       as _GLAccountInCompanyCode      on  $projection.CompanyCode = _GLAccountInCompanyCode.CompanyCode
                                                                                       and $projection.GLAccount   = _GLAccountInCompanyCode.GLAccount
  association [0..1] to I_ChartOfAccounts              as _ChartOfAccounts             on  $projection.ChartOfAccounts = _ChartOfAccounts.ChartOfAccounts
  association [0..*] to I_ChartOfAccountsText          as _ChartOfAccountsText         on  $projection.ChartOfAccounts = _ChartOfAccountsText.ChartOfAccounts

  association [0..1] to I_AccountingDocumentType       as _AccountingDocumentType      on  $projection.AccountingDocumentType = _AccountingDocumentType.AccountingDocumentType
  association [0..*] to I_AccountingDocumentTypeText   as _AccountingDocumentTypeText  on  $projection.AccountingDocumentType = _AccountingDocumentTypeText.AccountingDocumentType
  association [1..1] to I_Ledger                       as _Ledger                      on  $projection.Ledger = _Ledger.Ledger
  association [0..*] to I_LedgerText                   as _LedgerText                  on  $projection.Ledger = _LedgerText.Ledger
  association [0..*] to I_CostCenter                   as _PartnerCostCenter           on  $projection.ControllingArea   = _PartnerCostCenter.ControllingArea
                                                                                       and $projection.PartnerCostCenter = _PartnerCostCenter.CostCenter
  association [0..*] to I_ProfitCenter                 as _PartnerProfitCenter         on  $projection.ControllingArea     = _PartnerProfitCenter.ControllingArea
                                                                                       and $projection.PartnerProfitCenter = _PartnerProfitCenter.ProfitCenter
  association [0..1] to I_BusinessArea                 as _PartnerBusinessArea         on  $projection.PartnerBusinessArea = _PartnerBusinessArea.BusinessArea
  association [0..*] to I_BusinessAreaText             as _PartnerBusinessAreaText     on  $projection.PartnerBusinessArea = _PartnerBusinessAreaText.BusinessArea
  association [0..1] to I_FunctionalArea               as _PartnerFunctionalArea       on  $projection.PartnerFunctionalArea = _PartnerFunctionalArea.FunctionalArea
  association [0..1] to I_Segment                      as _PartnerSegment              on  $projection.PartnerSegment = _PartnerSegment.Segment
  association [0..*] to I_SegmentText                  as _PartnerSegmentText          on  $projection.PartnerSegment = _PartnerSegmentText.Segment

  association [0..1] to I_AccountingDocumentCategory   as _AccountingDocumentCategory  on  $projection.AccountingDocumentCategory = _AccountingDocumentCategory.AccountingDocumentCategory

  association [0..1] to I_PostingKey                   as _PostingKey                  on  $projection.PostingKey = _PostingKey.PostingKey
  association [0..1] to I_GLAccountType                as _GLAccountType               on  $projection.GLAccountType = _GLAccountType.GLAccountType
  association [0..1] to I_ChartOfAccounts              as _CountryChartOfAccounts      on  $projection.CountryChartOfAccounts = _CountryChartOfAccounts.ChartOfAccounts
  association [0..*] to I_ChartOfAccountsText          as _CountryChartOfAccountsText  on  $projection.CountryChartOfAccounts = _CountryChartOfAccountsText.ChartOfAccounts
  association [1..1] to I_Partnercompany               as _PartnerCompany              on  $projection.PartnerCompany = _PartnerCompany.PartnerCompany
  association [0..*] to I_GLAccountText                as _GLAccountTxt                on  $projection.ChartOfAccounts = _GLAccountTxt.ChartOfAccounts
                                                                                       and $projection.GLAccount       = _GLAccountTxt.GLAccount
  association [0..*] to I_SemTagGLAccount              as _SemTagGLAccount             on  $projection.GLAccount       = _SemTagGLAccount.GLAccount
                                                                                       and $projection.ChartOfAccounts = _SemTagGLAccount.ChartOfAccounts
  association [0..1] to I_CustomerGroup                as _CustomerGroup               on  $projection.CustomerGroup = _CustomerGroup.CustomerGroup


  association [0..1] to I_Country                      as _CustomerSupplierCountry     on  $projection.CustomerSupplierCountry = _CustomerSupplierCountry.Country

  association [0..1] to I_CustomerSupplierIndustry     as _CustomerSupplierIndustry    on  $projection.CustomerSupplierIndustry = _CustomerSupplierIndustry.Industry
  association [0..1] to I_FinServicesProductGroup      as _FinServicesProductGroup     on  $projection.FinancialServicesProductGroup = _FinServicesProductGroup.FinancialServicesProductGroup
  association [0..1] to I_FinancialServicesBranch      as _FinancialServicesBranch     on  $projection.FinancialServicesBranch = _FinancialServicesBranch.FinancialServicesBranch
  association [0..1] to I_FinancialDataSource          as _FinancialDataSource         on  $projection.FinancialDataSource = _FinancialDataSource.FinancialDataSource
  association [1..1] to E_JournalEntryItem             as _Extension                   on  $projection.Ledger             = _Extension.SourceLedger
                                                                                       and $projection.CompanyCode        = _Extension.CompanyCode
                                                                                       and $projection.FiscalYear         = _Extension.FiscalYear
                                                                                       and $projection.AccountingDocument = _Extension.AccountingDocument
                                                                                       and $projection.LedgerGLLineItem   = _Extension.LedgerGLLineItem

{
      @ObjectModel.foreignKey.association: '_Ledger'
      @EndUserText.label: 'Ledger'
  key Ledger,
      @ObjectModel.foreignKey.association: '_CompanyCode'
  key CompanyCode,
      @ObjectModel.foreignKey.association: '_FiscalYear'
  key FiscalYear,
      @ObjectModel.foreignKey.association: '_JournalEntry'
  key AccountingDocument,
  key LedgerGLLineItem,
      @ObjectModel.foreignKey.association: '_LedgerFiscalYearForVariant'
      @Semantics.fiscal.year: true
      LedgerFiscalYear,
      GLRecordType,
      @ObjectModel.foreignKey.association: '_GLAccountInChartOfAccounts'
      GLAccount,
      @ObjectModel.foreignKey.association: '_BusinessArea'
      BusinessArea,
      @ObjectModel.foreignKey.association: '_PartnerBusinessArea'
      PartnerBusinessArea,
      AccountingDocumentCategory,
      @ObjectModel.foreignKey.association: '_CostCenter'
      CostCenter,
      @ObjectModel.foreignKey.association: '_ProfitCenter'
      ProfitCenter,
      @ObjectModel.foreignKey.association: '_FunctionalArea'
      FunctionalArea,
      @ObjectModel.foreignKey.association: '_ControllingArea'
      ControllingArea,
      @ObjectModel.foreignKey.association: '_Segment'
      Segment,
      @ObjectModel.foreignKey.association: '_PartnerCostCenter'
      PartnerCostCenter,
      @ObjectModel.foreignKey.association: '_PartnerProfitCenter'
      PartnerProfitCenter,
      @ObjectModel.foreignKey.association: '_PartnerFunctionalArea'
      PartnerFunctionalArea,
      @ObjectModel.foreignKey.association: '_PartnerCompany'
      PartnerCompany,
      @Semantics.fiscal.period: true
      FiscalPeriod,
      @ObjectModel.foreignKey.association: '_FiscalYearVariant'
      @Semantics.fiscal.yearVariant: true
      FiscalYearVariant,
      @ObjectModel.foreignKey.association: '_FiscalYearPeriodForVariant'
      @Semantics.fiscal.yearPeriod: true
      FiscalYearPeriod,
      @ObjectModel.foreignKey.association: '_AccountingDocumentType'
      AccountingDocumentType,
      @ObjectModel.foreignKey.association: '_PostingKey'
      PostingKey,
      @ObjectModel.foreignKey.association: '_ChartOfAccounts'
      ChartOfAccounts,
      CountryChartOfAccounts,
      PostingDate,
      DocumentDate,
      PartnerSegment,
      DebitCreditCode,
      JrnlEntrAltvFYConsecutiveID,
      AccountingDocumentItem,
      AssignmentReference,
      JournalEntryItemCategory,
      CreationDateTime,
      GLAccountType,
      DocumentItemText,
      ConsolidationUnit,
      PartnerConsolidationUnit,
      Company,
      ConsolidationChartOfAccounts,
      CnsldtnFinancialStatementItem,
      CnsldtnSubitemCategory,
      CnsldtnSubitem,
      //////////////////////////////////////////////////////////////////////
      //  .INCLUDE  ACDOC_SI_COPA  Unified Journal Entry: CO-PA fields
      //////////////////////////////////////////////////////////////////////
      @ObjectModel.foreignKey.association: '_CustomerGroup'
      CustomerGroup,
      @ObjectModel.foreignKey.association: '_CustomerSupplierCountry'
      CustomerSupplierCountry,
      @ObjectModel.foreignKey.association: '_CustomerSupplierIndustry'
      CustomerSupplierIndustry,
      ///////////////////////////////////////////////////////////////////////
      // .INCLUDE ACDOC_SI_JVA  Universal Journal Entry: Fields for Financial Services
      ///////////////////////////////////////////////////////////////////////
      @ObjectModel.foreignKey.association: '_FinServicesProductGroup'
      FinancialServicesProductGroup,
      @ObjectModel.foreignKey.association: '_FinancialServicesBranch'
      FinancialServicesBranch,
      @ObjectModel.foreignKey.association: '_FinancialDataSource'
      FinancialDataSource,

      // Calculate Key Figures in Balance Transaction Currency

      BalanceTransactionCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      AmountInBalanceTransacCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      PriorDayBalInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      CurDayActyAmtInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      PriorMonthBalInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      CurMonthActyAmtInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      YTDBalInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      MTDAvgDailyBalInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      QTDAvgDailyBalInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      YTDAvgDailyBalInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      MTDAvgActyAmtInBalTransCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'BalanceTransactionCurrency'
      QTDActyAmtInBalTransCrcy,

      // Calculate Key Figures in Company Code Currency

      CompanyCodeCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      AmountInCompanyCodeCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      PriorDayBalInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      CurDayActyAmtInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      PriorMonthBalInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      CurMonthActyAmtInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      YTDBalInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      MTDAvgDailyBalInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      QTDAvgDailyBalInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      YTDAvgDailyBalInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      MTDAvgActyAmtInCCCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      QTDActyAmtInCCCrcy,

      // Calculate Key Figures in Global Currency

      GlobalCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      AmountInGlobalCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      PriorDayBalInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      CurDayActyAmtInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      PriorMonthBalInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      CurMonthActyAmtInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      YTDBalInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      MTDAvgDailyBalInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      QTDAvgDailyBalInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      YTDAvgDailyBalInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      MTDAvgActyAmtInGlobCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'GlobalCurrency'
      QTDActyAmtInGlobCrcy,
      
      // Calculate Key Figures in Global Currency

      FunctionalCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      AmountInFunctionalCurrency,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      PriorDayBalInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      CurDayActyAmtInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      PriorMonthBalInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      CurMonthActyAmtInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      YTDBalInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      MTDAvgDailyBalInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      QTDAvgDailyBalInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      YTDAvgDailyBalInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      MTDAvgActyAmtInFuncnlCrcy,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FunctionalCurrency'
      QTDActyAmtInFuncnlCrcy,

      // Amount in Freely Defined Currency 1 (FreeDefinedCurrency1)

      FreeDefinedCurrency1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      AmountInFreeDefinedCurrency1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      PriorDayBalInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      CurDayActyAmtInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      PriorMonthBalInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      CurMonthActyAmtInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      YTDBalInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      MTDAvgDailyBalInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      QTDAvgDailyBalInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      YTDAvgDailyBalInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      MTDAvgActyAmtInFDCrcy1,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency1'
      QTDActyAmtInFDCrcy1,

      // Amount in Freely Defined Currency 2 (FreeDefinedCurrency2)

      FreeDefinedCurrency2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      AmountInFreeDefinedCurrency2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      PriorDayBalInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      CurDayActyAmtInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      PriorMonthBalInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      CurMonthActyAmtInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      YTDBalInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      MTDAvgDailyBalInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      QTDAvgDailyBalInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      YTDAvgDailyBalInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      MTDAvgActyAmtInFDCrcy2,
      @Aggregation.default: #SUM
      @Semantics.amount.currencyCode: 'FreeDefinedCurrency2'
      QTDActyAmtInFDCrcy2,

      _Ledger,
      _CompanyCode,
      _FiscalYear,
      _JournalEntry,
      _LedgerFiscalYearForVariant,
      _BalanceTransactionCurrency,
      _CompanyCodeCurrency,
      _GlobalCurrency,
      _FreeDefinedCurrency1,
      _FreeDefinedCurrency2,
      _GLAccountInChartOfAccounts,
      _CostCenter,
      _ProfitCenter,
      _BusinessArea,
      _PartnerCompany,
      _FunctionalArea,
      _Segment,
      _ControllingArea,
      _PartnerCostCenter,
      _PartnerProfitCenter,
      _PartnerFunctionalArea,
      _PartnerBusinessArea,
      _FiscalPeriodForVariant,
      _FiscalYearVariant,
      _FiscalYearPeriodForVariant,
      _AccountingDocumentType,
      _AccountingDocumentCategory,
      _PostingKey,
      _GLAccountType,
      _ChartOfAccounts,
      _CountryChartOfAccounts,
      _GLAccountInCompanyCode,
      _CompanyCodeText,
      _LedgerFiscalYear,
      _FiscalPeriod,
      _FiscalYearPeriod,
      _FiscalCalendarDate,
      _ControllingAreaText,
      _SegmentText,
      _ProfitCenterText,
      _CostCenterText,
      _BusinessAreaText,
      _FunctionalAreaText,
      _GLAcctInChartOfAccountsText,
      _ChartOfAccountsText,
      _AccountingDocumentTypeText,
      _LedgerText,
      _PartnerBusinessAreaText,
      _PartnerSegment,
      _PartnerSegmentText,
      _CountryChartOfAccountsText,
      _GLAccountTxt,
      _SemTagGLAccount,
      _CustomerGroup,
      _CustomerSupplierIndustry,
      _CustomerSupplierCountry,
      _FinServicesProductGroup,
      _FinancialServicesBranch,
      _FinancialDataSource
}
```
