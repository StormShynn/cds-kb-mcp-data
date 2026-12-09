---
name: I_KR_EDCINCGTAXAUTHDOCUMENT
description: "KR Edcincgtaxauthdocument"
app_component: FI-LOC-FI-KR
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
  - tax
  - document
  - component:FI-LOC-FI-KR
  - lob:Finance
---
# I_KR_EDCINCGTAXAUTHDOCUMENT

**KR Edcincgtaxauthdocument**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI-KR` |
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
| `EDCTaxAuthRecordUUID` | ✓ | |  | `edoc_guid` | `CHAR(32)` | eDocument: GUID |
| `TaxInvoiceApprovalNmbr` |  | |  | `apprvl_no` | `CHAR(27)` | Approval ID for Tax Invoice of South Korea |
| `Currency` |  | |  | `cast('KRW' as waers)` | `CUKY(5)` | Currency Key |
| `EDCTaxableAmount` |  | |  | `cast((TATaxItem.tax_base_amt / 100) as hwbas)` | `CURR(23)` | Tax Base Amount in Local Currency |
| `EDCTaxAmount` |  | |  | `cast((TATaxItem.tax_amount / 100) as hwbas)` | `CURR(23)` | Tax Base Amount in Local Currency |
| `TotalAmountInCoCodeCrcy` |  | |  | `cast(TATaxItem.amount / 100 as hwbas)` | `CURR(23)` | Tax Base Amount in Local Currency |
| `KR_EDocTransferDate` |  | |  | `transfer_date` | `DATS(8)` | Transfer Date of Tax Invoice |
| `AccountingDocument` |  | |  | `belnr` | `CHAR(10)` | Document Number of an Invoice Document |
| `InvoiceDate` |  | |  | `invoice_date` | `DATS(8)` | Invoice Date in Document |
| `KR_ElectronicDocumentIssueDate` |  | |  | `issue_date` | `DATS(8)` | Issue Date |
| `KR_EDocSuplrRegistrationNumber` |  | |  | `s_supplier_stcd2` | `CHAR(11)` | Supplier: Business Registration Number |
| `KR_EDocSupplierBusinessPlace` |  | |  | `s_business_place` | `CHAR(4)` | Supplier: Business Place |
| `KR_EDocSupplierCompanyName` |  | |  | `s_company_name` | `CHAR(30)` | Supplier: Company Name |
| `KR_EDocSuplrRepresentativeName` |  | |  | `s_repres` | `CHAR(100)` | Supplier: Representative Name |
| `KR_EDocSupplierAddress` |  | |  | `s_address` | `CHAR(100)` | Supplier: Address |
| `KR_EDocBuyerRegistrationNumber` |  | |  | `b_supplier_stcd2` | `CHAR(11)` | Buyer: Business Registration Number |
| `KR_EDocBuyerBusinessPlace` |  | |  | `b_business_place` | `CHAR(4)` | Buyer: Business Place |
| `KR_EDocBuyerCompanyName` |  | |  | `b_company_name` | `CHAR(30)` | Buyer: Company Name |
| `KR_EDocBuyerRepresentativeName` |  | |  | `b_repres` | `CHAR(100)` | Buyer: Representative Name |
| `KR_EDocBuyerAddress` |  | |  | `b_address` | `CHAR(100)` | Buyer: Address |
| `KR_EDocTxInvoiceClassification` |  | |  | `invc_clfn` | `CHAR(20)` | Classification for Electronic Tax Invoice |
| `KR_EDocInvoiceType` |  | |  | `invoice_type` | `CHAR(20)` | Type of Electronic Tax Invoice |
| `KR_EDocIssuanceType` |  | |  | `issuance_type` | `CHAR(30)` | Issue Type |
| `KR_ElectronicDocumentRemark` |  | |  | `remark` | `CHAR(100)` | Remark |
| `KR_EDocReceiptBilling` |  | |  | `rcpt_billg` | `CHAR(20)` | Billing or Receipt |
| `KR_EDocBuyrRespPersnEmlAddr1` |  | |  | `buyer_email` | `CHAR(100)` | Supplier: Email Address of Person Responsible |
| `KR_EDocBuyrRespPersnEmlAddr2` |  | |  | `buyer_email1` | `CHAR(100)` | Buyer: Email Address 1 of Person Responsible |
| `KR_EDocBuyrRespPersnEmlAddr3` |  | |  | `buyer_email2` | `CHAR(100)` | Buyer: Email Address 2 of Person Responsible |
| `KR_ElectronicDocumentItemDate` |  | |  | `item_date` | `DATS(8)` | Item Date |
| `KR_ElectronicDocumentItemName` |  | |  | `item_name` | `CHAR(100)` | Item Name |
| `KR_ElectronicDocumentItemUnit` |  | |  | `cast(TATaxItem.item_unit as edc_kr_item_unit)` | `UNIT(3)` | Item Unit |
| `KR_EDocItemQuantity` |  | |  | `cast(TATaxItem.item_quantity as edc_kr_item_quantity)` | `QUAN(13)` | Item Quantity |
| `KR_EDocItmUntPriceInCoCodeCrcy` |  | |  | `cast(TATaxItem.item_unit_price as edoc_kr_item_unit_price)` | `DEC(18)` | Unit Price of Item |
| `TaxBaseAmountInCoCodeCrcy` |  | |  | `cast((TATaxItem.item_base_amt / 100) as hwbas)` | `CURR(23)` | Tax Base Amount in Local Currency |
| `TaxAmountInCoCodeCrcy` |  | |  | `cast((TATaxItem.item_tax_amount / 100) as hwbas)` | `CURR(23)` | Tax Base Amount in Local Currency |
| `KR_EDocItemRemark` |  | |  | `item_remarks` | `CHAR(100)` | Item Remarks |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.authorizationCheck:#PRIVILEGED_ONLY
@EndUserText.label: 'KR Tax Authority Docs for Incoming Invoices'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType:{
    serviceQuality: #A,
    sizeCategory: #S,
    dataClass: #TRANSACTIONAL
}
@VDM.viewType:#BASIC
@AccessControl.personalData.blocking: #NOT_REQUIRED
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.supportedCapabilities:  [  
                                        #CDS_MODELING_DATA_SOURCE,
                                       #SQL_DATA_SOURCE,
                                        #SEARCHABLE_ENTITY]

define view entity I_KR_EDCIncgTaxAuthDocument as select from edokrinvinc as TATaxItem
 {
    key edoc_guid                  as EDCTaxAuthRecordUUID,
    @Consumption.filter : { selectionType: #SINGLE, multipleSelections : true}
    @EndUserText.label : 'Approval Number'
    TATaxItem.apprvl_no             as TaxInvoiceApprovalNmbr,
    cast('KRW'  as waers)          as  Currency,
    @EndUserText.label : 'Tax Base Amount'
    @Semantics.amount.currencyCode: 'Currency'
    cast((TATaxItem.tax_base_amt / 100)  as hwbas)       as EDCTaxableAmount,
    @EndUserText.label : 'Tax Amount'
    @Semantics.amount.currencyCode: 'Currency'
    cast((TATaxItem.tax_amount / 100)  as hwbas)        as EDCTaxAmount,
    @Semantics.amount.currencyCode: 'Currency'
    cast(TATaxItem.amount / 100      as hwbas)                 as TotalAmountInCoCodeCrcy,
    TATaxItem.transfer_date         as KR_EDocTransferDate,
    TATaxItem.belnr                 as AccountingDocument,
    @EndUserText.label : 'Invoice Date'
    TATaxItem.invoice_date          as InvoiceDate,
    TATaxItem.issue_date            as KR_ElectronicDocumentIssueDate,
    TATaxItem.s_supplier_stcd2      as KR_EDocSuplrRegistrationNumber,
    TATaxItem.s_business_place      as KR_EDocSupplierBusinessPlace,
    TATaxItem.s_company_name        as KR_EDocSupplierCompanyName,
    TATaxItem.s_repres              as KR_EDocSuplrRepresentativeName,
    TATaxItem.s_address             as KR_EDocSupplierAddress,
    TATaxItem.b_supplier_stcd2      as KR_EDocBuyerRegistrationNumber,
    TATaxItem.b_business_place      as KR_EDocBuyerBusinessPlace,
    TATaxItem.b_company_name        as KR_EDocBuyerCompanyName,
    TATaxItem.b_repres              as KR_EDocBuyerRepresentativeName,
    TATaxItem.b_address             as KR_EDocBuyerAddress,
    TATaxItem.invc_clfn             as KR_EDocTxInvoiceClassification,
    TATaxItem.invoice_type          as KR_EDocInvoiceType,
    TATaxItem.issuance_type         as KR_EDocIssuanceType,
    TATaxItem.remark                as KR_ElectronicDocumentRemark,
    TATaxItem.rcpt_billg            as KR_EDocReceiptBilling,
    TATaxItem.buyer_email           as KR_EDocBuyrRespPersnEmlAddr1,
    TATaxItem.buyer_email1          as KR_EDocBuyrRespPersnEmlAddr2,
    TATaxItem.buyer_email2          as KR_EDocBuyrRespPersnEmlAddr3,
    TATaxItem.item_date             as KR_ElectronicDocumentItemDate,
    TATaxItem.item_name             as KR_ElectronicDocumentItemName,
    cast(TATaxItem.item_unit as edc_kr_item_unit)             as KR_ElectronicDocumentItemUnit,
    @Semantics.quantity.unitOfMeasure: 'KR_ElectronicDocumentItemUnit'
    cast(TATaxItem.item_quantity as edc_kr_item_quantity)         as KR_EDocItemQuantity,    
    cast(TATaxItem.item_unit_price as edoc_kr_item_unit_price)      as KR_EDocItmUntPriceInCoCodeCrcy,
    @EndUserText.label : 'Tax Base Amount on Item'
    @Semantics.amount.currencyCode: 'Currency'
    cast((TATaxItem.item_base_amt / 100)    as hwbas) as TaxBaseAmountInCoCodeCrcy,
    @EndUserText.label : 'Tax Amount on Item'
    @Semantics.amount.currencyCode: 'Currency'
    cast((TATaxItem.item_tax_amount / 100)  as hwbas) as TaxAmountInCoCodeCrcy,
    TATaxItem.item_remarks          as KR_EDocItemRemark
}
```
