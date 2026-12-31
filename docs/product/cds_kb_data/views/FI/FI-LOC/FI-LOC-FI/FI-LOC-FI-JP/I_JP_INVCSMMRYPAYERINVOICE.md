---
name: I_JP_INVCSMMRYPAYERINVOICE
description: "JP Invcsmmrypayerinvoice"
app_component: FI-LOC-FI-JP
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
  - FI-LOC-FI
  - interface-view
  - component:FI-LOC-FI-JP
  - lob:Finance
---
# I_JP_INVCSMMRYPAYERINVOICE

**JP Invcsmmrypayerinvoice**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI-JP` |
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
| `CompanyCode` | ✓ | |  | `cast( bukrs as fis_bukrs )` | `CHAR(4)` | Company Code |
| `InvcSmmryPayerInvc` | ✓ | |  | `cast( invsumnr as isjp_pinr )` | `CHAR(10)` | Invoice Summary Payer Invoice |
| `InvcSmmryPayer` |  | |  | `cast( invsumpayer as isjp_ispayer )` | `CHAR(10)` | Invoice Summary Payer |
| `InvcSmmryPayerInvcGrpgUnit` |  | |  | `cast( pigrunit as isjp_pigrunit )` | `CHAR(20)` | Payer Invoice Grouping Unit |
| `Currency` |  | |  | `cast ( waers as waers)` | `CUKY(5)` | Currency Key |
| `InvcSmmryRecipient` |  | |  | `cast( invsumrecip as isjp_recipient )` | `CHAR(10)` | Invoice Summary Recipient |
| `InvcSmmryGroupingUnit` |  | |  | `cast( grunit as isjp_grpunit )` | `CHAR(20)` | Invoice Summary Grouping Unit |
| `InvcSmmryClosingDate` |  | |  | `cast( closdate as isjp_closedate )` | `DATS(8)` | Invoice Summary Closing Date |
| `InvcSmmryDueDate` |  | |  | `cast( netdt as isjp_duedate )` | `DATS(8)` | Due Date for Net Payment |
| `InvcSmmryNetAmount` |  | |  | `cast( netamnt as isjp_netamnt )` | `CURR(23)` | Invoice Summry Net Amount |
| `InvcSmmryTaxAmount` |  | |  | `cast( taxamnt as isjp_taxamnt )` | `CURR(23)` | Invoice Summry Tax Amount |
| `InvcSmmryGrossAmount` |  | |  | `cast(netamnt + taxamnt as isjp_grossamnt )` | `CURR(23)` | Invoice Summry Gross Amount |
| `InvcSmmryAmountPaid` |  | |  | `cast( paidamnt as isjp_amntpaid )` | `CURR(23)` | Invoice Summary Amount Paid |
| `InvcSmmryPrevInvoicedAmt` |  | |  | `cast( previnvamnt as isjp_previnvamnt )` | `CURR(23)` | Previous Invoiced Amount |
| `InvcSmmryCarryForwardAmt` |  | |  | `cast( carfwdamnt as isjp_carfwdamnt )` | `CURR(23)` | Carry Forward Amount |
| `InvcSmmryPrevClosingDate` |  | |  | `cast( prevclosdate as isjp_preclosedate )` | `DATS(8)` | Previous Closing Date |
| `InvcSmmryPrevDueDate` |  | |  | `cast( prevnetdt as isjp_preduedate )` | `DATS(8)` | Previous Due Date |
| `InvcSmmryPrevPayerInvoice` |  | |  | `cast( previnvsumnr as isjp_prepinr )` | `CHAR(10)` | Previous Payer Invoice |
| `InvcSmmryNextPayerInvoice` |  | |  | `cast( nextinvsumnr as isjp_nextpinr )` | `CHAR(10)` | Next Payer Invoice |
| `InvcSmmryOpenAmt` |  | |  | `cast( openamnt as isjp_amntopen )` | `CURR(23)` | Invoice Summary Open Amount |
| `ClearingDate` |  | |  | `cast( cleardate as fis_augdt )` | `DATS(8)` | Clearing Date |
| `InvcSmmryIsCancelled` |  | |  | `cast( cancelled as isjp_micancelled )` | `CHAR(1)` | Is Cancelled |
| `NumberOfOpenItems` |  | |  | `cast( nropenitems as farp_number_of_open_items )` | `INT4(10)` | Number of Items |
| `InvcSmmryBankCountry` |  | |  | `cast( banks as isjp_banks )` | `CHAR(3)` | Bank country/region key |
| `InvcSmmryBank` |  | |  | `cast( bankl as isjp_bankl )` | `CHAR(15)` | Bank Keys |
| `InvcSmmryVirtualAcctNo` |  | |  | `cast( virtacctnr as isjp_virtacctnr )` | `CHAR(10)` | Virtual Account No. |
| `_CompanyCode` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CompanyCode` | `I_CompanyCode` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IJPINVCSMMRYPI'
@ClientHandling.algorithm: #SESSION_VARIABLE
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey:true
@AccessControl.authorizationCheck: #MANDATORY
@AccessControl.personalData.blocking:#NOT_REQUIRED
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #TRANSACTIONAL
//@VDM.private:false
@VDM.viewType:#BASIC
@Metadata.allowExtensions: true
@Analytics.dataExtraction.enabled: true
@Analytics.dataCategory: #DIMENSION
@Analytics.internalName: #LOCAL
@ObjectModel.representativeKey: 'InvcSmmryPayerInvc'
@Metadata.ignorePropagatedAnnotations: true 
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities: [#ANALYTICAL_DIMENSION, 
                                     #CDS_MODELING_ASSOCIATION_TARGET, 
                                     #CDS_MODELING_DATA_SOURCE,
                                     #EXTRACTION_DATA_SOURCE,
                                     #SQL_DATA_SOURCE]

@EndUserText.label: 'Payer Invoice for Japan Invoice Smmry'

@ObjectModel.sapObjectNodeType.name: 'JP_InvoiceSummaryPayerInvoice'

define view I_Jp_InvcSmmryPayerInvoice as select from P_Jp_InvcSmmryHeader 
  association [0..1] to I_CompanyCode as _CompanyCode on $projection.CompanyCode = _CompanyCode.CompanyCode
{
    @ObjectModel.foreignKey.association: '_CompanyCode'
    key cast( bukrs as fis_bukrs )    as CompanyCode,
    key cast( invsumnr as isjp_pinr ) as InvcSmmryPayerInvc,
    //key invsumtype,
    cast( invsumpayer as isjp_ispayer )   as InvcSmmryPayer,
    cast( pigrunit as isjp_pigrunit )     as InvcSmmryPayerInvcGrpgUnit,
    cast ( waers as waers)                as Currency,
    cast( invsumrecip as isjp_recipient ) as InvcSmmryRecipient,
    cast( grunit as isjp_grpunit )     as InvcSmmryGroupingUnit,
    cast( closdate as isjp_closedate ) as InvcSmmryClosingDate,
    cast( netdt as isjp_duedate )      as InvcSmmryDueDate,
    //pinr,
    @Semantics.amount.currencyCode:'Currency'
    cast( netamnt as isjp_netamnt )         as InvcSmmryNetAmount,
    @Semantics.amount.currencyCode:'Currency'
    cast( taxamnt as isjp_taxamnt )         as InvcSmmryTaxAmount,  
    @Semantics.amount.currencyCode:'Currency'
    cast(netamnt + taxamnt as isjp_grossamnt )  as InvcSmmryGrossAmount,   
    @Semantics.amount.currencyCode:'Currency'
    cast( paidamnt as isjp_amntpaid )       as InvcSmmryAmountPaid,
    @Semantics.amount.currencyCode:'Currency'
    cast( previnvamnt as isjp_previnvamnt ) as InvcSmmryPrevInvoicedAmt,
    @Semantics.amount.currencyCode:'Currency'
    cast( carfwdamnt as isjp_carfwdamnt )   as InvcSmmryCarryForwardAmt,
    cast( prevclosdate as isjp_preclosedate ) as InvcSmmryPrevClosingDate,
    cast( prevnetdt as isjp_preduedate )      as InvcSmmryPrevDueDate,
    cast( previnvsumnr as isjp_prepinr )      as InvcSmmryPrevPayerInvoice,
    cast( nextinvsumnr as isjp_nextpinr )     as InvcSmmryNextPayerInvoice,
    @Semantics.amount.currencyCode:'Currency'
    cast( openamnt as isjp_amntopen )         as InvcSmmryOpenAmt,
    cast( cleardate as fis_augdt )            as ClearingDate,
    @Semantics.booleanIndicator: true
    cast( cancelled as isjp_micancelled )     as InvcSmmryIsCancelled,
    
    //creauser,
    //creadate,
    //creatime,
    //chanuser,
    //chandate,
    //chantime,
    cast( nropenitems as farp_number_of_open_items ) as NumberOfOpenItems,
    cast( banks as isjp_banks ) as InvcSmmryBankCountry,
    cast( bankl as isjp_bankl ) as InvcSmmryBank,
    cast( virtacctnr as isjp_virtacctnr ) as InvcSmmryVirtualAcctNo,
    
    _CompanyCode
}where invsumtype = 'P';
```
