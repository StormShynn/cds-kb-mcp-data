---
name: I_CN_TAXINVOICEHEADER
description: "CN Taxinvoiceheader"
app_component: FI-LOC-TIM-CN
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
  - FI-LOC-TIM
  - interface-view
  - tax
  - header-level
  - component:FI-LOC-TIM-CN
  - lob:Finance
---
# I_CN_TAXINVOICEHEADER

**CN Taxinvoiceheader**

| Property | Value |
|---|---|
| App Component | `FI-LOC-TIM-CN` |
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
| `CN_TaxInvcUUID` | ✓ | |  |  | `CHAR(32)` | China Tax Invoice UUID |
| `CN_TaxInvcCode` |  | |  |  | `CHAR(20)` | China Tax Invoice Code |
| `CN_TaxInvcNmbr` |  | |  |  | `CHAR(30)` | China Tax Invoice Number |
| `CN_TaxInvcType` |  | |  | `cast( hdr.CN_TaxInvcType as ficntaxinvc_type preserving type)` | `CHAR(1)` | China Tax Invoice Type |
| `CN_TaxInvcDate` |  | |  |  | `DATS(8)` | China Tax Invoice Date |
| `CN_TaxSellerRegnNmbr` |  | |  |  | `CHAR(20)` | China Seller Unified Social Credit Code |
| `CN_TaxSellerName` |  | |  |  | `CHAR(100)` | China Tax Invoice Seller Name |
| `CN_TaxInvcCrcy` |  | |  |  | `CUKY(5)` | Currency Key |
| `CN_TaxInvcNetAmtInInvcCrcy` |  | |  |  | `CURR(23)` | China Tax Invoice Net Amount in Invoice Currency |
| `CN_TaxInvcTaxAmtInInvcCrcy` |  | |  |  | `CURR(23)` | China Tax Invoice Tax Amount in Invoice Currency |
| `CreatedByUser` |  | |  |  | `CHAR(12)` | China Tax Invoice Administration Data Creation User |
| `CompanyCode` |  | |  | `cast( hdr.CompanyCode as fis_bukrs preserving type)` | `CHAR(4)` | Company Code |
| `Supplier` |  | |  | `cast( hdr.Supplier as elifn preserving type)` | `CHAR(10)` | Supplier's Account Number |
| `CN_TaxEntityID` |  | |  |  | `CHAR(6)` | China Tax Invoice Tax Entity ID |
| `CN_TaxBuyerRegnNmbr` |  | |  |  | `CHAR(20)` | China Buyer Unified Social Credit Code |
| `CN_TaxInvcDeductAmtInInvcCrcy` |  | |  |  | `CURR(23)` | China Tax Invoice Deductive Tax Amount in Invoice Currency |
| `CN_TaxInvcDiscNetAmtInInvcCrcy` |  | |  |  | `CURR(23)` | China Tax Invoice Net Amount in Invoice Currency |
| `CN_TaxInvcDiscTaxAmtInInvcCrcy` |  | |  |  | `CURR(23)` | China Tax Invoice Tax Amount in Invoice Currency |
| `TaxRate` |  | |  |  | `DEC(9)` | VAT Tax Rate |
| `CN_TaxInvcGldnTxSystSts` |  | |  |  | `CHAR(2)` | China Tax Invoice Status in Golden Tax System |
| `CN_TaxInvcInptProcgSts` |  | |  |  | `CHAR(1)` | China Tax Invoice Incoming Invoice Processing Status |
| `CN_TaxInvcDeductionType` |  | |  | `cast( hdr.CN_TaxInvcDeductionType as ficntaxinvc_deduct_type preserving type)` | `CHAR(1)` | China Tax Invoice Deduction Type |
| `CN_TaxInvcComment` |  | |  |  | `CHAR(1333)` | China Tax Invoice Comment |
| `CN_TaxInvoiceUsage` |  | |  |  | `CHAR(50)` | China Tax Invoice Usage |
| `CN_TaxInvoiceDataSource` |  | |  |  | `CHAR(50)` | China Tax Invoice Data Source |
| `CN_TaxInvoiceExpenseReportNmbr` |  | |  |  | `CHAR(30)` | China Tax Invoice Expense Report Number |
| `IsPostedOnAccount` |  | |  |  | `CHAR(1)` | China Tax Invoice Posted Indicator |
| `TaxCategory` |  | |  | `cast( hdr.TaxCategory as ficntax_input_vat_cat preserving type)` | `CHAR(2)` | China Tax Input VAT Category |
| `CN_TaxDeclnYear` |  | |  |  | `NUMC(4)` | China Tax Declaration Year |
| `CN_TaxDeclnMonth` |  | |  |  | `NUMC(2)` | China Tax Declaration Month |
| `TaxInvoiceBuyerAddressPhone` |  | |  |  | `CHAR(100)` | China Tax Invoice Buyer Address, Phone |
| `TaxInvoiceBuyerBankAccount` |  | |  |  | `CHAR(100)` | China Tax Invoice Buyer Bank Account Info |
| `TaxInvoiceSellerAddressPhone` |  | |  |  | `CHAR(100)` | China Tax Invoice Seller Address, Phone |
| `TaxInvoiceSellerBankAccount` |  | |  |  | `CHAR(100)` | China Tax Invoice Seller Bank Account Info |
| `CN_TaxInvoiceVehicleType` |  | |  |  | `CHAR(80)` | China Tax Invoice Vehicle Type |
| `CN_TaxInvoiceVehFactoryModel` |  | |  |  | `CHAR(100)` | Tax Invoice Vehicle Factory Model |
| `CN_TaxInvoiceVehicleProdnPlace` |  | |  |  | `CHAR(80)` | China Tax Invoice Vehicle Place of Production |
| `CN_TaxInvoiceVehicleCertNumber` |  | |  |  | `CHAR(100)` | China Tax Invoice Vehicle Certification Number |
| `CN_TaxInvoiceVehImportCertNmbr` |  | |  |  | `CHAR(80)` | China Tax Invoice Vehicle Import Certification Number |
| `CN_TaxInvoiceVehicleInspNumber` |  | |  |  | `CHAR(80)` | China Tax Invoice Vehicle Inspection Number |
| `CN_TaxInvoiceVehicleEngineNmbr` |  | |  |  | `CHAR(120)` | China Tax Invoice Vehicle Engine Number |
| `CN_TaxInvoiceVehicleNumber` |  | |  |  | `CHAR(40)` | China Tax Invoice Vehicle Number |
| `CN_TaxInvcVehTotAmtInInvcCrcy` |  | |  |  | `CURR(13)` | China Tax Invoice Vehicle Total Amount |
| `CN_TaxInvoiceVehTxnRecordNmbr` |  | |  |  | `CHAR(100)` | China Tax Invoice Vehicle Taxation Record Number |
| `CN_TaxInvoiceVehicleTonnage` |  | |  |  | `CHAR(40)` | China Tax Invoice Vehicle Tonnage |
| `CN_TaxInvoiceVehPassengerLimit` |  | |  |  | `CHAR(40)` | China Tax Invoice Vehicle Limitation on Passengers |
| `PurchasingOrganization` |  | |  | `cast( hdr.PurchasingOrganization as ekorg preserving type)` | `CHAR(4)` | Purchasing Organization |
| `PurchasingGroup` |  | |  | `cast( hdr.PurchasingGroup as ekgrp preserving type)` | `CHAR(3)` | Purchasing Group |
| `_InvoiceType` | | ✓ | | | | |
| `_Supplier` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_InvoiceType` | `I_CN_TaxInvcType` | [1] |
| `_Supplier` | `I_Supplier` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #MANDATORY
@AccessControl.personalData.blocking: #REQUIRED
@EndUserText.label: 'China Tax Invoice Header'
@VDM.viewType:  #COMPOSITE
@VDM.lifecycle.contract.type:#PUBLIC_LOCAL_API
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, 
                                      #CDS_MODELING_ASSOCIATION_TARGET ]
@ObjectModel.usageType:{
    serviceQuality: #A,
    sizeCategory: #XL,
    dataClass: #TRANSACTIONAL
}
define view entity I_CN_TaxInvoiceHeader as select from I_CN_TaxInputInvc as hdr

association [1]    to I_CN_TaxInvcType          as _InvoiceType            on $projection.CN_TaxInvcType = _InvoiceType.CN_TaxInvcType

association [0..1] to I_Supplier                as _Supplier               on $projection.Supplier = _Supplier.Supplier
{
  key hdr.CN_TaxInvcUUID,

      hdr.CN_TaxInvcCode,
      hdr.CN_TaxInvcNmbr,
      
//      @ObjectModel.sapObjectNodeTypeReference:'CN_ValueAddedTaxInvoiceType'
      cast( hdr.CN_TaxInvcType as ficntaxinvc_type preserving type) as CN_TaxInvcType,
//      hdr.CN_TaxInvcType,
      @Semantics.businessDate.at: true
      hdr.CN_TaxInvcDate,
      hdr.CN_TaxSellerRegnNmbr,
      hdr.CN_TaxSellerName,
      hdr.CN_TaxInvcCrcy,
      @Semantics.amount.currencyCode: 'CN_TaxInvcCrcy'
      hdr.CN_TaxInvcNetAmtInInvcCrcy,
      @Semantics.amount.currencyCode: 'CN_TaxInvcCrcy'
      hdr.CN_TaxInvcTaxAmtInInvcCrcy,  
      hdr.CreatedByUser,
//      hdr.CompanyCode,
      cast( hdr.CompanyCode as fis_bukrs preserving type) as CompanyCode,
      cast( hdr.Supplier as elifn preserving type) as Supplier,
      hdr.CN_TaxEntityID,
      
      
      hdr.CN_TaxBuyerRegnNmbr,
      @Semantics.amount.currencyCode: 'CN_TaxInvcCrcy'
      hdr.CN_TaxInvcDeductAmtInInvcCrcy,
//      cast( hdr.CN_TaxEntityID as FARP_BUPLA )as BusinessPlace,
      @Semantics.amount.currencyCode: 'CN_TaxInvcCrcy'
      hdr.CN_TaxInvcDiscNetAmtInInvcCrcy,
      @Semantics.amount.currencyCode: 'CN_TaxInvcCrcy'
      hdr.CN_TaxInvcDiscTaxAmtInInvcCrcy,
      hdr.TaxRate,
      @ObjectModel.sapObjectNodeTypeReference:'CN_ValueAddedTaxInvoiceSystSts'
      hdr.CN_TaxInvcGldnTxSystSts,
      //@ObjectModel.readOnly: true
      @ObjectModel.sapObjectNodeTypeReference:'CN_ValueAddedTaxInvcProcgSts'
      hdr.CN_TaxInvcInptProcgSts,
      @ObjectModel.sapObjectNodeTypeReference:'CN_ValueAddedTaxDeductionType'
      cast( hdr.CN_TaxInvcDeductionType as ficntaxinvc_deduct_type preserving type) as CN_TaxInvcDeductionType,
      hdr.CN_TaxInvcComment,
      hdr.CN_TaxInvoiceUsage,
      hdr.CN_TaxInvoiceDataSource,
      hdr.CN_TaxInvoiceExpenseReportNmbr,
      hdr.IsPostedOnAccount,
      @ObjectModel.sapObjectNodeTypeReference:'CN_ValueAddedTaxInvoiceCat'
      cast( hdr.TaxCategory as ficntax_input_vat_cat preserving type) as TaxCategory,
      //@ObjectModel.readOnly: true
      hdr.CN_TaxDeclnYear,
      //@ObjectModel.readOnly: true
      hdr.CN_TaxDeclnMonth,
      hdr.TaxInvoiceBuyerAddressPhone,
      hdr.TaxInvoiceBuyerBankAccount,
      hdr.TaxInvoiceSellerAddressPhone,
      hdr.TaxInvoiceSellerBankAccount,
      // Vehicle Invoice
      hdr.CN_TaxInvoiceVehicleType,
      hdr.CN_TaxInvoiceVehFactoryModel,
      hdr.CN_TaxInvoiceVehicleProdnPlace,
      hdr.CN_TaxInvoiceVehicleCertNumber,
      hdr.CN_TaxInvoiceVehImportCertNmbr,
      hdr.CN_TaxInvoiceVehicleInspNumber,
      hdr.CN_TaxInvoiceVehicleEngineNmbr,
      hdr.CN_TaxInvoiceVehicleNumber,
      @Semantics.amount.currencyCode: 'CN_TaxInvcCrcy'
      hdr.CN_TaxInvcVehTotAmtInInvcCrcy,
      hdr.CN_TaxInvoiceVehTxnRecordNmbr,
      hdr.CN_TaxInvoiceVehicleTonnage,
      hdr.CN_TaxInvoiceVehPassengerLimit,
      cast( hdr.PurchasingOrganization as ekorg preserving type) as PurchasingOrganization,
      cast( hdr.PurchasingGroup as ekgrp preserving type) as PurchasingGroup,
      
      _InvoiceType,
      _Supplier

} where
  hdr.IsDeleted <> 'X'
```
