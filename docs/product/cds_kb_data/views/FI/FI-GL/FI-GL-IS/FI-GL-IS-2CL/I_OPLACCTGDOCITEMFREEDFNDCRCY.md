---
name: I_OPLACCTGDOCITEMFREEDFNDCRCY
description: "Oplacctgdocitemfreedfndcrcy"
app_component: FI-GL-IS-2CL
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
  - FI-GL
  - FI-GL-IS
  - interface-view
  - item-level
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_OPLACCTGDOCITEMFREEDFNDCRCY

**Oplacctgdocitemfreedfndcrcy**

| Property | Value |
|---|---|
| App Component | `FI-GL-IS-2CL` |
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
| `FiscalYear` | ✓ | |  |  | `NUMC(4)` | Fiscal Year |
| `AccountingDocument` | ✓ | |  |  | `CHAR(10)` | Journal Entry |
| `AccountingDocumentItem` | ✓ | |  |  | `NUMC(3)` | Journal Entry Posting View Item |
| `Ledger` |  | |  |  | `CHAR(2)` | Ledger in General Ledger Accounting |
| `BalanceTransactionCurrency` |  | |  |  | `CUKY(5)` | Balance Transaction Currency |
| `AmountInBalanceTransacCrcy` |  | |  | `sum(I_JournalEntryItem.AmountInBalanceTransacCrcy)` | `CURR(23)` |  |
| `TransactionCurrency` |  | |  |  | `CUKY(5)` | Transaction Currency |
| `AmountInTransactionCurrency` |  | |  | `sum(I_JournalEntryItem.AmountInTransactionCurrency)` | `CURR(23)` |  |
| `CompanyCodeCurrency` |  | |  |  | `CUKY(5)` | Company Code Currency |
| `AmountInCompanyCodeCurrency` |  | |  | `sum(I_JournalEntryItem.AmountInCompanyCodeCurrency)` | `CURR(23)` |  |
| `GlobalCurrency` |  | |  |  | `CUKY(5)` | Global Currency |
| `AmountInGlobalCurrency` |  | |  | `sum(I_JournalEntryItem.AmountInGlobalCurrency)` | `CURR(23)` |  |
| `FreeDefinedCurrency1` |  | |  |  | `CUKY(5)` | Freely Defined Currency 1 |
| `AmountInFreeDefinedCurrency1` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency1)` | `CURR(23)` |  |
| `FreeDefinedCurrency2` |  | |  |  | `CUKY(5)` | Freely Defined Currency 2 |
| `AmountInFreeDefinedCurrency2` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency2)` | `CURR(23)` |  |
| `FreeDefinedCurrency3` |  | |  |  | `CUKY(5)` | Freely Defined Currency 3 |
| `AmountInFreeDefinedCurrency3` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency3)` | `CURR(23)` |  |
| `FreeDefinedCurrency4` |  | |  |  | `CUKY(5)` | Freely Defined Currency 4 |
| `AmountInFreeDefinedCurrency4` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency4)` | `CURR(23)` |  |
| `FreeDefinedCurrency5` |  | |  |  | `CUKY(5)` | Freely Defined Currency 5 |
| `AmountInFreeDefinedCurrency5` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency5)` | `CURR(23)` |  |
| `FreeDefinedCurrency6` |  | |  |  | `CUKY(5)` | Freely Defined Currency 6 |
| `AmountInFreeDefinedCurrency6` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency6)` | `CURR(23)` |  |
| `FreeDefinedCurrency7` |  | |  |  | `CUKY(5)` | Freely Defined Currency 7 |
| `AmountInFreeDefinedCurrency7` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency7)` | `CURR(23)` |  |
| `FreeDefinedCurrency8` |  | |  |  | `CUKY(5)` | Freely Defined Currency 8 |
| `AmountInFreeDefinedCurrency8` |  | |  | `sum(I_JournalEntryItem.AmountInFreeDefinedCurrency8)` | `CURR(23)` |  |
| `DebitAmountInCoCodeCrcy` |  | |  | `sum(I_JournalEntryItem.DebitAmountInCoCodeCrcy)` | `CURR(23)` |  |
| `CreditAmountInCoCodeCrcy` |  | |  | `sum(I_JournalEntryItem.CreditAmountInCoCodeCrcy)` | `CURR(23)` |  |
| `DebitAmountInTransCrcy` |  | |  | `sum(I_JournalEntryItem.DebitAmountInTransCrcy)` | `CURR(23)` |  |
| `CreditAmountInTransCrcy` |  | |  | `sum(I_JournalEntryItem.CreditAmountInTransCrcy)` | `CURR(23)` |  |
| `DebitAmountInBalanceTransCrcy` |  | |  | `sum(I_JournalEntryItem.DebitAmountInBalanceTransCrcy)` | `CURR(23)` |  |
| `CreditAmountInBalanceTransCrcy` |  | |  | `sum(I_JournalEntryItem.CreditAmountInBalanceTransCrcy)` | `CURR(23)` |  |
| `DebitAmountInGlobalCrcy` |  | |  | `sum(I_JournalEntryItem.DebitAmountInGlobalCrcy)` | `CURR(23)` |  |
| `CreditAmountInGlobalCrcy` |  | |  | `sum(I_JournalEntryItem.CreditAmountInGlobalCrcy)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy1` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy1)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy1` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy1)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy2` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy2)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy2` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy2)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy3` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy3)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy3` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy3)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy4` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy4)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy4` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy4)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy5` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy5)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy5` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy5)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy6` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy6)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy6` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy6)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy7` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy7)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy7` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy7)` | `CURR(23)` |  |
| `DebitAmountInFreeDfndCrcy8` |  | |  | `sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy8)` | `CURR(23)` |  |
| `CreditAmountInFreeDfndCrcy8` |  | |  | `sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy8)` | `CURR(23)` |  |

## Source Code

```abap
@AbapCatalog.entityBuffer.definitionAllowed: false
 @EndUserText.label: 'Amount in Freely Defined Currency'

@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@VDM.viewType: #BASIC
@AccessControl.authorizationCheck: #PRIVILEGED_ONLY // never expose this view directly, only via associations
@AccessControl.personalData.blocking: #BLOCKED_DATA_EXCLUDED 

@ObjectModel: { usageType.sizeCategory: #XXL,
                usageType.dataClass:  #MIXED,
                usageType.serviceQuality: #D,
                representativeKey: 'AccountingDocumentItem',
                supportedCapabilities: [#CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET],
                modelingPattern: #NONE }
@Analytics.technicalName: 'IFIBSEGFCRCY'
@Metadata.ignorePropagatedAnnotations: true

define view entity I_OplAcctgDocItemFreeDfndCrcy as select from I_JournalEntryItem as I_JournalEntryItem
                                                     inner join I_Ledger as I_Ledger on I_JournalEntryItem.Ledger = I_Ledger.Ledger
                                                                                    and I_Ledger.IsLeadingLedger  = 'X'

{
    
    //I_JournalEntryItem 
    @ObjectModel.foreignKey.association: '_CompanyCode' 
    key I_JournalEntryItem.CompanyCode, 
    @ObjectModel.foreignKey.association: '_FiscalYear'
    key I_JournalEntryItem.FiscalYear, 
    @ObjectModel.foreignKey.association: '_JournalEntry'
    key I_JournalEntryItem.AccountingDocument, 
    key I_JournalEntryItem.AccountingDocumentItem, 
    I_JournalEntryItem.Ledger,
    @ObjectModel.foreignKey.association: '_BalanceTransactionCurrency'
    I_JournalEntryItem.BalanceTransactionCurrency, 
    @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
    sum(I_JournalEntryItem.AmountInBalanceTransacCrcy) as  AmountInBalanceTransacCrcy, 
    @ObjectModel.foreignKey.association: '_TransactionCurrency'
    I_JournalEntryItem.TransactionCurrency, 
    @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
    sum(I_JournalEntryItem.AmountInTransactionCurrency) as AmountInTransactionCurrency, 
    @ObjectModel.foreignKey.association: '_CompanyCodeCurrency'
    I_JournalEntryItem.CompanyCodeCurrency, 
    @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
    sum(I_JournalEntryItem.AmountInCompanyCodeCurrency) as AmountInCompanyCodeCurrency, 
    @ObjectModel.foreignKey.association: '_GlobalCurrency'
    I_JournalEntryItem.GlobalCurrency, 
    @Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
    sum(I_JournalEntryItem.AmountInGlobalCurrency) as AmountInGlobalCurrency, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency1'
    I_JournalEntryItem.FreeDefinedCurrency1, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency1'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency1) as AmountInFreeDefinedCurrency1, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency2'
    I_JournalEntryItem.FreeDefinedCurrency2, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency2'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency2) as AmountInFreeDefinedCurrency2, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency3'
    I_JournalEntryItem.FreeDefinedCurrency3, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency3'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency3) as AmountInFreeDefinedCurrency3, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency4'
    I_JournalEntryItem.FreeDefinedCurrency4, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency4'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency4) as AmountInFreeDefinedCurrency4, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency5'
    I_JournalEntryItem.FreeDefinedCurrency5, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency5'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency5) as AmountInFreeDefinedCurrency5, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency6'
    I_JournalEntryItem.FreeDefinedCurrency6, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency6'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency6) as AmountInFreeDefinedCurrency6, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency7'
    I_JournalEntryItem.FreeDefinedCurrency7, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency7'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency7) as AmountInFreeDefinedCurrency7, 
    @ObjectModel.foreignKey.association: '_FreeDefinedCurrency8'
    I_JournalEntryItem.FreeDefinedCurrency8, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency8'} }
    sum(I_JournalEntryItem.AmountInFreeDefinedCurrency8) as AmountInFreeDefinedCurrency8, 
    @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
    sum(I_JournalEntryItem.DebitAmountInCoCodeCrcy) as DebitAmountInCoCodeCrcy, 
    @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
    sum(I_JournalEntryItem.CreditAmountInCoCodeCrcy) as CreditAmountInCoCodeCrcy, 
    @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
    sum(I_JournalEntryItem.DebitAmountInTransCrcy) as DebitAmountInTransCrcy, 
    @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
    sum(I_JournalEntryItem.CreditAmountInTransCrcy) as CreditAmountInTransCrcy, 
    @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
    sum(I_JournalEntryItem.DebitAmountInBalanceTransCrcy) as DebitAmountInBalanceTransCrcy, 
    @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
    sum(I_JournalEntryItem.CreditAmountInBalanceTransCrcy) as CreditAmountInBalanceTransCrcy, 
    @Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
    sum(I_JournalEntryItem.DebitAmountInGlobalCrcy) as DebitAmountInGlobalCrcy, 
    @Semantics: { amount : {currencyCode: 'GlobalCurrency'} }
    sum(I_JournalEntryItem.CreditAmountInGlobalCrcy) as CreditAmountInGlobalCrcy, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency1'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy1) as DebitAmountInFreeDfndCrcy1, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency1'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy1) as CreditAmountInFreeDfndCrcy1, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency2'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy2) as DebitAmountInFreeDfndCrcy2, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency2'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy2) as CreditAmountInFreeDfndCrcy2, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency3'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy3) as DebitAmountInFreeDfndCrcy3, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency3'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy3) as CreditAmountInFreeDfndCrcy3, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency4'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy4) as DebitAmountInFreeDfndCrcy4, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency4'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy4) as CreditAmountInFreeDfndCrcy4, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency5'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy5) as DebitAmountInFreeDfndCrcy5, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency5'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy5) as CreditAmountInFreeDfndCrcy5,  
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency6'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy6) as DebitAmountInFreeDfndCrcy6, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency6'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy6) as CreditAmountInFreeDfndCrcy6, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency7'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy7) as DebitAmountInFreeDfndCrcy7, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency7'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy7) as CreditAmountInFreeDfndCrcy7, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency8'} }
    sum(I_JournalEntryItem.DebitAmountInFreeDefinedCrcy8) as DebitAmountInFreeDfndCrcy8, 
    @Semantics: { amount : {currencyCode: 'FreeDefinedCurrency8'} }
    sum(I_JournalEntryItem.CreditAmountInFreeDefinedCrcy8) as CreditAmountInFreeDfndCrcy8, 
    /* Associations */ 
    //I_JournalEntryItem 
    
    I_JournalEntryItem._BalanceTransactionCurrency,
    I_JournalEntryItem._CompanyCode, 
    I_JournalEntryItem._FiscalYear,
    I_JournalEntryItem._JournalEntry,
    I_JournalEntryItem._CompanyCodeCurrency, 
    I_JournalEntryItem._FreeDefinedCurrency1, 
    I_JournalEntryItem._FreeDefinedCurrency2, 
    I_JournalEntryItem._FreeDefinedCurrency3, 
    I_JournalEntryItem._FreeDefinedCurrency4, 
    I_JournalEntryItem._FreeDefinedCurrency5, 
    I_JournalEntryItem._FreeDefinedCurrency6, 
    I_JournalEntryItem._FreeDefinedCurrency7, 
    I_JournalEntryItem._FreeDefinedCurrency8, 
    I_JournalEntryItem._GlobalCurrency, 
    I_JournalEntryItem._TransactionCurrency
 
}

where I_JournalEntryItem.AccountingDocumentItem <> '000'

group by 
    I_JournalEntryItem.CompanyCode, 
    I_JournalEntryItem.FiscalYear, 
    I_JournalEntryItem.AccountingDocument, 
    I_JournalEntryItem.AccountingDocumentItem,
    I_JournalEntryItem.Ledger,
    I_JournalEntryItem.BalanceTransactionCurrency, 
    I_JournalEntryItem.CompanyCodeCurrency,
    I_JournalEntryItem.TransactionCurrency,  
    I_JournalEntryItem.GlobalCurrency,
    I_JournalEntryItem.FreeDefinedCurrency1,
    I_JournalEntryItem.FreeDefinedCurrency2,
    I_JournalEntryItem.FreeDefinedCurrency3,
    I_JournalEntryItem.FreeDefinedCurrency4,
    I_JournalEntryItem.FreeDefinedCurrency5,
    I_JournalEntryItem.FreeDefinedCurrency6,
    I_JournalEntryItem.FreeDefinedCurrency7,
    I_JournalEntryItem.FreeDefinedCurrency8
```
