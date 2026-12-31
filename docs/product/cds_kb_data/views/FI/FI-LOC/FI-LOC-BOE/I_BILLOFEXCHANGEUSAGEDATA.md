---
name: I_BILLOFEXCHANGEUSAGEDATA
description: "Billofexchangeusagedata"
semantic_vi: "View Billofexchangeusagedata cung cấp thông tin về dữ liệu sử dụng hóa đơn thanh toán, bao gồm mã công ty, tài khoản kế toán, và ngày dự kiến sử dụng."
keywords:
  - "bill of exchange"
  - "dữ liệu sử dụng hóa đơn thanh toán"
  - "fi"
  - "fi-loc"
  - "fi-loc-boe"
  - "accounting document"
  - "tài khoản kế toán"
  - "company code"
  - "mã công ty"
  - "planned usage date"
  - "ngày dự kiến sử dụng"
semantic_en: "The Billofexchangeusagedata view provides information about bill of exchange usage data, including the company code, accounting document, and planned usage date. It is used to analyze and report on bill of exchange usage."
app_component: FI-LOC-BOE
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
  - FI-LOC
  - FI-LOC-BOE
  - interface-view
  - component:FI-LOC-BOE
  - lob:Finance
---
# I_BILLOFEXCHANGEUSAGEDATA

**Billofexchangeusagedata**

| Property | Value |
|---|---|
| App Component | `FI-LOC-BOE` |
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
| `CompanyCode` | ✓ | |  |  | `CHAR(4)` | Company Code |
| `AccountingDocument` | ✓ | |  |  | `CHAR(10)` | Document Number of an Accounting Document |
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `AccountingDocumentItem` | ✓ | |  |  | `NUMC(3)` | Number of Line Item Within Accounting Document |
| `Cheque` |  | |  |  | `CHAR(13)` | Check number |
| `BillOfExchangeIssueDate` |  | |  |  | `DATS(8)` | Bill of Exchange Issue Date |
| `BillOfExchangeUsageDate` |  | |  |  | `DATS(8)` | Date of Bill of Exchange Usage |
| `PlannedBillOfExchangeUsage` |  | |  |  | `CHAR(1)` | Planned Usage of the Bill of Exchange |
| `BillOfExchangeDrawer` |  | |  |  | `CHAR(30)` | Name of Bill of Exchange Drawer |
| `BillOfExchangeDrawerCityName` |  | |  |  | `CHAR(30)` | City of Bill of Exchange Drawer |
| `BillOfExchangeDrawee` |  | |  |  | `CHAR(30)` | Bill of Exchange Drawee |
| `BillOfExchangeDraweeCityName` |  | |  |  | `CHAR(30)` | City of Bill of Exchange Drawee |
| `BillOfExchangeIsAccepted` |  | |  |  | `CHAR(1)` | Indicator: Bill of Exchange Was Accepted |
| `Region` |  | |  |  | `CHAR(3)` | Region (State, Province, County) |
| `BillOfExchangeDocumentStatus` |  | |  |  | `CHAR(1)` | Bill of Exchange Status |
| `BillOfExchangeProtest` |  | |  |  | `CHAR(1)` | Indicator for the Bill of Exchange Protest |
| `BillOfExchangeIsOnDemand` |  | |  |  | `CHAR(1)` | Indicator: Bill on Demand |
| `BusinessPlace` |  | |  |  | `CHAR(4)` | Business Place |
| `BusinessSectionCode` |  | |  |  | `CHAR(4)` | Section Code |
| `BillOfExchangePortfolio` |  | |  |  | `CHAR(10)` | Bill of Exchange Portfolio |
| `BillOfExchangeDataAgingDate` |  | |  |  | `DATS(8)` | Data Filter Value for Data Aging |
| `IsBusinessPurposeCompleted` |  | |  | `cast ( IsBusinessPurposeCompleted as cvp_xblck preserving type )` | `CHAR(1)` | Business Purpose Completed Flag |
| `AuthorizationGroup` |  | |  | `cast ( AuthorizationGroup as brgru preserving type )` | `CHAR(4)` | Authorization Group |
| `BillOfExchangeUsageDocument` |  | | `_OperationalAcctgDocItem` | `BillOfExchangeUsageDocument` | `CHAR(10)` | Bill of Exchange Usage Document |
| `BillOfExchangeUsage` |  | | `_OperationalAcctgDocItem` | `BillOfExchangeUsage` | `CHAR(1)` | Bill of Exchange Usage Type |
| `_OperationalAcctgDocItem` | | ✓ | | | | |

## Source Code

```abap
@VDM.viewType: #COMPOSITE
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Bill of Exchange Usage Data'
@Metadata.ignorePropagatedAnnotations: true
@Analytics.dataExtraction.enabled: false
@AccessControl.personalData.blocking: #REQUIRED
@AccessControl.personalData.blockingIndicator: ['IsBusinessPurposeCompleted']
@ObjectModel.usageType:{
  serviceQuality: #D,
  sizeCategory: #XXL,
  dataClass: #MIXED
}
//@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities:  [  #CDS_MODELING_DATA_SOURCE,
//                                        #EXTRACTION_DATA_SOURCE,
                                        #CDS_MODELING_ASSOCIATION_TARGET,
                                        #SQL_DATA_SOURCE                ]
@Consumption.dbHints: [ 'USE_HEX_PLAN' ]                                          
define view entity I_BillOfExchangeUsageData
  as select from I_BillOfExchange as _BillOfExchange
{
  key CompanyCode,
  key AccountingDocument,
  key FiscalYear,
  key AccountingDocumentItem,
      Cheque,
      BillOfExchangeIssueDate,
      BillOfExchangeUsageDate,
      PlannedBillOfExchangeUsage,
      BillOfExchangeDrawer,
      BillOfExchangeDrawerCityName,
      BillOfExchangeDrawee,
      BillOfExchangeDraweeCityName,
      @Semantics.booleanIndicator: true
      BillOfExchangeIsAccepted,
      Region,
      BillOfExchangeDocumentStatus,
      @Semantics.booleanIndicator: true
//      @API.element.releaseState: #DEPRECATED
//      @API.element.successor: 'BillOfExchangeProtest'      
//      BillOfExchangeIsProtested,
      BillOfExchangeProtest,
      @Semantics.booleanIndicator: true
      BillOfExchangeIsOnDemand,
      BusinessPlace,
      BusinessSectionCode,
      BillOfExchangePortfolio,
      BillOfExchangeDataAgingDate,
      @Semantics.booleanIndicator: true
      cast ( IsBusinessPurposeCompleted as cvp_xblck preserving type ) as IsBusinessPurposeCompleted,
      cast ( AuthorizationGroup as brgru preserving type )             as AuthorizationGroup,
      _OperationalAcctgDocItem.BillOfExchangeUsageDocument             as BillOfExchangeUsageDocument,
      _OperationalAcctgDocItem.BillOfExchangeUsage                     as BillOfExchangeUsage,
      _OperationalAcctgDocItem
}
```
