---
name: I_JP_ANNEX205APBOOKCUBE
description: "JP Annex 205APBOOKCUBE"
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
  - analytical
  - component:FI-LOC-FI-JP
  - lob:Finance
---
# I_JP_ANNEX205APBOOKCUBE

**JP Annex 205APBOOKCUBE**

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
| `Supplier` | ✓ | |  |  | `CHAR(10)` | Supplier |
| `SourceLedger` | ✓ | |  |  | `CHAR(2)` | Source Ledger |
| `CompanyCode` | ✓ | |  |  | `CHAR(4)` | Company Code |
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `AccountingDocument` | ✓ | |  |  | `CHAR(10)` | Journal Entry |
| `LedgerGLLineItem` | ✓ | |  |  | `CHAR(6)` | General Ledger Journal Entry Line Item |
| `Ledger` | ✓ | |  |  | `CHAR(2)` | Ledger in General Ledger Accounting |
| `PurchasingDocument` |  | |  |  | `CHAR(10)` | Purchasing Document |
| `JP_Annex205APLeadingAcctgDoc` |  | |  |  | `CHAR(10)` | Japan Annex21(5) Leading Accounting Document Number |
| `AccountingDocumentType` |  | |  |  | `CHAR(2)` | Journal Entry Type |
| `FiscalPeriod` |  | |  |  | `NUMC(3)` | Fiscal Period |
| `PostingDate` |  | |  |  | `DATS(8)` | Posting Date |
| `DocumentDate` |  | |  |  | `DATS(8)` | Journal Entry Date |
| `ClearingDate` |  | |  |  | `DATS(8)` | Clearing Date |
| `AccountingDocumentHeaderText` |  | | `_Header` | `AccountingDocumentHeaderText` | `CHAR(25)` | Document Header Text |
| `DocumentItemText` |  | |  |  | `CHAR(50)` | Item Text |
| `ChartOfAccounts` |  | |  |  | `CHAR(4)` | Chart of Accounts |
| `GLAccount` |  | |  |  | `CHAR(10)` | G/L Account |
| `ReferenceDocument` |  | |  |  | `CHAR(10)` | Reference Doc. Number |
| `ReferenceDocumentItem` |  | |  |  | `NUMC(6)` | Reference Document Item |
| `PurchasingDocumentItem` |  | |  |  | `NUMC(5)` | Purchasing Document Item |
| `Product` |  | |  |  | `CHAR(40)` | Product |
| `DebitCreditCodeName` |  | |  |  | `CHAR(60)` | Debit/Credit Code Name |
| `DebitCreditCode` |  | |  |  | `CHAR(1)` | Debit/Credit Code |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Transaction Currency |
| `AmountInTransactionCurrency` |  | |  | `cast( AmountInTransactionCurrency as fis_wsl preserving type )` | `CURR(23)` | Amount in Transaction Currency |
| `CompanyCodeCurrency` |  | |  |  | `CUKY(5)` | Company Code Currency |
| `AmountInCompanyCodeCurrency` |  | |  | `cast( AmountInCompanyCodeCurrency as fis_hsl preserving type )` | `CURR(23)` | Amount in Company Code Currency |
| `AcctsPyblAmtInCCCrcy` |  | |  | `case FinancialAccountType when 'K' then cast( AmountInCompanyCodeCurrency as fins_cfs_accpay preserving type ) else cast ( cast ('0' as abap.curr( 23,2)) as fins_cfs_accpay preserving type ) end` | `CURR(23)` | Increase (Decrease) in Accounts Payable (Net) |
| `BaseUnit` |  | |  |  | `UNIT(3)` | Base Unit of Measure |
| `Quantity` |  | |  | `cast( abs(Quantity) as glo_jp_anx20_quantity preserving type )` | `QUAN(23)` | Quantity of Japan Annex21 |
| `OrderPriceUnit` |  | | `_PurchasingDocumentItem` | `OrderPriceUnit` | `UNIT(3)` | Order Price Unit (Purchasing) |
| `NetPriceQuantity` |  | |  | `cast( _PurchasingDocumentItem.NetPriceQuantity as glo_jp_netpriceqty )` | `QUAN(5)` | Net price quantity |
| `NetPriceAmount` |  | | `_PurchasingDocumentItem` | `NetPriceAmount` | `CURR(11)` | Net Price in Purchasing Document (in Document Currency) |
| `DocumentCurrency` |  | | `_PurchasingDocumentItem` | `DocumentCurrency` | `CUKY(5)` | Currency Key |
| `_SourceLedger` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_JournalEntry` | | ✓ | | | | |
| `_Ledger` | | ✓ | | | | |
| `_Supplier` | | ✓ | | | | |
| `_Product` | | ✓ | | | | |
| `_PurchasingDocument` | | ✓ | | | | |
| `_PurchasingDocumentItem` | | ✓ | | | | |
| `_TransactionCurrency` | | ✓ | | | | |
| `_CompanyCodeCurrency` | | ✓ | | | | |
| `_BaseUnit` | | ✓ | | | | |
| `_DebitCreditCode` | | ✓ | | | | |
| `_GLAccountInChartOfAccounts` | | ✓ | | | | |
| `_ChartOfAccounts` | | ✓ | | | | |
| `_AccountingDocumentType` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Header` | `I_AccountingDocument` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IJPANX205CUBE'
@AbapCatalog.compiler.compareFilter: true
//@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@VDM.viewType: #COMPOSITE
@Analytics: { dataCategory: #CUBE, dataExtraction.enabled: false }
@ObjectModel.usageType.sizeCategory: #XXL
@ObjectModel.usageType.dataClass:  #MIXED
@ObjectModel.usageType.serviceQuality: #D
@AbapCatalog.buffering.status: #NOT_ALLOWED
@Metadata.ignorePropagatedAnnotations: true
@Metadata.allowExtensions:true
@Analytics.internalName:#LOCAL
@ObjectModel.supportedCapabilities:
   [ #ANALYTICAL_PROVIDER, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.personalData.blocking: #BLOCKED_DATA_INCLUDED
@EndUserText.label: 'Japan AP Book for Corporate Tax - Cube'
define view I_JP_Annex205APBookCube
  as select from P_JP_ANNEX215APBOOK
  association [1..1] to I_AccountingDocument as _Header on  $projection.CompanyCode        = _Header.CompanyCode
                                                        and $projection.FiscalYear         = _Header.FiscalYear
                                                        and $projection.AccountingDocument = _Header.AccountingDocument
{
      @ObjectModel.foreignKey.association: '_Supplier'
      @Consumption.valueHelpDefinition: [{
       entity: {
         name:           'I_SupplierCompanyVH',
         element:        'Supplier' },
       additionalBinding: [{
         element:      'CompanyCode',
         localElement: 'CompanyCode',
         usage: #FILTER_AND_RESULT }] }]
  key Supplier,
      @ObjectModel.foreignKey.association: '_SourceLedger'
      @ObjectModel.text.association: '_SourceLedgerText'
  key SourceLedger,
      @ObjectModel.foreignKey.association: '_CompanyCode'
      @ObjectModel.text.association: '_CompanyCodeText'
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_CompanyCodeStdVH',
                     element: 'CompanyCode' }
        }]
  key CompanyCode,
  key FiscalYear,
  key AccountingDocument,
  key LedgerGLLineItem,
      @ObjectModel.foreignKey.association: '_Ledger'
      @ObjectModel.text.association: '_LedgerText'
      @Consumption.valueHelpDefinition: [
            { entity:  { name:    'I_LedgerStdVH',
                         element: 'Ledger' }
            }]
  key Ledger,
      PurchasingDocument,
      JP_Annex205APLeadingAcctgDoc,
      @ObjectModel.foreignKey.association: '_AccountingDocumentType'
      @ObjectModel.text.association: '_AccountingDocumentTypeText'
      @Consumption.valueHelpDefinition: [
            { entity:  { name:    'I_AccountingDocumentTypeStdVH',
                         element: 'AccountingDocumentType' }
            }]
      AccountingDocumentType,
      FiscalPeriod,
      PostingDate,
      DocumentDate,
      ClearingDate,
      _Header.AccountingDocumentHeaderText,
      DocumentItemText,
      @ObjectModel.foreignKey.association: '_ChartOfAccounts'
      @ObjectModel.text.association: '_ChartOfAccountsText'
      @Consumption.valueHelpDefinition: [
            { entity:  { name:    'I_ChartOfAccountsStdVH',
                         element: 'ChartOfAccounts' }
            }]
      ChartOfAccounts,
      @ObjectModel.foreignKey.association: '_GLAccountInChartOfAccounts'
      @ObjectModel.text.association: '_GLAccountTxt'
      @Consumption.valueHelpDefinition: [
        { entity:  { name:    'I_GLAccountStdVH',
                     element: 'GLAccount' }
        } ]
      GLAccount,
      ReferenceDocument,
      ReferenceDocumentItem,

      PurchasingDocumentItem,
      @ObjectModel.foreignKey.association: '_Product'
      @ObjectModel.text.association: '_ProductText'
            @Consumption.valueHelpDefinition: [
              { entity:  { name:    'I_ProductStdVH',
                           element: 'Product' }
              }]
      Product,
      @Semantics.text:true
      DebitCreditCodeName,
      @ObjectModel.foreignKey.association: '_DebitCreditCode'
      @ObjectModel.text.element: ['DebitCreditCodeName']
      //      @Consumption.valueHelpDefinition: [
      //            { entity:  { name:    'I_DebitCreditCodeVH',
      //                         element: 'DebitCreditCode' }
      //            }]
      DebitCreditCode,
      @Semantics.currencyCode:true
      @ObjectModel.foreignKey.association: '_TransactionCurrency'
      TransactionCurrency,
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      cast( AmountInTransactionCurrency as fis_wsl preserving type )          as AmountInTransactionCurrency,
      @Semantics.currencyCode:true
      @ObjectModel.foreignKey.association: '_CompanyCodeCurrency'
      CompanyCodeCurrency,
      @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
      cast( AmountInCompanyCodeCurrency as fis_hsl preserving type )          as AmountInCompanyCodeCurrency,
      @DefaultAggregation: #SUM
      @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
      case FinancialAccountType
      when 'K' then cast( AmountInCompanyCodeCurrency as fins_cfs_accpay preserving type )
      else cast ( cast ('0' as abap.curr( 23,2)) as fins_cfs_accpay preserving type )
      end                                                                     as AcctsPyblAmtInCCCrcy,
      @Semantics.unitOfMeasure: true
      @ObjectModel.foreignKey.association: '_BaseUnit'
      BaseUnit,
      @Semantics: { quantity : {unitOfMeasure: 'BaseUnit'} }
      cast( abs(Quantity) as glo_jp_anx20_quantity preserving type )          as Quantity,
      @Semantics.unitOfMeasure: true
      //      OrderPriceUnit,
      _PurchasingDocumentItem.OrderPriceUnit,
      @Semantics: { quantity : {unitOfMeasure: 'OrderPriceUnit'} }
      cast( _PurchasingDocumentItem.NetPriceQuantity as glo_jp_netpriceqty  ) as NetPriceQuantity,
      @Semantics: { amount : {currencyCode: 'DocumentCurrency'} }
      _PurchasingDocumentItem.NetPriceAmount,
      @Semantics.currencyCode:true
      _PurchasingDocumentItem.DocumentCurrency,

      _SourceLedger,
      _CompanyCode,
      _FiscalYear,
      _JournalEntry,
      _Ledger,
      _Supplier,
      _Product,
      _PurchasingDocument,
      _PurchasingDocumentItem,
      _TransactionCurrency,
      _CompanyCodeCurrency,
      _BaseUnit,
      _DebitCreditCode,
      _GLAccountInChartOfAccounts,
      _ChartOfAccounts,
      _AccountingDocumentType

}
```
