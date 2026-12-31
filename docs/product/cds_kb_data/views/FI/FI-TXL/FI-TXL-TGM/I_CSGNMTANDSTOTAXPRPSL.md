---
name: I_CSGNMTANDSTOTAXPRPSL
description: "Csgnmtandstotaxprpsl"
app_component: FI-TXL-TGM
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
  - FI-TXL
  - FI-TXL-TGM
  - interface-view
  - tax
  - component:FI-TXL-TGM
  - lob:Finance
---
# I_CSGNMTANDSTOTAXPRPSL

**Csgnmtandstotaxprpsl**

| Property | Value |
|---|---|
| App Component | `FI-TXL-TGM` |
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
| `ProposalTaxPostingIdentifier` | ✓ | |  | `ptxnr` | `CHAR(32)` | Proposal Tax Posting UUID |
| `CrossBorderTaxProposalCategory` |  | |  | `ptxtype` | `CHAR(1)` | Process Type |
| `CrossBorderTaxPrpslSubcategory` |  | |  | `ptxsubtype` | `CHAR(1)` | Consignment Type |
| `MaterialDocument` |  | |  | `mblnr` | `CHAR(10)` | Number of Material Document |
| `MaterialDocumentYear` |  | |  | `mjahr` | `NUMC(4)` | Material Document Year |
| `NrOfMaterialDocumentHeaders` |  | |  | `hdr_counter` | `NUMC(6)` | Material Document Header Counter |
| `OutboundDelivery` |  | |  | `vbeln` | `CHAR(10)` | Delivery |
| `TransactionCurrency` |  | |  | `waerk` | `CUKY(5)` | SD Document Currency |
| `CompanyCode` |  | |  | `bukrs` | `CHAR(4)` | Company Code |
| `ReversedMaterialDocument` |  | |  | `smbln` | `CHAR(10)` | Reversed Material Document |
| `ReversedMaterialDocumentYear` |  | |  | `sjahr` | `NUMC(4)` | Reversed Material Document Year |
| `NrOfReversedMatlDocHeaders` |  | |  | `cr_counter` | `NUMC(6)` | Canceled/Reversed Material Document Header Counter |
| `MaterialDocPostgDate` |  | |  | `budat` | `DATS(8)` | Actual Goods Movement Date |
| `MaterialDocumentCreationDate` |  | |  | `cpudt` | `DATS(8)` | Day On Which Accounting Document Was Entered |
| `MaterialDocCreationTime` |  | |  | `cputm` | `TIMS(6)` | Time of Entry |
| `Customer` |  | |  | `kunnr` | `CHAR(10)` | Customer Number |
| `TaxDepartureCountry` |  | |  | `otaxcnty` | `CHAR(3)` | Tax Departure Country/Region |
| `TaxDestinationCountry` |  | |  | `itaxcnty` | `CHAR(3)` | Tax Destination Country/Region |
| `TaxPostingStatus` |  | |  | `taxstatus` | `CHAR(1)` | Tax Posting Status |
| `TaxPostingReverseCode` |  | |  | `reversecode` | `CHAR(1)` | Reversal Code |
| `TaxPostingCancelCode` |  | |  | `cancelcode` | `CHAR(1)` | Cancellation Code |
| `JournalEntry` |  | |  | `belnr` | `CHAR(10)` | Document Number of an Accounting Document |
| `FiscalYear` |  | |  | `cast(TaxPropslHearder.gjahr as fis_gjahr_no_conv preserving type)` | `NUMC(4)` | Fiscal Year |
| `PostingDate` |  | |  | `fibudat` | `DATS(8)` | Posting Date in FI Document |
| `CustomerVATRegistration` |  | |  | `stceg` | `CHAR(20)` | VAT Registration Number |
| `DeptrCtryCoCodeVATRegnNumber` |  | |  | `ostceg` | `CHAR(20)` | CoCode VAT Registration Number in Tax Departure C/R |
| `DestCtryCoCodeVATRegnNumber` |  | |  | `istceg` | `CHAR(20)` | CoCode VAT Registration Number in Tax Destination C/R |
| `CreatedByUser` |  | |  | `ernam` | `CHAR(12)` | Name of Person Responsible for Creating the Object |
| `CreationDate` |  | |  | `erdat` | `DATS(8)` | Record Creation Date |
| `CreationTime` |  | |  | `erzet` | `TIMS(6)` | Entry time |
| `LastChangedByUser` |  | |  | `upnam` | `CHAR(12)` | Last Changed By |
| `LastChangeDate` |  | |  | `updat` | `DATS(8)` | Date on which object was last changed |
| `LastChangeTime` |  | |  | `uptim` | `TIMS(6)` | Last Changed At |
| `IncotermsPart1` |  | |  | `inco1` | `CHAR(3)` | Incoterms (Part 1) |
| `AccountingExchangeRate` |  | |  | `cast( TaxPropslHearder.kurrf as kurrf_not_converted preserving type )` | `DEC(9)` | Exchange Rate for FI Postings |
| `DestinationCountry` |  | |  | `land1` | `CHAR(3)` | Destination Country/Region |
| `Region` |  | |  | `regio` | `CHAR(3)` | Region (State, Province, County) |
| `ForeignTradeStstclCurrency` |  | |  | `grwcu` | `CUKY(5)` | Currency of statistical values for foreign trade |
| `SalesOrganization` |  | |  | `vkorg` | `CHAR(4)` | Sales Organization |
| `IsIntrastatReportingRelevant` |  | |  | `intra_rel` | `CHAR(1)` | Relevant for Intrastat Reporting |
| `IsIntrastatReportingExcluded` |  | |  | `intra_excl` | `CHAR(1)` | Exclude from Intrastat Reporting |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ITAXPRPSLHEAD'
@AbapCatalog.preserveKey:true
@VDM.viewType: #BASIC
@ObjectModel.usageType.sizeCategory: #XXL
@ObjectModel.usageType.serviceQuality: #B
@ObjectModel.usageType.dataClass: #MASTER
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations:true
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Tax Proposal Posting Header'
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities:[
  #CDS_MODELING_DATA_SOURCE,
  #CDS_MODELING_ASSOCIATION_TARGET,
  #SQL_DATA_SOURCE,
  #EXTRACTION_DATA_SOURCE
]
@Analytics.dataExtraction.enabled:true
@ObjectModel.sapObjectNodeType.name: 'ConsignmentAndSTOTaxProposal'
define view I_CsgnmtAndSTOTaxPrpsl
  as select from ptxph as TaxPropslHearder
{

  key TaxPropslHearder.ptxnr                                                as ProposalTaxPostingIdentifier,
      TaxPropslHearder.ptxtype                                              as CrossBorderTaxProposalCategory,
      TaxPropslHearder.ptxsubtype                                           as CrossBorderTaxPrpslSubcategory,
      TaxPropslHearder.mblnr                                                as MaterialDocument, //
      TaxPropslHearder.mjahr                                                as MaterialDocumentYear, //
      TaxPropslHearder.hdr_counter                                          as NrOfMaterialDocumentHeaders,
      TaxPropslHearder.vbeln                                                as OutboundDelivery, //
      @Semantics.currencyCode:true
      TaxPropslHearder.waerk                                                as TransactionCurrency, //
      TaxPropslHearder.bukrs                                                as CompanyCode, //
      TaxPropslHearder.smbln                                                as ReversedMaterialDocument, //
      TaxPropslHearder.sjahr                                                as ReversedMaterialDocumentYear, //
      TaxPropslHearder.cr_counter                                           as NrOfReversedMatlDocHeaders,
      TaxPropslHearder.budat                                                as MaterialDocPostgDate,
      TaxPropslHearder.cpudt                                                as MaterialDocumentCreationDate, //
      @Semantics.systemTime.createdAt:true
      TaxPropslHearder.cputm                                                as MaterialDocCreationTime,
      TaxPropslHearder.kunnr                                                as Customer, //
      TaxPropslHearder.otaxcnty                                             as TaxDepartureCountry, //
      TaxPropslHearder.itaxcnty                                             as TaxDestinationCountry, //
      TaxPropslHearder.taxstatus                                            as TaxPostingStatus,
      TaxPropslHearder.reversecode                                          as TaxPostingReverseCode,
      TaxPropslHearder.cancelcode                                           as TaxPostingCancelCode,
      TaxPropslHearder.belnr                                                as JournalEntry, //
      //For fixing ATC priority 4 - POC_ANNOTA GFNC conv. exit doesn't match '' of GFN default data element
      cast(TaxPropslHearder.gjahr as fis_gjahr_no_conv preserving type) as FiscalYear,      
      //TaxPropslHearder.gjahr                                                as FiscalYear, //
      TaxPropslHearder.fibudat                                              as PostingDate, //
      TaxPropslHearder.stceg                                                as CustomerVATRegistration, //
      TaxPropslHearder.ostceg                                               as DeptrCtryCoCodeVATRegnNumber,
      TaxPropslHearder.istceg                                               as DestCtryCoCodeVATRegnNumber,
      TaxPropslHearder.ernam                                                as CreatedByUser,
      TaxPropslHearder.erdat                                                as CreationDate,
      TaxPropslHearder.erzet                                                as CreationTime,
      TaxPropslHearder.upnam                                                as LastChangedByUser,
      TaxPropslHearder.updat                                                as LastChangeDate,
      TaxPropslHearder.uptim                                                as LastChangeTime,
      TaxPropslHearder.inco1                                                as IncotermsPart1, //
      cast( TaxPropslHearder.kurrf as kurrf_not_converted preserving type ) as AccountingExchangeRate, //
      TaxPropslHearder.land1                                                as DestinationCountry, // same value with field itaxcnty
      TaxPropslHearder.regio                                                as Region, //
      @Semantics.currencyCode:true
      TaxPropslHearder.grwcu                                                as ForeignTradeStstclCurrency,
      TaxPropslHearder.vkorg                                                as SalesOrganization,
      TaxPropslHearder.intra_rel                                            as IsIntrastatReportingRelevant, //
      TaxPropslHearder.intra_excl                                           as IsIntrastatReportingExcluded //
      //TaxPropslHearder.lfdat       as GoodsArrivalDate
}
```
