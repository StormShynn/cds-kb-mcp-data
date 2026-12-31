---
name: I_BILLOFEXCHANGE
description: "Billofexchange"
semantic_vi: "View Billofexchange hiển thị dữ liệu hóa đơn trao đổi, bao gồm ngày phát hành và sử dụng, người ký, và kế hoạch sử dụng, cho các tài liệu kế toán trong công ty."
keywords:
  - "billofexchange"
  - "exchange bill"
  - "đơn trao đổi"
  - "hóa đơn trao đổi"
  - "accounting document"
  - "tài liệu kế toán"
  - "company code"
  - "code công ty"
  - "sap fi"
  - "fi sap"
semantic_en: "The Billofexchange view exposes exchange bill data, including issue and usage dates, drawers, and planned usage, for accounting documents in a company."
app_component: FI-LOC-BOE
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
  - FI-LOC
  - FI-LOC-BOE
  - interface-view
  - component:FI-LOC-BOE
  - lob:Finance
---
# I_BILLOFEXCHANGE

**Billofexchange**

| Property | Value |
|---|---|
| App Component | `FI-LOC-BOE` |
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
| `CompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `AccountingDocument` | ✓ | |  | `belnr` | `CHAR(10)` | Document Number of an Accounting Document |
| `FiscalYear` | ✓ | |  | `cast(gjahr as fis_gjahr_no_conv preserving type)` | `NUMC(4)` | Fiscal Year |
| `AccountingDocumentItem` | ✓ | |  | `buzei` | `NUMC(3)` | Number of Line Item Within Accounting Document |
| `Cheque` |  | |  | `cast(boeno as chect)` | `CHAR(13)` | Check number |
| `BillOfExchangeIssueDate` |  | |  | `wdate` | `DATS(8)` | Bill of Exchange Issue Date |
| `BillOfExchangeUsageDate` |  | |  | `wverd` | `DATS(8)` | Date of Bill of Exchange Usage |
| `BillOfExchangeUsage` |  | |  | `cast( wevwv as farp_wverw preserving type )` | `CHAR(1)` | Bill of Exchange Usage Type |
| `PlannedBillOfExchangeUsage` |  | |  | `wevwv` | `CHAR(1)` | Planned Usage of the Bill of Exchange |
| `BillOfExchangeDrawer` |  | |  | `wname` | `CHAR(30)` | Name of Bill of Exchange Drawer |
| `BillOfExchangeDrawerCityName` |  | |  | `wort1` | `CHAR(30)` | City of Bill of Exchange Drawer |
| `BillOfExchangeDrawee` |  | |  | `wbzog` | `CHAR(30)` | Bill of Exchange Drawee |
| `BillOfExchangeDraweeCityName` |  | |  | `wort2` | `CHAR(30)` | City of Bill of Exchange Drawee |
| `BillOfExchangeDomicileText` |  | |  | `wbank` | `CHAR(60)` | Bank Address Where a Bill of Exchange Can Be Paid (Domestic) |
| `BillOfExchangeIsAccepted` |  | |  | `xaktz` | `CHAR(1)` | Indicator: Bill of Exchange Was Accepted |
| `Region` |  | |  | `regio` | `CHAR(3)` | Region (State, Province, County) |
| `BillOfExchangeDocumentStatus` |  | |  | `wstat` | `CHAR(1)` | Bill of Exchange Status |
| `BillOfExchangeIsProtested` |  | |  | `wgbkz` | `CHAR(1)` | Indicator for the Bill of Exchange Protest |
| `BillOfExchangeProtest` |  | |  | `wgbkz` | `CHAR(1)` | Indicator for the Bill of Exchange Protest |
| `BillOfExchangeIsOnDemand` |  | |  | `xsiwe` | `CHAR(1)` | Indicator: Bill on Demand |
| `BusinessPlace` |  | |  | `bupla` | `CHAR(4)` | Business Place |
| `BusinessSectionCode` |  | |  | `secco` | `CHAR(4)` | Section Code |
| `BillOfExchangePortfolio` |  | |  | `portf` | `CHAR(10)` | Bill of Exchange Portfolio |
| `BillOfExchangeCntrlBankLocText` |  | |  | `wlzbp` | `CHAR(60)` | State Central Bank Location |
| `BOEDraweeBankKey` |  | |  | `bank` | `CHAR(15)` | Bank Keys |
| `BillOfExchangeDataAgingDate` |  | |  | `_dataaging` | `DATS(8)` | Data Filter Value for Data Aging |
| `IsBusinessPurposeCompleted` |  | |  | `cast( ' ' as cvp_xblck preserving type )` | `CHAR(1)` | Business Purpose Completed Flag |
| `AuthorizationGroup` |  | |  | `cast( ' ' as brgru preserving type )` | `CHAR(4)` | Authorization Group |
| `BankAccount` |  | |  | `accou` | `CHAR(18)` | Bank Account Number |
| `BOESupplierForPresentation` |  | |  | `vendr` | `CHAR(16)` | Account Number of Supplier |
| `BOEReferenceProcedure` |  | |  | `reference_procedure` | `CHAR(2)` | Reference Procedure |
| `BOEReferenceObjectKey` |  | |  | `reference_object_key` | `CHAR(32)` | Reference Object Key |
| `_OperationalAcctgDocItem` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_JournalEntry` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_BillOfExchange` | [1..1] |
| `_OperationalAcctgDocItem` | `I_OperationalAcctgDocItem` | [1..1] |
| `_CompanyCode` | `I_CompanyCode` | [1..1] |
| `_FiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_JournalEntry` | `I_JournalEntry` | [1..1] |

## Source Code

```abap
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Bill of Exchange'
@Metadata.ignorePropagatedAnnotations: true
@Analytics.dataExtraction.enabled: true
@AccessControl.personalData.blocking: #REQUIRED
@AccessControl.personalData.blockingIndicator: ['IsBusinessPurposeCompleted']
@ObjectModel.usageType:{
  serviceQuality: #D,
  sizeCategory: #XXL,
  dataClass: #MIXED
}
@ObjectModel.supportedCapabilities:  [  #CDS_MODELING_DATA_SOURCE,
                                        #UI_PROVIDER_PROJECTION_SOURCE,
                                        #CDS_MODELING_ASSOCIATION_TARGET,
                                        #SQL_DATA_SOURCE,
                                        #EXTRACTION_DATA_SOURCE                ]
@ObjectModel.modelingPattern:           #ANALYTICAL_DIMENSION           
@ObjectModel.sapObjectNodeType.name: 'JournalEntryItemBillOfExchange'
@Consumption.dbHints: [ 'USE_HEX_PLAN' ]      
define view entity I_BillOfExchange as select from bsed
  association [1..1] to E_BillOfExchange          as _Extension               on  $projection.CompanyCode            = _Extension.CompanyCode
                                                                              and $projection.FiscalYear             = _Extension.FiscalYear
                                                                              and $projection.AccountingDocument     = _Extension.AccountingDocument
                                                                              and $projection.AccountingDocumentItem = _Extension.AccountingDocumentItem
  association [1..1] to I_OperationalAcctgDocItem as _OperationalAcctgDocItem on  $projection.CompanyCode            = _OperationalAcctgDocItem.CompanyCode
                                                                              and $projection.FiscalYear             = _OperationalAcctgDocItem.FiscalYear
                                                                              and $projection.AccountingDocument     = _OperationalAcctgDocItem.AccountingDocument
                                                                              and $projection.AccountingDocumentItem = _OperationalAcctgDocItem.AccountingDocumentItem
  association [1..1] to I_CompanyCode             as _CompanyCode             on  $projection.CompanyCode = _CompanyCode.CompanyCode                                                                         
  association [0..1] to I_FiscalYearForCompanyCode as _FiscalYear             on  $projection.FiscalYear  = _FiscalYear.FiscalYear
                                                                              and $projection.CompanyCode = _FiscalYear.CompanyCode
  association [1..1] to I_JournalEntry             as _JournalEntry            on  $projection.CompanyCode        = _JournalEntry.CompanyCode
                                                                               and $projection.AccountingDocument = _JournalEntry.AccountingDocument
                                                                               and $projection.FiscalYear         = _JournalEntry.FiscalYear                                                                                                                                                                                                                                                                                               
{
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CompanyCodeStdVH',
                     element: 'CompanyCode' }
        }] 
      @ObjectModel.foreignKey.association: '_CompanyCode' 
  key bukrs                                                                           as CompanyCode,
      _CompanyCode,
      @ObjectModel.foreignKey.association: '_JournalEntry'
  key belnr                                                                           as AccountingDocument,
      _JournalEntry,
      @ObjectModel.foreignKey.association: '_FiscalYear'
  key cast(gjahr as fis_gjahr_no_conv preserving type)                                as FiscalYear,
      _FiscalYear,
  key buzei                                                                           as AccountingDocumentItem,
      cast(boeno as chect)                                                            as Cheque,
      wdate                                                                           as BillOfExchangeIssueDate,
      wverd                                                                           as BillOfExchangeUsageDate,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor: 'PlannedBillOfExchangeUsage'
      cast( wevwv as farp_wverw preserving type )                                     as BillOfExchangeUsage,
      wevwv                                                                           as PlannedBillOfExchangeUsage,
      wname                                                                           as BillOfExchangeDrawer,
      wort1                                                                           as BillOfExchangeDrawerCityName,
      wbzog                                                                           as BillOfExchangeDrawee,
      wort2                                                                           as BillOfExchangeDraweeCityName,
      wbank                                                                           as BillOfExchangeDomicileText,
      @Semantics.booleanIndicator: true
      xaktz                                                                           as BillOfExchangeIsAccepted,
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_RegionVH',
                     element: 'Region' }
        }]       
      regio                                                                           as Region,
      wstat                                                                           as BillOfExchangeDocumentStatus,
      @Semantics.booleanIndicator: true
      @API.element.releaseState: #DEPRECATED
      @API.element.successor: 'BillOfExchangeProtest'
      wgbkz                                                                           as BillOfExchangeIsProtested,
      wgbkz                                                                           as BillOfExchangeProtest,
      @Semantics.booleanIndicator: true
      xsiwe                                                                           as BillOfExchangeIsOnDemand,
      bupla                                                                           as BusinessPlace,
      secco                                                                           as BusinessSectionCode,        
      portf                                                                           as BillOfExchangePortfolio,
      wlzbp                                                                           as BillOfExchangeCntrlBankLocText,
      bank                                                                            as BOEDraweeBankKey,
      _dataaging                                                                      as BillOfExchangeDataAgingDate,
      @Semantics.booleanIndicator: true
      cast( ' ' as cvp_xblck preserving type ) as IsBusinessPurposeCompleted,
      cast( '    ' as brgru preserving type ) as AuthorizationGroup,
      accou as BankAccount, // CM 40121 (2025) Inclusion Fields in I_BILLOFEXCHANGE CDS by Fiona
      vendr as BOESupplierForPresentation, // CM 40121 (2025) Inclusion Fields in I_BILLOFEXCHANGE CDS by Fiona
      reference_procedure as BOEReferenceProcedure,
      reference_object_key as BOEReferenceObjectKey,
      _OperationalAcctgDocItem
}
```
