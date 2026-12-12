---
name: I_PAYMENTRELEASELISTITEMBASIC
description: "Paymentreleaselistitembasic"
app_component: FI-LOC-EPI-CN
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
  - FI-LOC-EPI
  - interface-view
  - payment
  - lease
  - item-level
  - component:FI-LOC-EPI-CN
  - lob:Finance
---
# I_PAYMENTRELEASELISTITEMBASIC

**Paymentreleaselistitembasic**

| Property | Value |
|---|---|
| App Component | `FI-LOC-EPI-CN` |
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
| `PaymentReleaseListItemUUID` | ✓ | |  | `guid` | `RAW(16)` | UUID in X form (binary) |
| `PaymentReleaseList` |  | |  | `cast ( list_id as fprl_list_id preserving type)` | `NUMC(10)` | Payment Release List ID |
| `PaymentReleaseListItemStatus` |  | |  | `cast ( status as fprl_item_status preserving type )` | `CHAR(3)` | Item Status ID |
| `PaytRelListItemApprovalLevel` |  | |  | `cast ( alevel as fprl_level preserving type )` | `NUMC(2)` | Approval Level |
| `CreatedByUser` |  | |  | `crea_user` | `CHAR(12)` | Created By |
| `LastChangedByUser` |  | |  | `change_user` | `CHAR(12)` | Last Changed By |
| `PaymentReleaseListApplication` |  | |  | `cast ( applic as fprl_application preserving type )` | `CHAR(10)` | Payment Release List Application ID |
| `CompanyCode` |  | |  | `cast( bukrs as bukrs preserving type )` | `CHAR(4)` | Company Code |
| `AccountingDocument` |  | |  | `belnr` | `CHAR(10)` | Document Number of an Accounting Document |
| `FiscalYear` |  | |  | `gjahr` | `NUMC(4)` | Fiscal Year |
| `AccountingDocumentItem` |  | |  | `buzei` | `NUMC(3)` | Number of Line Item Within Accounting Document |
| `Supplier` |  | |  | `cast ( lifnr as lifnr preserving type )` | `CHAR(10)` | Account Number of Supplier |
| `Customer` |  | |  | `cast ( kunnr as kunnr preserving type )` | `CHAR(10)` | Customer Number |
| `BranchAccount` |  | |  | `filkd` | `CHAR(10)` | Account Number of the Branch |
| `PayerPayee` |  | |  | `empfb` | `CHAR(10)` | Payee/Payer |
| `PartnerCompany` |  | |  | `cast ( vbund as rassc preserving type )` | `CHAR(6)` | Company ID of Trading Partner |
| `DebitCreditCode` |  | |  | `shkzg` | `CHAR(1)` | Debit/Credit Indicator |
| `TransactionCurrency` |  | |  | `cast ( waers as waers preserving type )` | `CUKY(5)` | Currency Key |
| `AmountInTransactionCurrency` |  | |  | `wrbtr` | `CURR(23)` | Amount in document currency |
| `CashDiscountBaseAmount` |  | |  | `skfbt` | `CURR(23)` | Amount Eligible for Cash Discount in Document Currency |
| `CashDiscountAmtInTransacCrcy` |  | |  | `wskto` | `CURR(23)` | Cash Discount Amount in Document Currency |
| `WhldgTaxAmtInTransacCrcy` |  | |  | `qbshb` | `CURR(23)` | Withholding Tax Amount (in Document Currency) |
| `BalanceTransactionCurrency` |  | |  | `pswsl` | `CUKY(5)` | Update Currency for General Ledger Transaction Figures |
| `AmountInBalanceTransacCrcy` |  | |  | `pswbt` | `CURR(23)` | Amount for Updating in General Ledger |
| `CashDiscountAmount` |  | |  | `psskt` | `CURR(23)` | Cash Discount Deduction for the Item |
| `AccountingDocumentType` |  | |  | `cast ( blart as blart preserving type )` | `CHAR(2)` | Document Type |
| `PostingDate` |  | |  | `budat` | `DATS(8)` | Posting Date in the Document |
| `DocumentDate` |  | |  | `bldat` | `DATS(8)` | Document Date in Document |
| `FinancialAccountType` |  | |  | `koart` | `CHAR(1)` | Account Type |
| `PostingKey` |  | |  | `cast ( bschl as bschl preserving type )` | `CHAR(2)` | Posting Key |
| `GLAccount` |  | |  | `cast ( hkont as hkont preserving type )` | `CHAR(10)` | General Ledger Account |
| `OperationalGLAccount` |  | |  | `cast ( saknr as saknr preserving type )` | `CHAR(10)` | G/L Account Number |
| `SpecialGLCode` |  | |  | `cast ( umskz as umskz preserving type )` | `CHAR(1)` | Special G/L Indicator |
| `BusinessArea` |  | |  | `cast ( gsber as gsber preserving type )` | `CHAR(4)` | Business Area |
| `TaxCode` |  | |  | `mwskz` | `CHAR(2)` | Tax on Sales/Purchases Code |
| `WithholdingTaxCode` |  | |  | `qsskz` | `CHAR(2)` | Withholding Tax Code |
| `DocumentItemText` |  | |  | `sgtxt` | `CHAR(50)` | Item Text |
| `DueCalculationBaseDate` |  | |  | `zfbdt` | `DATS(8)` | Baseline Date for Due Date Calculation |
| `CashDiscount1Days` |  | |  | `zbd1t` | `DEC(3)` | Cash Discount Days 1 |
| `CashDiscount2Days` |  | |  | `zbd2t` | `DEC(3)` | Cash Discount Days 2 |
| `NetPaymentDays` |  | |  | `zbd3t` | `DEC(3)` | Net Payment Terms Period |
| `CashDiscount1Percent` |  | |  | `zbd1p` | `DEC(5)` | Cash Discount Percentage 1 |
| `CashDiscount2Percent` |  | |  | `zbd2p` | `DEC(5)` | Cash Discount Percentage 2 |
| `PurchasingDocument` |  | |  | `cast ( ebeln as ebeln preserving type )` | `CHAR(10)` | Purchasing Document Number |
| `PurchasingDocumentItem` |  | |  | `cast ( ebelp as ebelp preserving type )` | `NUMC(5)` | Item Number of Purchasing Document |
| `VATRegistration` |  | |  | `stceg` | `CHAR(20)` | VAT Registration Number |
| `DocumentReferenceID` |  | |  | `xblnr` | `CHAR(16)` | Reference Document Number |
| `StateCentralBankPaymentReason` |  | |  | `cast ( lzbkz as lzbkz preserving type )` | `CHAR(3)` | State Central Bank Indicator |
| `SupplyingCountry` |  | |  | `cast ( landl as landl preserving type )` | `CHAR(3)` | Supplying Country/Region |
| `ProjectNetwork` |  | |  | `nplnr` | `CHAR(12)` | Network Number for Account Assignment |
| `OrderInternalBillOfOperations` |  | |  | `aufpl` | `NUMC(10)` | Routing Number of Operations in the Order |
| `AssignmentReference` |  | |  | `zuonr` | `CHAR(18)` | Assignment Number |
| `AssetContract` |  | |  | `vertn` | `CHAR(13)` | Contract Number |
| `FollowOnDocumentType` |  | |  | `rebzt` | `CHAR(1)` | Follow-On Document Type |
| `CostCenter` |  | |  | `kostl` | `CHAR(10)` | Cost Center |
| `SalesDocument` |  | |  | `vbel2` | `CHAR(10)` | Sales Document |
| `SalesDocumentItem` |  | |  | `posn2` | `NUMC(6)` | Sales Document Item |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | Profit Center |
| `Reference1IDByBusinessPartner` |  | |  | `xref1` | `CHAR(12)` | Business Partner Reference Key |
| `Reference2IDByBusinessPartner` |  | |  | `xref2` | `CHAR(12)` | Business Partner Reference Key |
| `Reference3IDByBusinessPartner` |  | |  | `xref3` | `CHAR(20)` | Reference key for line item |
| `DataExchangeInstruction1` |  | |  | `dtws1` | `NUMC(2)` | Instruction Key 1 |
| `DataExchangeInstruction2` |  | |  | `dtws2` | `NUMC(2)` | Instruction Key 2 |
| `DataExchangeInstruction3` |  | |  | `dtws3` | `NUMC(2)` | Instruction key 3 |
| `DataExchangeInstruction4` |  | |  | `dtws4` | `NUMC(2)` | Instruction key 4 |
| `AddressAndBankIsSetManually` |  | |  | `xcpdd` | `CHAR(1)` | Indicator: Address and Bank Data Set Individually |
| `BusinessPlace` |  | |  | `bupla` | `CHAR(4)` | Business Place |
| `PartnerProfitCenter` |  | |  | `pprct` | `CHAR(10)` | Partner Profit Center |
| `GrantID` |  | |  | `grant_nbr` | `CHAR(20)` | Grant |
| `FunctionalArea` |  | |  | `fkber` | `CHAR(16)` | Functional Area |
| `Fund` |  | |  | `geber` | `CHAR(10)` | Fund |
| `PaymentRequest` | ✓ | |  | `keyno` | `CHAR(10)` | Key Number for Payment Request |
| `PaymentRequestAmountInPaytCrcy` |  | |  | `pamtf` | `CURR(23)` | Payment Request Amount in Payment Currency |
| `PaymentRequestOrigin` |  | |  | `origin` | `CHAR(8)` | Origin Indicator |
| `CurrentProcessor` |  | |  | `epic_processor` | `CHAR(12)` | Processor |
| `PaymentItemStatus` |  | |  | `epic_status` | `CHAR(3)` | Item Status |
| `ReferencePurchasingDocument` |  | |  | `ebeln_co` | `CHAR(10)` | Purchasing Document Number |
| `EarmarkedFundsDocument` |  | |  | `kblnr` | `CHAR(10)` | Document Number for Earmarked Funds |
| `TaxID2` |  | |  | `stcd2` | `CHAR(11)` | Tax Number 2 |
| `PaymentRunItemMessageNumber` |  | |  | `poken` | `CHAR(3)` | Item Indicator |
| `PaymentBlockingReason` |  | |  | `cast ( zlspr as dzlspr preserving type )` | `CHAR(1)` | Payment Block Key |
| `PaymentRunDate` |  | |  | `laufd_pay` | `DATS(8)` | Date on Which the Program Is to Be Run |
| `PaymentRunID` |  | |  | `laufi_pay` | `CHAR(6)` | Additional Identification |
| `PaymentDocument` |  | |  | `vblnr_pay` | `CHAR(10)` | Document Number of the Payment Document |
| `PaymentOrder` |  | |  | `pyord_pay` | `CHAR(10)` | Payment Order |
| `ProposalRunDate` |  | |  | `laufd` | `DATS(8)` | Date of Proposal Run |
| `ProposalRunNumber` |  | |  | `laufi` | `CHAR(6)` | Payment Proposal |
| `PayingCompanyCode` |  | |  | `cast ( zbukr as dzbukr preserving type )` | `CHAR(4)` | Paying Company Code |
| `SendingCompanyCode` |  | |  | `absbu` | `CHAR(4)` | Sending company code |
| `PayeeAdditionalName` |  | |  | `znme1` | `CHAR(35)` | Name of the payee |
| `PayeePostalCode` |  | |  | `zpstl` | `CHAR(10)` | Postal Code of the Payee |
| `PayeeCityName` |  | |  | `zort1` | `CHAR(35)` | City of the payee |
| `PayeeCountry` |  | |  | `zland` | `CHAR(3)` | Country/Region Key |
| `PayeeRegion` |  | |  | `zregi` | `CHAR(3)` | Regional code of the payee |
| `PayeeLanguage` |  | |  | `zspra` | `LANG(1)` | Language key of the payee |
| `Name` |  | |  | `name1` | `CHAR(35)` | Name |
| `PayeeBankCountry` |  | |  | `zbnks` | `CHAR(3)` | Country/Region Key |
| `PayeeBank` |  | |  | `zbnky` | `CHAR(15)` | Bank key of the payee's bank |
| `PayeeBankNumber` |  | |  | `zbnkl` | `CHAR(15)` | Bank Number of the Payee's Bank |
| `PayeeBankAccount` |  | |  | `zbnkn` | `CHAR(18)` | Bank account number of the payee |
| `PayeeBankControlKey` |  | |  | `zbkon` | `CHAR(2)` | Bank Control Key of the Payee's Bank |
| `BankDetailReference` |  | |  | `bkref` | `CHAR(20)` | Reference Details for Bank Details |
| `PayeeBankIdentifierCode` |  | |  | `zswif` | `CHAR(11)` | SWIFT/BIC for International Payments |
| `PayeeIBAN` |  | |  | `ziban` | `CHAR(34)` | IBAN (International Bank Account Number) |
| `BankAccountHolderName` |  | |  | `koinh` | `CHAR(60)` | Account Holder Name |
| `HouseBankAccount` |  | |  | `hktid` | `CHAR(5)` | ID for Account Details |
| `HouseBank` |  | |  | `cast ( hbkid as hbkid preserving type )` | `CHAR(5)` | Short Key for a House Bank |
| `BankCountry` |  | |  | `ubnks` | `CHAR(3)` | Bank Country/Region Key |
| `Bank` |  | |  | `ubnky` | `CHAR(15)` | Bank Key of Our Bank |
| `BankNumber` |  | |  | `ubnkl` | `CHAR(15)` | Bank number of our bank |
| `BankAccount` |  | |  | `ubknt` | `CHAR(18)` | Our account number at the bank |
| `BankControlKey` |  | |  | `ubkon` | `CHAR(2)` | Bank control key at our bank |
| `GLAccountForBankAccount` |  | |  | `ubhkt` | `CHAR(10)` | G/L Account Number for Our Bank Account / Bank Subaccount |
| `SupplierPaymentMethod` |  | |  | `cast ( rzawe as dzlsch preserving type )` | `CHAR(1)` | Payment Method |
| `PaymentMethodSupplement` |  | |  | `cast ( uzawe as uzawe preserving type )` | `CHAR(2)` | Payment method supplement |
| `DataExchangeInstructionKey` |  | |  | `dtaws` | `CHAR(2)` | Instruction Key for Data Medium Exchange |
| `PaymentDocumentPostingDate` |  | |  | `zaldt` | `DATS(8)` | Posting Date of Payment Document |
| `ValueDate` |  | |  | `valut` | `DATS(8)` | Value Date |
| `PaidItemDueDate` |  | |  | `ausfd` | `DATS(8)` | Due Date of the Paid Items |
| `BillOfExchangeDueDate` |  | |  | `wefae` | `DATS(8)` | Bill of Exchange Due Date |
| `BillOfExchangeIssueDate` |  | |  | `wdate` | `DATS(8)` | Bill of Exchange Issue Date |
| `AccountingClerk` |  | |  | `busab` | `CHAR(2)` | Accounting Clerk Abbreviation |
| `AccountByShipper` |  | |  | `eikto` | `CHAR(12)` | Shipper's (Our) Account Number at the Customer or Vendor |
| `PaymentReference` |  | |  | `kidno` | `CHAR(30)` | Payment Reference |
| `SEPAMandateUUID` |  | |  | `mguid` | `RAW(16)` | Mandate: GUID of Mandate |
| `SEPAMandate` |  | |  | `mndid` | `CHAR(35)` | Unique Reference to Mandate for each Payee |
| `InvoiceReference` |  | |  | `inv_no` | `CHAR(10)` | Document Number or Invoice Reference Number |
| `InvoiceReferenceFiscalYear` |  | |  | `inv_year` | `NUMC(4)` | Fiscal Year of DocNo/Inf.ref. |
| `InvoiceItemReference` |  | |  | `inv_item` | `NUMC(3)` | Line Item within Accounting Document or Relevant Invoice |
| `ControllingArea` |  | |  | `kokrs` | `CHAR(4)` | Controlling Area |
| `ValidityEndDate` |  | |  | `datbi` | `DATS(8)` | Valid To Date |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Extension` | `E_CN_PaymentReleaseListItem` | [0..1] |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.personalData.blocking: #NOT_REQUIRED
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'CN Payment Release List Item'
@Metadata.ignorePropagatedAnnotations: true
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type:#PUBLIC_LOCAL_API
@ObjectModel.sapObjectNodeType.name: 'PaymentReleaseList'
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE ]
@ObjectModel.usageType:{
  serviceQuality: #A,
  sizeCategory: #S,
  dataClass: #TRANSACTIONAL
}
define view entity I_PaymentReleaseListItemBasic
  as select from fprl_item
  association [0..1] to E_CN_PaymentReleaseListItem as _Extension on $projection.PaymentReleaseListItemUUID = _Extension.PaymentReleaseListItemUUID
{
  key guid                                                 as PaymentReleaseListItemUUID,

      //Item status
      cast ( list_id as fprl_list_id preserving type)      as PaymentReleaseList,
      cast ( status as fprl_item_status preserving type )  as PaymentReleaseListItemStatus,
      cast ( alevel as fprl_level preserving type )        as PaytRelListItemApprovalLevel,

      //list data
      crea_user                                            as CreatedByUser,
      change_user                                          as LastChangedByUser,
      cast ( applic  as fprl_application preserving type ) as PaymentReleaseListApplication,

      //item data
      cast( bukrs as bukrs  preserving type )              as CompanyCode,
      belnr                                                as AccountingDocument,
      gjahr                                                as FiscalYear,
      buzei                                                as AccountingDocumentItem,
      cast ( lifnr as lifnr preserving type )              as Supplier,
      cast ( kunnr as kunnr preserving type )              as Customer,
      filkd                                                as BranchAccount,
      empfb                                                as PayerPayee,
      cast ( vbund as rassc preserving type )              as PartnerCompany,
      shkzg                                                as DebitCreditCode,
      cast ( waers as  waers preserving type )             as TransactionCurrency,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      wrbtr                                                as AmountInTransactionCurrency,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      skfbt                                                as CashDiscountBaseAmount,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      wskto                                                as CashDiscountAmtInTransacCrcy,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      qbshb                                                as WhldgTaxAmtInTransacCrcy,
      pswsl                                                as BalanceTransactionCurrency,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
      pswbt                                                as AmountInBalanceTransacCrcy,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'BalanceTransactionCurrency'} }
      psskt                                                as CashDiscountAmount,
      cast ( blart as blart preserving type )              as AccountingDocumentType,
      budat                                                as PostingDate,
      bldat                                                as DocumentDate,
      koart                                                as FinancialAccountType,
      cast ( bschl as bschl preserving type )              as PostingKey,
      cast ( hkont as hkont preserving type )              as GLAccount,
      cast ( saknr as saknr preserving type )              as OperationalGLAccount,
      cast ( umskz as umskz preserving type )              as SpecialGLCode,
      cast ( gsber as gsber preserving type )              as BusinessArea,
      mwskz                                                as TaxCode,
      qsskz                                                as WithholdingTaxCode,
      sgtxt                                                as DocumentItemText,
      zfbdt                                                as DueCalculationBaseDate,
      zbd1t                                                as CashDiscount1Days,
      zbd2t                                                as CashDiscount2Days,
      zbd3t                                                as NetPaymentDays,
      zbd1p                                                as CashDiscount1Percent,
      zbd2p                                                as CashDiscount2Percent,
      cast ( ebeln as ebeln preserving type )              as PurchasingDocument,
      cast ( ebelp as ebelp preserving type )              as PurchasingDocumentItem,
      stceg                                                as VATRegistration,
      xblnr                                                as DocumentReferenceID,
      cast ( lzbkz as lzbkz preserving type )              as StateCentralBankPaymentReason,
      cast ( landl as landl preserving type )              as SupplyingCountry,
      nplnr                                                as ProjectNetwork,
      aufpl                                                as OrderInternalBillOfOperations,
      zuonr                                                as AssignmentReference,
      vertn                                                as AssetContract,
      rebzt                                                as FollowOnDocumentType,
      kostl                                                as CostCenter,
      vbel2                                                as SalesDocument,
      posn2                                                as SalesDocumentItem,
      prctr                                                as ProfitCenter,
      xref1                                                as Reference1IDByBusinessPartner,
      xref2                                                as Reference2IDByBusinessPartner,
      xref3                                                as Reference3IDByBusinessPartner,
      dtws1                                                as DataExchangeInstruction1,
      dtws2                                                as DataExchangeInstruction2,
      dtws3                                                as DataExchangeInstruction3,
      dtws4                                                as DataExchangeInstruction4,
      xcpdd                                                as AddressAndBankIsSetManually,
      bupla                                                as BusinessPlace,
      pprct                                                as PartnerProfitCenter,
      grant_nbr                                            as GrantID,
      fkber                                                as FunctionalArea,
      geber                                                as Fund,
      keyno                                                as PaymentRequest,
      @Aggregation.default: #SUM
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      pamtf                                                as PaymentRequestAmountInPaytCrcy,
      origin                                               as PaymentRequestOrigin,

      //EPIC Append Structure
      epic_processor                                       as CurrentProcessor,
      epic_status                                          as PaymentItemStatus,

      //Chorus Erweiterungen
      ebeln_co                                             as ReferencePurchasingDocument,
      kblnr                                                as EarmarkedFundsDocument, //note '2784922' Global field name change.
      stcd2                                                as TaxID2,

      //exception data
      poken                                                as PaymentRunItemMessageNumber,
      cast ( zlspr as dzlspr preserving type )             as PaymentBlockingReason,

      //Payment Data
      laufd_pay                                            as PaymentRunDate,
      laufi_pay                                            as PaymentRunID,
      vblnr_pay                                            as PaymentDocument,
      pyord_pay                                            as PaymentOrder,
      laufd                                                as ProposalRunDate,
      laufi                                                as ProposalRunNumber,
      cast ( zbukr as dzbukr preserving type )             as PayingCompanyCode,
      absbu                                                as SendingCompanyCode,
      znme1                                                as PayeeAdditionalName,
      zpstl                                                as PayeePostalCode,
      zort1                                                as PayeeCityName,
      zland                                                as PayeeCountry,
      zregi                                                as PayeeRegion,
      zspra                                                as PayeeLanguage,
      name1                                                as Name,
      zbnks                                                as PayeeBankCountry,
      zbnky                                                as PayeeBank,
      zbnkl                                                as PayeeBankNumber,
      zbnkn                                                as PayeeBankAccount,
      zbkon                                                as PayeeBankControlKey,
      bkref                                                as BankDetailReference,
      zswif                                                as PayeeBankIdentifierCode,
      ziban                                                as PayeeIBAN,
      koinh                                                as BankAccountHolderName,
      hktid                                                as HouseBankAccount,
      cast ( hbkid as hbkid preserving type )              as HouseBank,
      ubnks                                                as BankCountry,
      ubnky                                                as Bank,
      ubnkl                                                as BankNumber,
      ubknt                                                as BankAccount,
      ubkon                                                as BankControlKey,
      ubhkt                                                as GLAccountForBankAccount,
      cast ( rzawe as dzlsch preserving type )             as SupplierPaymentMethod,
      cast ( uzawe as uzawe preserving type )              as PaymentMethodSupplement,
      dtaws                                                as DataExchangeInstructionKey,
      zaldt                                                as PaymentDocumentPostingDate,
      valut                                                as ValueDate,
      ausfd                                                as PaidItemDueDate,
      wefae                                                as BillOfExchangeDueDate,
      wdate                                                as BillOfExchangeIssueDate,
      busab                                                as AccountingClerk,
      eikto                                                as AccountByShipper,
      kidno                                                as PaymentReference,
      mguid                                                as SEPAMandateUUID,
      mndid                                                as SEPAMandate,

      //Item Data Invoice Reference
      inv_no                                               as InvoiceReference,
      inv_year                                             as InvoiceReferenceFiscalYear,
      inv_item                                             as InvoiceItemReference,
      kokrs                                                as ControllingArea,
      datbi                                                as ValidityEndDate
}
```
