---
name: I_CNSLDTNGROUPJRNLENTRITMDEX
description: "Cnsldtngroupjrnlentritmdex"
app_component: FIN-CS-EA-2CL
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
  - FIN
  - FIN-CS
  - FIN-CS-EA
  - interface-view
  - data-extraction
  - component:FIN-CS-EA-2CL
  - lob:Other
---
# I_CNSLDTNGROUPJRNLENTRITMDEX

**Cnsldtngroupjrnlentritmdex**

| Property | Value |
|---|---|
| App Component | `FIN-CS-EA-2CL` |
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
| `ConsolidationLedger` | ✓ | |  |  | `CHAR(2)` | Ledger |
| `ConsolidationDimension` | ✓ | |  |  | `CHAR(2)` | Dimension |
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `CnsldtnGroupJrnlEntry` | ✓ | |  |  | `CHAR(10)` | Group Journal Entry |
| `CnsldtnGroupJrnlEntryItem` | ✓ | |  |  | `CHAR(6)` | Group Journal Entry Item |
| `GLRecordType` |  | |  |  | `CHAR(1)` | Record Type |
| `ConsolidationVersionElement` |  | |  |  | `CHAR(3)` | Consolidation Version |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Currency Key |
| `LocalCurrency` |  | |  |  | `CUKY(5)` | Currency key of the local currency |
| `GroupCurrency` |  | |  |  | `CUKY(5)` | Group Currency |
| `BaseUnit` |  | |  |  | `UNIT(3)` | Base Unit of Measure |
| `FiscalPeriod` |  | |  |  | `NUMC(3)` | Fiscal Period |
| `FiscalYearPeriod` |  | |  |  | `NUMC(7)` | Fiscal Year Period |
| `Company` |  | |  |  | `CHAR(6)` | Company |
| `ConsolidationUnit` |  | |  |  | `CHAR(18)` | Consolidation Unit |
| `ConsolidationChartOfAccounts` |  | |  |  | `CHAR(2)` | Consolidation Chart of Accounts |
| `CnsldtnFinancialStatementItem` |  | |  |  | `CHAR(10)` | Financial Statement Item |
| `PartnerConsolidationUnit` |  | |  |  | `CHAR(18)` | Partner Unit |
| `ConsolidationGroup` |  | |  |  | `CHAR(18)` | Consolidation Group |
| `CompanyCode` |  | |  |  | `CHAR(4)` | Original company code |
| `SubItemCategory` |  | |  |  | `CHAR(3)` | Subitem Category |
| `SubItem` |  | |  |  | `CHAR(10)` | Subitem |
| `PostingLevel` |  | |  |  | `CHAR(2)` | Posting Level |
| `ConsolidationApportionment` |  | |  |  | `NUMC(1)` | Apportionment |
| `CurrencyConversionsDiffType` |  | |  |  | `NUMC(1)` | Currency Translation |
| `ConsolidationDocumentType` |  | |  |  | `CHAR(2)` | Document Type |
| `ConsolidationAcquisitionYear` |  | |  |  | `NUMC(4)` | Year of Acquisition |
| `ConsolidationAcquisitionPeriod` |  | |  |  | `NUMC(3)` | Period of Acquisition |
| `InvesteeConsolidationUnit` |  | |  |  | `CHAR(18)` | Investee Unit |
| `InvestorConsolidationUnit` |  | |  |  | `CHAR(18)` | Investor Consolidation Unit |
| `AmountInTransactionCurrency` |  | |  |  | `CURR(23)` | Amount in Transaction Currency |
| `AmountInLocalCurrency` |  | |  |  | `CURR(23)` | Amount in Local Currency |
| `AmountInGroupCurrency` |  | |  |  | `CURR(23)` | Amount in Group Currency |
| `CnsldtnQuantityInBaseUnit` |  | |  |  | `QUAN(29)` | Quantity |
| `DocumentItemText` |  | |  |  | `CHAR(50)` | Item Text |
| `ConsolidationPostgItemAutoFlag` |  | |  |  | `CHAR(1)` | Indicator: Automatic posting lines |
| `BusinessTransactionType` |  | |  |  | `CHAR(4)` | Business Transaction |
| `PostingDate` |  | |  |  | `DATS(8)` | Posting Date in the Document |
| `CurrencyTranslationDate` |  | |  |  | `DATS(8)` | Value Date for Currency Translation |
| `RefConsolidationDocumentNumber` |  | |  |  | `CHAR(10)` | Document Number of an Accounting Document |
| `ReferenceFiscalYear` |  | |  |  | `NUMC(4)` | Original Fiscal Year |
| `RefConsolidationPostingItem` |  | |  |  | `NUMC(6)` | Six-figure number of line item |
| `RefConsolidationDocumentType` |  | |  |  | `CHAR(1)` | Document Category |
| `RefBusinessTransactionType` |  | |  |  | `CHAR(4)` | Business Transaction |
| `CreationDateTime` |  | |  |  | `DEC(15)` | UTC Time Stamp in Short Form (YYYYMMDDhhmmss) |
| `CreationDate` |  | |  |  | `DATS(8)` | Day On Which Accounting Document Was Entered |
| `CreationTime` |  | |  |  | `TIMS(6)` | Time of Entry |
| `UserID` |  | |  |  | `CHAR(12)` | User Name |
| `ReverseDocument` |  | |  |  | `CHAR(10)` | Reverse Document Number |
| `ReversedDocument` |  | |  |  | `CHAR(10)` | Number of Reversed Document |
| `InvestmentActivityType` |  | |  |  | `CHAR(2)` | Consolidation of Investments Activity |
| `InvestmentActivity` |  | |  |  | `CHAR(10)` | Consolidation of Investments Activity Number |
| `ConsolidationDocReversalYear` |  | |  |  | `NUMC(4)` | Year of reversal document or reversed document |
| `ReferenceDocumentType` |  | |  |  | `CHAR(5)` | Reference Transaction |
| `ReferenceDocumentContext` |  | |  |  | `CHAR(10)` | Reference Organizational Units |
| `LogicalSystem` |  | |  |  | `CHAR(10)` | Logical System |
| `ChartOfAccounts` |  | |  |  | `CHAR(4)` | Chart of Accounts |
| `GLAccount` |  | |  |  | `CHAR(10)` | Account Number |
| `AssignmentReference` |  | |  |  | `CHAR(18)` | Assignment Number |
| `CostCenter` |  | |  |  | `CHAR(10)` | Cost Center |
| `ProfitCenter` |  | |  |  | `CHAR(10)` | Profit Center |
| `FunctionalArea` |  | |  |  | `CHAR(16)` | Functional Area |
| `BusinessArea` |  | |  |  | `CHAR(4)` | Business Area |
| `ControllingArea` |  | |  |  | `CHAR(4)` | Controlling Area |
| `Segment` |  | |  |  | `CHAR(10)` | Segment for Segmental Reporting |
| `PartnerCostCenter` |  | |  |  | `CHAR(10)` | Sender Cost Center |
| `PartnerProfitCenter` |  | |  |  | `CHAR(10)` | Partner Profit Center |
| `PartnerFunctionalArea` |  | |  |  | `CHAR(16)` | Partner Functional Area |
| `PartnerBusinessArea` |  | |  |  | `CHAR(4)` | Trading Partner's Business Area |
| `PartnerCompany` |  | |  |  | `CHAR(6)` | Company ID of Trading Partner |
| `PartnerSegment` |  | |  |  | `CHAR(10)` | Partner Segment for Segmental Reporting |
| `OrderID` |  | |  |  | `CHAR(12)` | Order Number |
| `Customer` |  | |  |  | `CHAR(10)` | Customer Number |
| `Supplier` |  | |  |  | `CHAR(10)` | Account Number of Supplier |
| `Product` |  | |  |  | `CHAR(40)` | Product |
| `ProductGroup` |  | |  |  | `CHAR(9)` | Material Group |
| `Plant` |  | |  |  | `CHAR(4)` | Plant |
| `FinancialTransactionType` |  | |  |  | `CHAR(3)` | Transaction Type |
| `BillingDocumentType` |  | |  |  | `CHAR(4)` | Billing Type |
| `SalesOrganization` |  | |  |  | `CHAR(4)` | Sales Organization |
| `DistributionChannel` |  | |  |  | `CHAR(2)` | Distribution Channel |
| `OrganizationDivision` |  | |  |  | `CHAR(2)` | Division |
| `SoldProduct` |  | |  |  | `CHAR(40)` | Product Sold |
| `SoldProductGroup` |  | |  |  | `CHAR(9)` | Product Sold Group |
| `CustomerGroup` |  | |  |  | `CHAR(2)` | Customer Group |
| `CustomerSupplierCountry` |  | |  |  | `CHAR(3)` | Country/Region of Customer or Supplier |
| `CustomerSupplierIndustry` |  | |  |  | `CHAR(4)` | Industry Key |
| `SalesDistrict` |  | |  |  | `CHAR(6)` | Sales District |
| `BillToParty` |  | |  |  | `CHAR(10)` | Bill-to Party |
| `ShipToParty` |  | |  |  | `CHAR(10)` | Ship-to Party |
| `CnsldtnAdhocItem` |  | |  |  | `CHAR(30)` | Ad Hoc Item |
| `CnsldtnAdhocSet` |  | |  |  | `CHAR(30)` | Ad Hoc Set |
| `CnsldtnAdhocSetItem` |  | |  |  | `NUMC(8)` | Ad Hoc Set Item |
| `CustomerSupplierCorporateGroup` |  | |  |  | `CHAR(10)` | Group Key |
| `MatchingReasonCode` |  | |  |  | `CHAR(6)` | Reason Code |
| `OriginType` |  | |  |  | `CHAR(3)` | Origin Type |
| `OriginReference` |  | |  |  | `CHAR(30)` | Origin Reference |
| `CnsldtnGroupJrnlEntryBundle` |  | |  |  | `CHAR(13)` | Document Bundle Number |
| `FinancialServicesProductGroup` |  | |  |  | `CHAR(10)` | Financial Services Product Group |
| `FinancialServicesBranch` |  | |  |  | `CHAR(10)` | Financial Services Branch |
| `FinancialDataSource` |  | |  |  | `CHAR(10)` | Financial Data Source |
| `GHGCategory` |  | |  |  | `CHAR(10)` | Greenhouse Gas Category |
| `GHGScope` |  | |  |  | `CHAR(1)` | Greenhouse Gas Scope |
| `GHGScope2CalculationMethod` |  | |  |  | `CHAR(2)` | Greenhouse Gas Scope 2 Calculation Method |
| `GHGScope2ContractualInstrument` |  | |  |  | `CHAR(5)` | Greenhouse Gas Scope 2 Contractual Instrument |
| `GHGDataQualityCharacteristic` |  | |  |  | `CHAR(4)` | Greenhouse Gas Data Quality Characteristic |
| `GHGEnergyClassification` |  | |  |  | `CHAR(4)` | Greenhouse Gas Energy Classification |
| `GHGEnergyMix` |  | |  |  | `CHAR(9)` | Greenhouse Gas Energy Mix |
| `GHGEnergySourcingType` |  | |  |  | `CHAR(10)` | Greenhouse Gas Energy Sourcing Type |
| `SustainabilityModeOfTransport` |  | |  |  | `CHAR(3)` | Sustainability Mode of Transport |
| `FinancialManagementArea` |  | |  |  | `CHAR(4)` | Financial Management Area |
| `Fund` |  | |  |  | `CHAR(10)` | Fund |
| `GrantID` |  | |  |  | `CHAR(20)` | Grant |
| `CnsldtnCashLedgerChartOfAccts` |  | |  |  | `CHAR(4)` | Cash Origin Chart of Accounts |
| `CashLedgerAccount` |  | |  |  | `CHAR(10)` | Cash Origin Account |
| `PartnerFund` |  | |  |  | `CHAR(10)` | Partner Fund |
| `CnsldtnSubitemCategory` |  | |  | `cast( SubItemCategory as fincs_subitemcategory preserving type )` | `CHAR(3)` | Subitem Category |
| `CnsldtnSubitem` |  | |  | `cast( SubItem as fincs_subitem preserving type )` | `CHAR(10)` | Subitem |
| `ConsolidationPostingLevel` |  | |  | `cast( PostingLevel as fincs_postinglevel preserving type )` | `CHAR(2)` | Posting Level |
| `CnsldtnCstmSignAmtInTransCrcy` |  | |  |  | `CURR(23)` | Custom Sign - Amount in Transaction Currency |
| `CnsldtnCstmSignAmtInLoclCrcy` |  | |  |  | `CURR(23)` | Custom Sign - Amount in Local Currency |
| `CnsldtnCstmSignAmtInGrpCrcy` |  | |  |  | `CURR(23)` | Custom Sign - Amount in Group Currency |
| `CnsldtnCstmSignQtyInBaseUnit` |  | |  |  | `QUAN(23)` | Custom Sign - Quantity |
| `CnsldtnCstmSignLongQtyInBsUnit` |  | |  |  | `QUAN(29)` | Quantity |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_CnsldtnGroupJrnlEntryItem` | [1..1] |

## Source Code

```abap
@AbapCatalog: {
    sqlViewName: 'ICJRNLENTRITMDEX',
    compiler.compareFilter: true
}
@ClientHandling: {
    algorithm: #SESSION_VARIABLE
}
@AccessControl.authorizationCheck: #CHECK
@ObjectModel: {
    usageType: {
        sizeCategory: #XL,
        serviceQuality: #D,
        dataClass: #MIXED
    },
    modelingPattern: #ANALYTICAL_FACT,
    supportedCapabilities: [#SQL_DATA_SOURCE,
                            #CDS_MODELING_DATA_SOURCE,
                            #CDS_MODELING_ASSOCIATION_TARGET,
                            #EXTRACTION_DATA_SOURCE],
    sapObjectNodeType.name: 'CnsldtnGroupJournalEntryItem'
}
@VDM: {
    viewType: #BASIC,
    lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@Analytics.dataExtraction:{
    enabled: true,
    delta.changeDataCapture:{
        mapping:
        [
          {
             table: 'ACDOCU' ,
             role: #MAIN,
             viewElement: ['ConsolidationLedger', 'ConsolidationDimension', 'FiscalYear', 'CnsldtnGroupJrnlEntry', 'CnsldtnGroupJrnlEntryItem'],
             tableElement: ['RLDNR', 'RDIMEN', 'RYEAR', 'DOCNR', 'DOCLN']
          }
        ]
    }
}
@EndUserText: {
    label: 'Group Journal Entry Item Extraction'
}
@Metadata.ignorePropagatedAnnotations: true
define view I_CnsldtnGroupJrnlEntrItmDEX
  as select from P_CnsldtnGroupJrnlEntrItm

  //Extension Association
  association [1..1] to E_CnsldtnGroupJrnlEntryItem as _Extension on  $projection.ConsolidationLedger       = _Extension.ConsolidationLedger
                                                                  and $projection.ConsolidationDimension    = _Extension.ConsolidationDimension
                                                                  and $projection.FiscalYear                = _Extension.FiscalYear
                                                                  and $projection.CnsldtnGroupJrnlEntry     = _Extension.CnsldtnGroupJrnlEntry
                                                                  and $projection.CnsldtnGroupJrnlEntryItem = _Extension.CnsldtnGroupJrnlEntryItem

{
  key ConsolidationLedger,
  key ConsolidationDimension,
  key FiscalYear,
  key CnsldtnGroupJrnlEntry,
  key CnsldtnGroupJrnlEntryItem,
      GLRecordType,
      ConsolidationVersionElement,
      TransactionCurrency,
      LocalCurrency,
      GroupCurrency,
      BaseUnit,
      FiscalPeriod,
      FiscalYearPeriod,
      Company,
      ConsolidationUnit,
      ConsolidationChartOfAccounts,
      CnsldtnFinancialStatementItem,
      PartnerConsolidationUnit,
      ConsolidationGroup,
      CompanyCode,

      @API.element.releaseState: #DEPRECATED
      @API.element.successor:    'CnsldtnSubitemCategory'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'CnsldtnSubitemCategory'
      SubItemCategory,

      @API.element.releaseState: #DEPRECATED
      @API.element.successor:    'CnsldtnSubitem'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'CnsldtnSubitem'
      SubItem,

      @API.element.releaseState: #DEPRECATED
      @API.element.successor:    'ConsolidationPostingLevel'
      @VDM.lifecycle.status:    #DEPRECATED
      @VDM.lifecycle.successor: 'ConsolidationPostingLevel'
      PostingLevel,

      ConsolidationApportionment,
      CurrencyConversionsDiffType,
      ConsolidationDocumentType,
      ConsolidationAcquisitionYear,
      ConsolidationAcquisitionPeriod,
      InvesteeConsolidationUnit,
      InvestorConsolidationUnit,

      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      AmountInTransactionCurrency,

      @Semantics: { amount : {currencyCode: 'LocalCurrency'} }
      AmountInLocalCurrency,

      @Semantics: { amount : {currencyCode: 'GroupCurrency'} }
      AmountInGroupCurrency,

      @Semantics: { quantity : {unitOfMeasure : 'BaseUnit'} }
      CnsldtnQuantityInBaseUnit,

      DocumentItemText,
      ConsolidationPostgItemAutoFlag,
      BusinessTransactionType,
      PostingDate,
      CurrencyTranslationDate,
      RefConsolidationDocumentNumber,
      ReferenceFiscalYear,
      RefConsolidationPostingItem,
      RefConsolidationDocumentType,
      RefBusinessTransactionType,
      CreationDateTime,
      CreationDate,
      CreationTime,
      UserID,
      ReverseDocument,
      ReversedDocument,
      InvestmentActivityType,
      InvestmentActivity,
      ConsolidationDocReversalYear,
      ReferenceDocumentType,
      ReferenceDocumentContext,
      LogicalSystem,
      ChartOfAccounts,
      GLAccount,
      AssignmentReference,
      CostCenter,
      ProfitCenter,
      FunctionalArea,
      BusinessArea,
      ControllingArea,
      Segment,
      PartnerCostCenter,
      PartnerProfitCenter,
      PartnerFunctionalArea,
      PartnerBusinessArea,
      PartnerCompany,
      PartnerSegment,
      OrderID,
      Customer,
      Supplier,
      Product,
      ProductGroup,
      Plant,
      FinancialTransactionType,
      BillingDocumentType,
      SalesOrganization,
      DistributionChannel,
      OrganizationDivision,
      SoldProduct,
      SoldProductGroup,
      CustomerGroup,
      CustomerSupplierCountry,
      CustomerSupplierIndustry,
      SalesDistrict,
      BillToParty,
      ShipToParty,
      CnsldtnAdhocItem,
      CnsldtnAdhocSet,
      CnsldtnAdhocSetItem,
      CustomerSupplierCorporateGroup,
      MatchingReasonCode,
      OriginType,
      OriginReference,
      CnsldtnGroupJrnlEntryBundle,

      // industry-specific fields financial services
      FinancialServicesProductGroup,
      FinancialServicesBranch,
      FinancialDataSource,

      // industry-specific fields  Financial services: Green House Fields
      GHGCategory,
      GHGScope,
      GHGScope2CalculationMethod,
      GHGScope2ContractualInstrument,
      GHGDataQualityCharacteristic,
      GHGEnergyClassification,
      GHGEnergyMix,
      GHGEnergySourcingType,
      SustainabilityModeOfTransport,

      // industry-specific fields  Financial services: Public Sector Fields
      FinancialManagementArea,
      Fund,
      GrantID,
      CnsldtnCashLedgerChartOfAccts,
      CashLedgerAccount,
      PartnerFund,

      // adapted field names
      cast( SubItemCategory as fincs_subitemcategory preserving type ) as CnsldtnSubitemCategory,
      cast( SubItem as fincs_subitem preserving type )                 as CnsldtnSubitem,
      cast( PostingLevel as fincs_postinglevel preserving type )       as ConsolidationPostingLevel,
           
      // Customer sign adjusted field 
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      CnsldtnCstmSignAmtInTransCrcy,
      @Semantics: { amount : {currencyCode: 'LocalCurrency'} }
      CnsldtnCstmSignAmtInLoclCrcy,
      @Semantics: { amount : {currencyCode: 'GroupCurrency'} }
      CnsldtnCstmSignAmtInGrpCrcy,
      @Semantics: { quantity : {unitOfMeasure : 'BaseUnit'} }
      CnsldtnCstmSignQtyInBaseUnit,
      @Semantics: { quantity : {unitOfMeasure : 'BaseUnit'} }
      CnsldtnCstmSignLongQtyInBsUnit

}
```
