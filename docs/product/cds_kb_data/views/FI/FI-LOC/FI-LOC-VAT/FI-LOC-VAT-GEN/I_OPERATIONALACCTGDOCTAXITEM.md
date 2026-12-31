---
name: I_OPERATIONALACCTGDOCTAXITEM
description: "Operationalacctgdoctaxitem"
app_component: FI-LOC-VAT-GEN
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
  - FI-LOC-VAT
  - interface-view
  - tax
  - item-level
  - component:FI-LOC-VAT-GEN
  - lob:Finance
---
# I_OPERATIONALACCTGDOCTAXITEM

**Operationalacctgdoctaxitem**

| Property | Value |
|---|---|
| App Component | `FI-LOC-VAT-GEN` |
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
| `TaxItem` | ✓ | |  |  | `NUMC(3)` | Number of Tax Line Item |
| `TaxItemUUID` | ✓ | |  |  | `RAW(16)` | Tax Item UUID in Tax Register |
| `TaxCode` |  | |  |  | `CHAR(2)` | Tax on Sales/Purchases Code |
| `TaxBaseAmountInCoCodeCrcy` |  | |  | `cast( TaxBaseAmountInCoCodeCrcy as hwbas_shl)` | `CURR(23)` | Tax Base Amount in Company Code Currency |
| `TaxBaseAmountInTransCrcy` |  | |  | `cast( TaxBaseAmountInTransCrcy as fwbas_shl )` | `CURR(23)` | Tax Base Amount in Transaction Currency |
| `TaxAmountInCoCodeCrcy` |  | |  | `cast( TaxAmountInCoCodeCrcy as fis_mwsts )` | `CURR(23)` | Signed Tax Amount in Company Code Currency |
| `TaxAmountInTransCrcy` |  | |  | `cast( TaxAmountInTransCrcy as wmwst_shl )` | `CURR(23)` | Tax Amount in Transaction Currency |
| `TransactionTypeDetermination` |  | |  |  | `CHAR(3)` | Transaction Key |
| `TaxAmountInRptgCrcy` |  | |  | `cast ( case when TaxDataSource = '2' then TaxAmountInRptgCrcy else case when CompanyCodeCountry = ReportingCountry and CompanyCodeCurrency = ReportingCurrency then TaxAmountInCoCodeCrcy else TaxAmountInRptgCrcy end end as glo_tax_amount_rptg_crcy )` | `CURR(23)` | Tax Amount in Reporting Currency |
| `TaxBaseAmountInRptgCrcy` |  | |  | `cast ( case when TaxDataSource = '2' then TaxBaseAmountInRptgCrcy else case when CompanyCodeCountry = ReportingCountry and CompanyCodeCurrency = ReportingCurrency then TaxBaseAmountInCoCodeCrcy else TaxBaseAmountInRptgCrcy end end as glo_taxbase_amount_rptg_crcy )` | `CURR(23)` | Tax Base Amount in Reporting Currency |
| `ReportingCountry` |  | |  |  | `CHAR(3)` | Tax Reporting Country/Region |
| `ReportingCurrency` |  | |  |  | `CUKY(5)` | Reporting Currency |
| `CompanyCodeCurrency` |  | |  |  | `CUKY(5)` | Company Code Currency |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Transaction Currency |
| `TaxDataSource` |  | |  |  | `NUMC(1)` | Source of Tax Data |
| `DebitCreditCode` |  | |  |  | `CHAR(1)` | Debit/Credit Indicator |
| `_CompanyCode` | | ✓ | | | | |
| `_JournalEntry` | | ✓ | | | | |
| `_OperationalAcctgDocItem` | | ✓ | | | | |
| `_CompanyCodeCurrency` | | ✓ | | | | |

## Source Code

```abap
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@Metadata.allowExtensions:true
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Indirect Tax Items'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType:{
    serviceQuality: #C,
    sizeCategory: #XXL,
    dataClass: #MIXED
}
@VDM.viewType: #COMPOSITE
@Analytics.dataCategory: #CUBE
@Analytics.internalName: #LOCAL
@ObjectModel.supportedCapabilities: 
   [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET, #ANALYTICAL_PROVIDER ] 
@ObjectModel.modelingPattern: #ANALYTICAL_CUBE
define view entity I_OperationalAcctgDocTaxItem
  as select from P_BSET1
{
  key CompanyCode,
  key AccountingDocument,
  key FiscalYear,
  key TaxItem,  
  key TaxItemUUID,
      TaxCode,
      
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      cast( TaxBaseAmountInCoCodeCrcy as hwbas_shl) as TaxBaseAmountInCoCodeCrcy,

      @Semantics.amount.currencyCode: 'TransactionCurrency'
      cast( TaxBaseAmountInTransCrcy as fwbas_shl ) as TaxBaseAmountInTransCrcy,
            
      @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
      cast( TaxAmountInCoCodeCrcy as fis_mwsts ) as TaxAmountInCoCodeCrcy,
      
      @Semantics.amount.currencyCode: 'TransactionCurrency'
      cast( TaxAmountInTransCrcy as wmwst_shl ) as TaxAmountInTransCrcy,
      TransactionTypeDetermination,
      
      @Semantics.amount.currencyCode: 'ReportingCurrency'
      cast ( case
      when TaxDataSource = '2'
      then TaxAmountInRptgCrcy
      else
      case
          when CompanyCodeCountry = ReportingCountry and CompanyCodeCurrency = ReportingCurrency
          then TaxAmountInCoCodeCrcy
          else TaxAmountInRptgCrcy
      end 
      end as glo_tax_amount_rptg_crcy ) as TaxAmountInRptgCrcy,
      
      @Semantics.amount.currencyCode: 'ReportingCurrency'
      cast ( case
      when TaxDataSource = '2'
      then TaxBaseAmountInRptgCrcy
      else
      case
          when CompanyCodeCountry = ReportingCountry and CompanyCodeCurrency = ReportingCurrency
          then TaxBaseAmountInCoCodeCrcy
          else TaxBaseAmountInRptgCrcy
      end
      end as glo_taxbase_amount_rptg_crcy ) as TaxBaseAmountInRptgCrcy,

      ReportingCountry,
      ReportingCurrency,
      CompanyCodeCurrency,
      TransactionCurrency,
      
      TaxDataSource,
      DebitCreditCode,
      _CompanyCode,
      _JournalEntry,
      _OperationalAcctgDocItem,
      _CompanyCodeCurrency

}
```
