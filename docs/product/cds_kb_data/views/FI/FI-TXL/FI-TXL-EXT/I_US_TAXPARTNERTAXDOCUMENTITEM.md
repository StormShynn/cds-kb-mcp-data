---
name: I_US_TAXPARTNERTAXDOCUMENTITEM
description: "US Taxpartnertaxdocumentitem"
app_component: FI-TXL-EXT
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
  - FI-TXL-EXT
  - interface-view
  - tax
  - document
  - item-level
  - partner
  - component:FI-TXL-EXT
  - lob:Finance
---
# I_US_TAXPARTNERTAXDOCUMENTITEM

**US Taxpartnertaxdocumentitem**

| Property | Value |
|---|---|
| App Component | `FI-TXL-EXT` |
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
| `US_TaxPartnerTaxDocument` | ✓ | |  | `docnr` | `CHAR(12)` | External-tax Document Number |
| `US_TaxPartnerTaxDocumentItem` | ✓ | |  | `itemnr` | `NUMC(6)` | External-tax Document Item Number |
| `CompanyCode` |  | | `_TaxDoc` | `CompanyCode` | `CHAR(4)` | Company Code |
| `ShipToParty` |  | |  | `cast(etxdci.shipto as kunwe preserving type)` | `CHAR(10)` | Ship-to Party |
| `SoldToParty` |  | |  | `cast(etxdci.soldto as kunag preserving type)` | `CHAR(10)` | Sold-to Party |
| `MaterialGroup` |  | |  | `cast(etxdci.matkl as matkl preserving type)` | `CHAR(9)` | Material Group |
| `TaxCalculationDate` |  | |  | `cast(case etxdci.tax_date_return when '' then '00000000' else etxdci.tax_date_return end as fis_externaltaxcalculationdate)` | `DATS(8)` | The date used for external tax calculation |
| `PostingDate` |  | |  | `cast(etxdci.post_date as fis_budat preserving type)` | `DATS(8)` | Posting Date |
| `DocumentDate` |  | |  | `cast(etxdci.doc_date as fis_bldat preserving type)` | `DATS(8)` | Journal Entry Date |
| `ServicesRenderedDate` |  | |  | `cast(etxdci.sr_date as fbuda preserving type)` | `DATS(8)` | Date on which services are rendered |
| `TaxCode` |  | |  | `cast(etxdci.mwskz as fis_mwskz preserving type)` | `CHAR(2)` | Tax on Sales/Purchases Code |
| `CostCenter` |  | |  | `cast(etxdci.kostl as fis_kostl preserving type)` | `CHAR(10)` | Cost Center |
| `US_TaxState` |  | |  | `cast(etxdci.tax_state as fis_externaltaxstate preserving type)` | `CHAR(2)` | External Tax State |
| `TaxBaseAmountInTransCrcy` |  | |  | `cast(etxdci.amount as fwbas_shl preserving type)` | `CURR(23)` | Tax Base Amount in Transaction Currency |
| `TransactionCurrency` |  | | `_TaxDoc` | `TransactionCurrency` | `CUKY(5)` | Transaction Currency |
| `CompanyCodeCurrency` |  | | `_TaxDoc` | `CompanyCodeCurrency` | `CUKY(5)` | Company Code Currency |
| `DebitCreditCode` |  | |  | `cast(case etxdci.credit_ind when '0' then 'H' else 'S' end as gl_shkzg preserving type)` | `CHAR(1)` | G/L Debit/credit indicator |
| `ShipFromAddressTaxJurisdiction` |  | |  | `cast(etxdci.txjcd_sf as txjcd_sf preserving type)` | `CHAR(15)` | Jurisdiction code "Ship-from" |
| `ShipToAddressTaxJurisdiction` |  | |  | `cast(etxdci.txjcd_st as txjcd_st preserving type)` | `CHAR(15)` | Jurisdiction code "Ship-to" |
| `PointOfOrderAcceptanceTxJx` |  | |  | `cast(etxdci.txjcd_poa as txjcd_poa preserving type)` | `CHAR(15)` | Jurisdiction code "Point of order acceptance" |
| `PointOfOrderOriginTxJx` |  | |  | `cast(etxdci.txjcd_poo as txjcd_poo preserving type)` | `CHAR(15)` | Jurisdiction code "Point of order origin" |
| `BillToParty` |  | |  | `cast(etxdci.billto as kunre preserving type)` | `CHAR(10)` | Bill-to Party |
| `TaxDepartureCountry` |  | |  | `country` | `CHAR(3)` | Tax Departure Country/Region |
| `PurchasingDocument` |  | |  | `ebeln` | `CHAR(10)` | Purchasing Document Number |
| `SDDocumentCategory` |  | |  | `vbtyp` | `CHAR(4)` | SD Document Category |
| `SDDocument` |  | |  | `vbeln` | `CHAR(10)` | Sales and Distribution Document Number |
| `US_TaxPartnerReceivedTaxDate` |  | |  | `cast(etxdci.tax_date as fis_etxtaxpartnerreceiveddate preserving type)` | `DATS(8)` | Tax Date as Sent to Partner |
| `US_TaxProduct` |  | |  | `matnr` | `CHAR(18)` | Material number for taxes |
| `QuantityInBaseUnit` |  | |  | `cast( etxdci.quantity as menge_d preserving type )` | `QUAN(13)` | Quantity |
| `SalesMeasureUnit` |  | |  | `cast( etxdci.unit as vrkme preserving type )` | `UNIT(3)` | Sales Unit |
| `MainItemPricingRefMaterial` |  | |  | `upmat` | `CHAR(40)` | Pricing reference material of main item |
| `TaxType` |  | |  | `cast( etxdci.apar_ind as mwart preserving type )` | `CHAR(1)` | Tax Type |
| `UnitedStatesTaxCategory` |  | |  | `cast( etxdci.tax_type as txind_007a preserving type )` | `CHAR(1)` | Tax Category for US Taxes |
| `FreightAmount` |  | |  | `cast(etxdci.freight_am as fis_etxdc_etdfrtamount preserving type)` | `CURR(23)` | Freight Amount |
| `WBSElementInternalID` |  | |  | `cast(etxdci.wbs_element as ps_s4_pspnr preserving type)` | `NUMC(8)` | WBS Element |
| `Supplier` |  | |  | `cast(etxdci.supplier as md_supplier preserving type)` | `CHAR(10)` | Supplier |
| `TaxBaseAmountInCoCodeCrcy` |  | |  | `cast(etxdci.gl_taxbas as hwbas_shl preserving type)` | `CURR(23)` | Tax Base Amount in Company Code Currency |
| `US_TaxFreeDefinedValue1` |  | |  | `cast(etxdci.extension_field001 as fis_etxdc_extension_field001 preserving type)` | `CHAR(100)` | Extension Field 001 |
| `US_TaxFreeDefinedValue2` |  | |  | `cast(etxdci.extension_field002 as fis_etxdc_extension_field002 preserving type)` | `CHAR(100)` | Extension Field 002 |
| `US_TaxFreeDefinedValue3` |  | |  | `cast(etxdci.extension_field003 as fis_etxdc_extension_field003 preserving type)` | `CHAR(100)` | Extension Field 003 |
| `US_TaxFreeDefinedValue4` |  | |  | `cast(etxdci.extension_field004 as fis_etxdc_extension_field004 preserving type)` | `CHAR(100)` | Extension Field 004 |
| `US_TaxFreeDefinedValue5` |  | |  | `cast(etxdci.extension_field005 as fis_etxdc_extension_field005 preserving type)` | `CHAR(100)` | Extension Field 005 |
| `US_TaxFreeDefinedValue6` |  | |  | `cast(etxdci.extension_field006 as fis_etxdc_extension_field006 preserving type)` | `CHAR(100)` | Extension Field 006 |
| `US_TaxFreeDefinedValue7` |  | |  | `cast(etxdci.extension_field007 as fis_etxdc_extension_field007 preserving type)` | `CHAR(100)` | Extension Field 007 |
| `US_TaxFreeDefinedValue8` |  | |  | `cast(etxdci.extension_field008 as fis_etxdc_extension_field008 preserving type)` | `CHAR(100)` | Extension Field 008 |
| `US_TaxFreeDefinedValue9` |  | |  | `cast(etxdci.extension_field009 as fis_etxdc_extension_field009 preserving type)` | `CHAR(100)` | Extension Field 009 |
| `US_TaxFreeDefinedValue10` |  | |  | `cast(etxdci.extension_field010 as fis_etxdc_extension_field010 preserving type)` | `CHAR(100)` | Extension Field 010 |
| `US_TaxFreeDefinedValue11` |  | |  | `cast(etxdci.extension_field011 as fis_etxdc_extension_field011 preserving type)` | `CHAR(100)` | Extension Field 011 |
| `US_TaxFreeDefinedValue12` |  | |  | `cast(etxdci.extension_field012 as fis_etxdc_extension_field012 preserving type)` | `CHAR(100)` | Extension Field 012 |
| `US_TaxFreeDefinedValue13` |  | |  | `cast(etxdci.extension_field013 as fis_etxdc_extension_field013 preserving type)` | `CHAR(100)` | Extension Field 013 |
| `US_TaxFreeDefinedValue14` |  | |  | `cast(etxdci.extension_field014 as fis_etxdc_extension_field014 preserving type)` | `CHAR(100)` | Extension Field 014 |
| `US_TaxFreeDefinedValue15` |  | |  | `cast(etxdci.extension_field015 as fis_etxdc_extension_field015 preserving type)` | `CHAR(100)` | Extension Field 015 |
| `US_TaxFreeDefinedValue16` |  | |  | `cast(etxdci.extension_field016 as fis_etxdc_extension_field016 preserving type)` | `CHAR(100)` | Extension Field 016 |
| `US_TaxFreeDefinedValue17` |  | |  | `cast(etxdci.extension_field017 as fis_etxdc_extension_field017 preserving type)` | `CHAR(100)` | Extension Field 017 |
| `US_TaxFreeDefinedValue18` |  | |  | `cast(etxdci.extension_field018 as fis_etxdc_extension_field018 preserving type)` | `CHAR(100)` | Extension Field 018 |
| `US_TaxFreeDefinedValue19` |  | |  | `cast(etxdci.extension_field019 as fis_etxdc_extension_field019 preserving type)` | `CHAR(100)` | Extension Field 019 |
| `US_TaxFreeDefinedValue20` |  | |  | `cast(etxdci.extension_field020 as fis_etxdc_extension_field020 preserving type)` | `CHAR(100)` | Extension Field 020 |
| `US_TaxFreeDefinedValue21` |  | |  | `cast(etxdci.extension_field021 as fis_etxdc_extension_field021 preserving type)` | `CHAR(100)` | Extension Field 021 |
| `US_TaxFreeDefinedValue22` |  | |  | `cast(etxdci.extension_field022 as fis_etxdc_extension_field022 preserving type)` | `CHAR(100)` | Extension Field 022 |
| `US_TaxFreeDefinedValue23` |  | |  | `cast(etxdci.extension_field023 as fis_etxdc_extension_field023 preserving type)` | `CHAR(100)` | Extension Field 023 |
| `US_TaxFreeDefinedValue24` |  | |  | `cast(etxdci.extension_field024 as fis_etxdc_extension_field024 preserving type)` | `CHAR(100)` | Extension Field 024 |
| `US_TaxFreeDefinedValue25` |  | |  | `cast(etxdci.extension_field025 as fis_etxdc_extension_field025 preserving type)` | `CHAR(100)` | Extension Field 025 |
| `US_TaxFreeDefinedValue26` |  | |  | `cast(etxdci.extension_field026 as fis_etxdc_extension_field026 preserving type)` | `CHAR(100)` | Extension Field 026 |
| `US_TaxFreeDefinedValue27` |  | |  | `cast(etxdci.extension_field027 as fis_etxdc_extension_field027 preserving type)` | `CHAR(100)` | Extension Field 027 |
| `US_TaxFreeDefinedValue28` |  | |  | `cast(etxdci.extension_field028 as fis_etxdc_extension_field028 preserving type)` | `CHAR(100)` | Extension Field 028 |
| `US_TaxFreeDefinedValue29` |  | |  | `cast(etxdci.extension_field029 as fis_etxdc_extension_field029 preserving type)` | `CHAR(100)` | Extension Field 029 |
| `US_TaxFreeDefinedValue30` |  | |  | `cast(etxdci.extension_field030 as fis_etxdc_extension_field030 preserving type)` | `CHAR(100)` | Extension Field 030 |
| `US_TaxFreeDefinedValue31` |  | |  | `cast(etxdci.extension_field031 as fis_etxdc_extension_field031 preserving type)` | `CHAR(100)` | Extension Field 031 |
| `US_TaxFreeDefinedValue32` |  | |  | `cast(etxdci.extension_field032 as fis_etxdc_extension_field032 preserving type)` | `CHAR(100)` | Extension Field 032 |
| `US_TaxFreeDefinedValue33` |  | |  | `cast(etxdci.extension_field033 as fis_etxdc_extension_field033 preserving type)` | `CHAR(100)` | Extension Field 033 |
| `US_TaxFreeDefinedValue34` |  | |  | `cast(etxdci.extension_field034 as fis_etxdc_extension_field034 preserving type)` | `CHAR(100)` | Extension Field 034 |
| `US_TaxFreeDefinedValue35` |  | |  | `cast(etxdci.extension_field035 as fis_etxdc_extension_field035 preserving type)` | `CHAR(100)` | Extension Field 035 |
| `US_TaxFreeDefinedValue36` |  | |  | `cast(etxdci.extension_field036 as fis_etxdc_extension_field036 preserving type)` | `CHAR(100)` | Extension Field 036 |
| `US_TaxFreeDefinedValue37` |  | |  | `cast(etxdci.extension_field037 as fis_etxdc_extension_field037 preserving type)` | `CHAR(100)` | Extension Field 037 |
| `US_TaxFreeDefinedValue38` |  | |  | `cast(etxdci.extension_field038 as fis_etxdc_extension_field038 preserving type)` | `CHAR(100)` | Extension Field 038 |
| `US_TaxFreeDefinedValue39` |  | |  | `cast(etxdci.extension_field039 as fis_etxdc_extension_field039 preserving type)` | `CHAR(100)` | Extension Field 039 |
| `US_TaxFreeDefinedValue40` |  | |  | `cast(etxdci.extension_field040 as fis_etxdc_extension_field040 preserving type)` | `CHAR(100)` | Extension Field 040 |
| `US_TaxFreeDefinedValue41` |  | |  | `cast(etxdci.extension_field041 as fis_etxdc_extension_field041 preserving type)` | `CHAR(100)` | Extension Field 041 |
| `US_TaxFreeDefinedValue42` |  | |  | `cast(etxdci.extension_field042 as fis_etxdc_extension_field042 preserving type)` | `CHAR(100)` | Extension Field 042 |
| `US_TaxFreeDefinedValue43` |  | |  | `cast(etxdci.extension_field043 as fis_etxdc_extension_field043 preserving type)` | `CHAR(100)` | Extension Field 043 |
| `US_TaxFreeDefinedValue44` |  | |  | `cast(etxdci.extension_field044 as fis_etxdc_extension_field044 preserving type)` | `CHAR(100)` | Extension Field 044 |
| `US_TaxFreeDefinedValue45` |  | |  | `cast(etxdci.extension_field045 as fis_etxdc_extension_field045 preserving type)` | `CHAR(100)` | Extension Field 045 |
| `US_TaxFreeDefinedValue46` |  | |  | `cast(etxdci.extension_field046 as fis_etxdc_extension_field046 preserving type)` | `CHAR(100)` | Extension Field 046 |
| `US_TaxFreeDefinedValue47` |  | |  | `cast(etxdci.extension_field047 as fis_etxdc_extension_field047 preserving type)` | `CHAR(100)` | Extension Field 047 |
| `US_TaxFreeDefinedValue48` |  | |  | `cast(etxdci.extension_field048 as fis_etxdc_extension_field048 preserving type)` | `CHAR(100)` | Extension Field 048 |
| `US_TaxFreeDefinedValue49` |  | |  | `cast(etxdci.extension_field049 as fis_etxdc_extension_field049 preserving type)` | `CHAR(100)` | Extension Field 049 |
| `US_TaxFreeDefinedValue50` |  | |  | `cast(etxdci.extension_field050 as fis_etxdc_extension_field050 preserving type)` | `CHAR(100)` | Extension Field 050 |
| `US_ItmTxExtExmpRsnCode` |  | |  | `cast(etxdci.exreason as ext_detcode preserving type)` | `CHAR(2)` | Tax Exemption Reason Code as returned by tax system |
| `_TaxType` | | ✓ | | | | |
| `_TaxDoc` | | ✓ | | | | |
| `_Jurisdiction` | | ✓ | | | | |
| `_DebitCreditCode` | | ✓ | | | | |
| `_Product` | | ✓ | | | | |
| `_UnitedStatesTaxCategory` | | ✓ | | | | |
| `_BusinessPartner` | | ✓ | | | | |
| `_BusinessPartner1` | | ✓ | | | | |
| `_BusinessPartner2` | | ✓ | | | | |
| `_BusinessPartner3` | | ✓ | | | | |
| `_Supplier` | | ✓ | | | | |
| `_TransactionCurrency` | | ✓ | | | | |
| `_CompanyCodeCurrency` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_TaxType` | `I_TaxType` | [0..1] |
| `_TaxDoc` | `I_US_TaxPartnerTaxDocument` | [1..1] |
| `_Jurisdiction` | `I_US_TxPartTxJurisdictionLevel` | [1..*] |
| `_DebitCreditCode` | `I_DebitCreditCode` | [1..1] |
| `_Product` | `I_Product` | [0..1] |
| `_UnitedStatesTaxCategory` | `I_UnitedStatesTaxCategory` | [0..1] |
| `_BusinessPartner` | `I_BusinessPartner` | [0..1] |
| `_BusinessPartner1` | `I_BusinessPartner` | [0..1] |
| `_BusinessPartner2` | `I_BusinessPartner` | [0..1] |
| `_BusinessPartner3` | `I_BusinessPartner` | [0..1] |
| `_Supplier` | `I_Supplier` | [0..1] |
| `_TransactionCurrency` | `I_Currency` | [0..1] |
| `_CompanyCodeCurrency` | `I_Currency` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IUSTXPARTDOCITM'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'US TaxPartnerTaxDocumentItem'
@VDM.viewType: #BASIC
@ClientHandling.algorithm: #SESSION_VARIABLE
@Analytics.dataCategory: #DIMENSION
@Analytics.internalName: #LOCAL
@ObjectModel.representativeKey: 'US_TaxPartnerTaxDocumentItem'
@ObjectModel.sapObjectNodeType.name: 'US_TaxPartnerTaxDocumentItem'
@ObjectModel.usageType.dataClass: #TRANSACTIONAL
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #XL
@Metadata.ignorePropagatedAnnotations: true
@Metadata.allowExtensions:true
@ObjectModel.supportedCapabilities:
   [ #CDS_MODELING_ASSOCIATION_TARGET ]

define view I_US_TaxPartnerTaxDocumentItem
  as select from etxdci

  association [0..1] to I_TaxType                      as _TaxType                 on  $projection.TaxType = _TaxType.TaxType
  association [1..1] to I_US_TaxPartnerTaxDocument     as _TaxDoc                  on  $projection.US_TaxPartnerTaxDocument = _TaxDoc.US_TaxPartnerTaxDocument
  association [1..*] to I_US_TxPartTxJurisdictionLevel as _Jurisdiction            on  $projection.US_TaxPartnerTaxDocument     = _Jurisdiction.US_TaxPartnerTaxDocument
                                                                                   and $projection.US_TaxPartnerTaxDocumentItem = _Jurisdiction.US_TaxPartnerTaxDocumentItem
  association [1..1] to I_DebitCreditCode              as _DebitCreditCode         on  $projection.DebitCreditCode = _DebitCreditCode.DebitCreditCode
  association [0..1] to I_Product                      as _Product                 on  $projection.US_TaxProduct = _Product.Product
  association [0..1] to I_UnitedStatesTaxCategory      as _UnitedStatesTaxCategory on  $projection.UnitedStatesTaxCategory = _UnitedStatesTaxCategory.UnitedStatesTaxCategory
  association [0..1] to I_BusinessPartner              as _BusinessPartner         on  $projection.BillToParty = _BusinessPartner.BusinessPartner
  association [0..1] to I_BusinessPartner              as _BusinessPartner1        on  $projection.SoldToParty = _BusinessPartner1.BusinessPartner
  association [0..1] to I_BusinessPartner              as _BusinessPartner2        on  $projection.ShipToParty = _BusinessPartner2.BusinessPartner
  association [0..1] to I_BusinessPartner              as _BusinessPartner3        on  $projection.Supplier = _BusinessPartner3.BusinessPartner
  association [0..1] to I_Supplier                     as _Supplier                on  $projection.Supplier = _Supplier.Supplier
  //  association [0..1] to I_CostCenter                   as _CostCenter              on  $projection.CostCenter = _CostCenter.CostCenter
  //   association [0..1] to I_WBSElementBasicData          as _WBSElement             on  $projection.WBSElementInternalID = _WBSElement.WBSElementInternalID
  association [0..1] to I_Currency                     as _TransactionCurrency     on  $projection.TransactionCurrency = _TransactionCurrency.Currency
  association [0..1] to I_Currency                     as _CompanyCodeCurrency     on  $projection.CompanyCodeCurrency = _CompanyCodeCurrency.Currency
{
      @ObjectModel.foreignKey.association: '_TaxDoc'
  key etxdci.docnr                                                                    as US_TaxPartnerTaxDocument,
  key etxdci.itemnr                                                                   as US_TaxPartnerTaxDocumentItem,
      _TaxDoc.CompanyCode                                                             as CompanyCode,
      cast(etxdci.shipto as kunwe preserving type)                                    as ShipToParty,
      cast(etxdci.soldto as kunag preserving type)                                    as SoldToParty,
      cast(etxdci.matkl  as matkl preserving type)                                    as MaterialGroup,
      cast(case etxdci.tax_date_return when '' then '00000000'
                                  else etxdci.tax_date_return
           end as fis_externaltaxcalculationdate)                                     as TaxCalculationDate,
      cast(etxdci.post_date as fis_budat preserving type)                             as PostingDate,
      cast(etxdci.doc_date as fis_bldat preserving type)                              as DocumentDate,
      cast(etxdci.sr_date as fbuda preserving type)                                   as ServicesRenderedDate,
      cast(etxdci.mwskz as fis_mwskz preserving type)                                 as TaxCode,
      cast(etxdci.kostl as fis_kostl preserving type)                                 as CostCenter,
      cast(etxdci.tax_state as fis_externaltaxstate preserving type)                  as US_TaxState,
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      cast(etxdci.amount as fwbas_shl preserving type)                                as TaxBaseAmountInTransCrcy,
      @Semantics.currencyCode: true
      @ObjectModel.foreignKey.association: '_TransactionCurrency'
      _TaxDoc.TransactionCurrency                                                     as TransactionCurrency,
      @Semantics.currencyCode: true
      @ObjectModel.foreignKey.association: '_CompanyCodeCurrency'
      _TaxDoc.CompanyCodeCurrency                                                     as CompanyCodeCurrency,
      @ObjectModel.foreignKey.association: '_DebitCreditCode'
      cast(case etxdci.credit_ind
              when '0' then 'H'
              else 'S'
              end as gl_shkzg preserving type)                                        as DebitCreditCode,
      cast(etxdci.txjcd_sf as txjcd_sf preserving type)                               as ShipFromAddressTaxJurisdiction,
      cast(etxdci.txjcd_st  as txjcd_st preserving type)                              as ShipToAddressTaxJurisdiction,
      cast(etxdci.txjcd_poa  as txjcd_poa preserving type)                            as PointOfOrderAcceptanceTxJx,
      cast(etxdci.txjcd_poo  as   txjcd_poo preserving type)                          as PointOfOrderOriginTxJx,
      cast(etxdci.billto   as kunre preserving type)                                  as BillToParty,
      etxdci.country                                                                  as TaxDepartureCountry,
      //     cast(case etxdci.apar_ind when 'V' then etxdci.accnt_no end as )


      etxdci.ebeln                                                                    as PurchasingDocument,
      etxdci.vbtyp                                                                    as SDDocumentCategory,
      etxdci.vbeln                                                                    as SDDocument,
      cast(etxdci.tax_date     as    fis_etxtaxpartnerreceiveddate preserving type)   as US_TaxPartnerReceivedTaxDate,

      //   cast( etxdci.division as fis_rbusa preserving type )                          as BusinessArea,
      @ObjectModel.foreignKey.association: '_Product'
      etxdci.matnr                                                                    as US_TaxProduct,
      @Semantics.quantity.unitOfMeasure: 'SalesMeasureUnit'
      cast( etxdci.quantity as menge_d preserving type )                              as QuantityInBaseUnit,
      cast( etxdci.unit as vrkme preserving type )                                    as SalesMeasureUnit,
      etxdci.upmat                                                                    as MainItemPricingRefMaterial,
      @ObjectModel.foreignKey.association: '_TaxType'
      cast( etxdci.apar_ind as mwart preserving type )                                as TaxType,
      @ObjectModel.foreignKey.association: '_UnitedStatesTaxCategory'
      cast( etxdci.tax_type as txind_007a preserving type  )                          as UnitedStatesTaxCategory,
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      cast(etxdci.freight_am    as fis_etxdc_etdfrtamount preserving type)            as FreightAmount,
      //etxdci.wbs_element                                                              as WBSElementInternalID,
      cast(etxdci.wbs_element as ps_s4_pspnr preserving type)                         as WBSElementInternalID,
      //    _WBSElement.WBSElementExternalID                       as WBSElementExternalID,
      cast(etxdci.supplier as md_supplier preserving type)                            as Supplier,
      @Semantics: { amount : {currencyCode: 'CompanyCodeCurrency'} }
      cast(etxdci.gl_taxbas as hwbas_shl preserving type)                             as TaxBaseAmountInCoCodeCrcy,
      cast(etxdci.extension_field001 as fis_etxdc_extension_field001 preserving type) as US_TaxFreeDefinedValue1,
      cast(etxdci.extension_field002 as fis_etxdc_extension_field002 preserving type) as US_TaxFreeDefinedValue2,
      cast(etxdci.extension_field003 as fis_etxdc_extension_field003 preserving type) as US_TaxFreeDefinedValue3,
      cast(etxdci.extension_field004 as fis_etxdc_extension_field004 preserving type) as US_TaxFreeDefinedValue4,
      cast(etxdci.extension_field005 as fis_etxdc_extension_field005 preserving type) as US_TaxFreeDefinedValue5,
      cast(etxdci.extension_field006 as fis_etxdc_extension_field006 preserving type) as US_TaxFreeDefinedValue6,
      cast(etxdci.extension_field007 as fis_etxdc_extension_field007 preserving type) as US_TaxFreeDefinedValue7,
      cast(etxdci.extension_field008 as fis_etxdc_extension_field008 preserving type) as US_TaxFreeDefinedValue8,
      cast(etxdci.extension_field009 as fis_etxdc_extension_field009 preserving type) as US_TaxFreeDefinedValue9,
      cast(etxdci.extension_field010 as fis_etxdc_extension_field010 preserving type) as US_TaxFreeDefinedValue10,
      cast(etxdci.extension_field011 as fis_etxdc_extension_field011 preserving type) as US_TaxFreeDefinedValue11,
      cast(etxdci.extension_field012 as fis_etxdc_extension_field012 preserving type) as US_TaxFreeDefinedValue12,
      cast(etxdci.extension_field013 as fis_etxdc_extension_field013 preserving type) as US_TaxFreeDefinedValue13,
      cast(etxdci.extension_field014 as fis_etxdc_extension_field014 preserving type) as US_TaxFreeDefinedValue14,
      cast(etxdci.extension_field015 as fis_etxdc_extension_field015 preserving type) as US_TaxFreeDefinedValue15,
      cast(etxdci.extension_field016 as fis_etxdc_extension_field016 preserving type) as US_TaxFreeDefinedValue16,
      cast(etxdci.extension_field017 as fis_etxdc_extension_field017 preserving type) as US_TaxFreeDefinedValue17,
      cast(etxdci.extension_field018 as fis_etxdc_extension_field018 preserving type) as US_TaxFreeDefinedValue18,
      cast(etxdci.extension_field019 as fis_etxdc_extension_field019 preserving type) as US_TaxFreeDefinedValue19,
      cast(etxdci.extension_field020 as fis_etxdc_extension_field020 preserving type) as US_TaxFreeDefinedValue20,
      cast(etxdci.extension_field021 as fis_etxdc_extension_field021 preserving type) as US_TaxFreeDefinedValue21,
      cast(etxdci.extension_field022 as fis_etxdc_extension_field022 preserving type) as US_TaxFreeDefinedValue22,
      cast(etxdci.extension_field023 as fis_etxdc_extension_field023 preserving type) as US_TaxFreeDefinedValue23,
      cast(etxdci.extension_field024 as fis_etxdc_extension_field024 preserving type) as US_TaxFreeDefinedValue24,
      cast(etxdci.extension_field025 as fis_etxdc_extension_field025 preserving type) as US_TaxFreeDefinedValue25,
      cast(etxdci.extension_field026 as fis_etxdc_extension_field026 preserving type) as US_TaxFreeDefinedValue26,
      cast(etxdci.extension_field027 as fis_etxdc_extension_field027 preserving type) as US_TaxFreeDefinedValue27,
      cast(etxdci.extension_field028 as fis_etxdc_extension_field028 preserving type) as US_TaxFreeDefinedValue28,
      cast(etxdci.extension_field029 as fis_etxdc_extension_field029 preserving type) as US_TaxFreeDefinedValue29,
      cast(etxdci.extension_field030 as fis_etxdc_extension_field030 preserving type) as US_TaxFreeDefinedValue30,
      cast(etxdci.extension_field031 as fis_etxdc_extension_field031 preserving type) as US_TaxFreeDefinedValue31,
      cast(etxdci.extension_field032 as fis_etxdc_extension_field032 preserving type) as US_TaxFreeDefinedValue32,
      cast(etxdci.extension_field033 as fis_etxdc_extension_field033 preserving type) as US_TaxFreeDefinedValue33,
      cast(etxdci.extension_field034 as fis_etxdc_extension_field034 preserving type) as US_TaxFreeDefinedValue34,
      cast(etxdci.extension_field035 as fis_etxdc_extension_field035 preserving type) as US_TaxFreeDefinedValue35,
      cast(etxdci.extension_field036 as fis_etxdc_extension_field036 preserving type) as US_TaxFreeDefinedValue36,
      cast(etxdci.extension_field037 as fis_etxdc_extension_field037 preserving type) as US_TaxFreeDefinedValue37,
      cast(etxdci.extension_field038 as fis_etxdc_extension_field038 preserving type) as US_TaxFreeDefinedValue38,
      cast(etxdci.extension_field039 as fis_etxdc_extension_field039 preserving type) as US_TaxFreeDefinedValue39,
      cast(etxdci.extension_field040 as fis_etxdc_extension_field040 preserving type) as US_TaxFreeDefinedValue40,
      cast(etxdci.extension_field041 as fis_etxdc_extension_field041 preserving type) as US_TaxFreeDefinedValue41,
      cast(etxdci.extension_field042 as fis_etxdc_extension_field042 preserving type) as US_TaxFreeDefinedValue42,
      cast(etxdci.extension_field043 as fis_etxdc_extension_field043 preserving type) as US_TaxFreeDefinedValue43,
      cast(etxdci.extension_field044 as fis_etxdc_extension_field044 preserving type) as US_TaxFreeDefinedValue44,
      cast(etxdci.extension_field045 as fis_etxdc_extension_field045 preserving type) as US_TaxFreeDefinedValue45,
      cast(etxdci.extension_field046 as fis_etxdc_extension_field046 preserving type) as US_TaxFreeDefinedValue46,
      cast(etxdci.extension_field047 as fis_etxdc_extension_field047 preserving type) as US_TaxFreeDefinedValue47,
      cast(etxdci.extension_field048 as fis_etxdc_extension_field048 preserving type) as US_TaxFreeDefinedValue48,
      cast(etxdci.extension_field049 as fis_etxdc_extension_field049 preserving type) as US_TaxFreeDefinedValue49,
      cast(etxdci.extension_field050 as fis_etxdc_extension_field050 preserving type) as US_TaxFreeDefinedValue50,
      cast(etxdci.exreason as ext_detcode preserving type)          as US_ItmTxExtExmpRsnCode,


      _TaxType,
      _TaxDoc,
      _DebitCreditCode,
      _Jurisdiction,
      _UnitedStatesTaxCategory,
      @ObjectModel.association.boundFields.dataMatchesSourceAndTargetTypes: true
      _Product,
      _BusinessPartner,
      _BusinessPartner1,
      _BusinessPartner2,
      _Supplier,
      _BusinessPartner3,
      // _CostCenter
      //   _WBSElement
      _TransactionCurrency,
      _CompanyCodeCurrency

}
```
