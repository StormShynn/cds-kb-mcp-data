---
name: I_HR_FISCALDOCUMENT
description: "HR Fiscaldocument"
app_component: FI-LOC-LO-HR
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
  - FI-LOC-LO
  - interface-view
  - document
  - component:FI-LOC-LO-HR
  - lob:Finance
---
# I_HR_FISCALDOCUMENT

**HR Fiscaldocument**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-HR` |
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
| `CompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `BusinessSpaceCode` | ✓ | |  | `bus_space_code` | `CHAR(4)` | Business Space Code |
| `ChargingDeviceCode` | ✓ | |  | `chg_dev_code` | `CHAR(4)` | Charging Device Code |
| `FiscalDocument` | ✓ | |  | `fisc_document` | `CHAR(10)` | Fiscalized Document |
| `PostingFiscalYear` | ✓ | |  | `fiscal_year` | `NUMC(4)` | Fiscal Year |
| `HR_FiscalDocumentType` | ✓ | |  | `appli` | `CHAR(1)` | Application |
| `PostingDate` |  | |  | `budat` | `DATS(8)` | Posting Date in the Document |
| `HR_CompanyOIB` |  | |  | `comp_oib` | `CHAR(11)` | OIB of the Company |
| `FiscalPaymentMethod` |  | |  | `fisc_pay_meth` | `CHAR(1)` | Fiscal Payment Method |
| `HR_FiscalInvoiceStatus` |  | |  | `status` | `CHAR(1)` | Fiscal Invoice Status |
| `RecordCreatedDate` |  | |  | `erdat` | `DATS(8)` | Record Creation Date |
| `ObjectCreatedByUser` |  | |  | `ernam` | `CHAR(12)` | Name of Person Responsible for Creating the Object |
| `InvoiceIssueTime` |  | |  | `erzet` | `TIMS(6)` | Entry time |
| `HR_UserOIB` |  | |  | `usr_oib` | `CHAR(11)` | OIB of the User |
| `DocumentReferenceID` |  | |  | `fisc_number` | `CHAR(16)` | Reference Document Number |
| `SuplrBillgDocTotalGrossAmount` |  | |  | `amount` | `CURR(15)` | Gross Value of Billing Document in Document Currency |
| `SalesDocumentCurrency` |  | |  | `fisck` | `CUKY(5)` | SD Document Currency |
| `DeliveryIsChanged` |  | |  | `later_del` | `CHAR(1)` | Later delivery of data |
| `HR_InvoiceIsParagonInvoice` |  | |  | `paragon_inv` | `CHAR(1)` | Paragon Indicator |
| `HR_ParagonInvoice` |  | |  | `paragon_num` | `CHAR(100)` | Paragon Invoice Number |
| `IssuerProtectionCode` |  | |  | `prot_code` | `CHAR(32)` | Issuer Protection Code |
| `InvoiceUniqueIdentifier` |  | |  | `jir` | `CHAR(36)` | JIR |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label:'Fiscal documents'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType:{
  serviceQuality: #A,
  sizeCategory: #L,
  dataClass: #TRANSACTIONAL
}
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.modelingPattern:         #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities: [ 
                                      #CDS_MODELING_DATA_SOURCE,
                                      #CDS_MODELING_ASSOCIATION_TARGET,
                                      #SQL_DATA_SOURCE,
                                      #EXTRACTION_DATA_SOURCE ]
                                    
@Analytics.dataExtraction.enabled   
@ObjectModel.sapObjectNodeType.name:'BillingDocument'                              
define view entity I_HR_FiscalDocument
  as select from /ccee/fisc_croa
{
  key bukrs          as CompanyCode,
  key bus_space_code as BusinessSpaceCode,      
  key chg_dev_code   as ChargingDeviceCode,
  key fisc_document  as FiscalDocument,
  key fiscal_year    as PostingFiscalYear,
  key appli          as HR_FiscalDocumentType,
      budat          as PostingDate,
      comp_oib       as HR_CompanyOIB,
      fisc_pay_meth  as FiscalPaymentMethod,
      status         as HR_FiscalInvoiceStatus,
      erdat          as RecordCreatedDate,
      ernam          as ObjectCreatedByUser,
      erzet          as InvoiceIssueTime,
      usr_oib        as HR_UserOIB,
      fisc_number    as DocumentReferenceID,
      @Semantics.amount.currencyCode: 'SalesDocumentCurrency'
      amount         as SuplrBillgDocTotalGrossAmount,
      fisck          as SalesDocumentCurrency,
      @Semantics.booleanIndicator: true 
      later_del      as DeliveryIsChanged,
      paragon_inv    as HR_InvoiceIsParagonInvoice,
      paragon_num    as HR_ParagonInvoice,
      prot_code      as IssuerProtectionCode,
      jir            as InvoiceUniqueIdentifier
}
```
