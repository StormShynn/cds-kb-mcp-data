---
name: I_CSGNMTANDSTOTAXPRPSLITEM
description: "Csgnmtandstotaxprpslitem"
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
  - item-level
  - component:FI-TXL-TGM
  - lob:Finance
---
# I_CSGNMTANDSTOTAXPRPSLITEM

**Csgnmtandstotaxprpslitem**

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
| `ProposalTaxPostingItem` | ✓ | |  | `ptxit` | `NUMC(6)` | Proposal Tax Posting Item Number |
| `DeliveringPlant` |  | |  | `werks` | `CHAR(4)` | Plant |
| `ReceivingPlant` |  | |  | `umwrk` | `CHAR(4)` | Receiving plant/issuing plant |
| `MaterialDocumentItem` |  | |  | `zeile` | `NUMC(4)` | Item in Material Document |
| `OutboundDeliveryItem` |  | |  | `posnr` | `NUMC(6)` | Delivery Item |
| `Batch` |  | |  | `charg` | `CHAR(10)` | Batch Number |
| `HigherLvlItmOfBatSpltItm` |  | |  | `uecha` | `NUMC(6)` | Higher-Level Item of Batch Split Item |
| `MaterialIsIntBatchManaged` |  | |  | `xchar` | `CHAR(1)` | Batch management indicator (internal) |
| `ReversedMaterialDocumentItem` |  | |  | `smblp` | `NUMC(4)` | Reversed Material Document Item |
| `Material` |  | |  | `matnr` | `CHAR(40)` | Material Number |
| `TransactionCurrency` |  | | `_TaxProposalHeader` | `TransactionCurrency` | `CUKY(5)` | SD Document Currency |
| `ForeignTradeStstclCurrency` |  | | `_TaxProposalHeader` | `ForeignTradeStstclCurrency` | `CUKY(5)` | Currency of statistical values for foreign trade |
| `QuantityInEntryUnit` |  | |  | `fkimg` | `QUAN(13)` | Actual Invoiced Quantity |
| `SalesUnit` |  | |  | `vrkme` | `UNIT(3)` | Sales Unit |
| `QuantityInEntryUnitBaseUnit` |  | |  | `fklmg` | `QUAN(13)` | Billing quantity in stock keeping unit |
| `BaseUnit` |  | |  | `meins` | `UNIT(3)` | Base Unit of Measure |
| `MaterialNetWeight` |  | |  | `ntgew` | `QUAN(15)` | Net Weight |
| `WeightUnit` |  | |  | `gewei` | `UNIT(3)` | Unit of Weight |
| `ServicesRenderedDate` |  | |  | `fbuda` | `DATS(8)` | Date on which services are rendered |
| `PriceDetnExchangeRate` |  | |  | `cast( TaxPropslItem.kursk as kursk_not_converted preserving type )` | `DEC(9)` | Exchange Rate for Price Determination |
| `ItemNetAmountOfBillingDoc` |  | |  | `netwr` | `CURR(15)` | Net Value of Billing item in Document Currency |
| `PrecdgSDDocCategory` |  | |  | `vgtyp` | `CHAR(4)` | SD Document Category of Reference SD Document |
| `SalesDocument` |  | |  | `aubel` | `CHAR(10)` | Sales Document |
| `SalesDocumentItem` |  | |  | `aupos` | `NUMC(6)` | Sales Document Item |
| `SalesDocumentItemText` |  | |  | `arktx` | `CHAR(40)` | Short Text for Sales Order Item |
| `SalesDocumentItemCategory` |  | |  | `pstyv` | `CHAR(4)` | Sales Document Item Category |
| `SDDocumentCategory` |  | |  | `autyp` | `CHAR(4)` | SD Document Category |
| `ItemGrossAmountOfBillingDoc` |  | |  | `brtwr` | `CURR(15)` | Gross Value of the Billing Item in Document Currency |
| `ForeignTradeStstclAmt` |  | |  | `grwrt` | `CURR(13)` | Statistical value for foreign trade |
| `CountryOfOrigin` |  | |  | `spe_herkl` | `CHAR(3)` | Country/Region of Origin of Material (Non-Preferential Ori.) |
| `RegionOfOrigin` |  | |  | `spe_herkr` | `CHAR(3)` | Region of Origin of Material (Non-Preferential Origin) |
| `CommodityCode` |  | |  | `itm_comco` | `CHAR(30)` | Commodity Code |
| `SpecialStockIdfgCustomer` |  | |  | `nsdm_kunnr` | `CHAR(10)` | Customer for Special Stock |
| `SoldToParty` |  | |  | `kunag` | `CHAR(10)` | Sold-to Party |
| `SoldToPartyAddressID` |  | |  | `kunag_adr` | `CHAR(10)` | Address number of the sold-to party |
| `ShipToParty` |  | |  | `kunwe` | `CHAR(10)` | Ship-to Party |
| `ShipToPartyAddressID` |  | |  | `kunwe_adr` | `CHAR(10)` | Address number of the ship-to party |
| `CompanyCode` |  | | `_TaxProposalHeader` | `CompanyCode` | `CHAR(4)` | Company Code |
| `_TaxProposalHeader` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_TaxProposalHeader` | `I_CsgnmtAndSTOTaxPrpsl` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ITAXPRPSLITEM'
@AbapCatalog.preserveKey:true
@VDM.viewType: #BASIC
@ObjectModel.usageType.sizeCategory: #XXL
@ObjectModel.usageType.serviceQuality: #B
@ObjectModel.usageType.dataClass: #MASTER
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations:true
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Tax Proposal Posting Item'
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@ObjectModel.supportedCapabilities:[
  #CDS_MODELING_DATA_SOURCE,
  #CDS_MODELING_ASSOCIATION_TARGET,
  #SQL_DATA_SOURCE,
  #EXTRACTION_DATA_SOURCE
]
@Analytics.dataExtraction.enabled:true
@ObjectModel.sapObjectNodeType.name: 'ConsignmentAndSTOTaxProposal'
define view I_CsgnmtAndSTOTaxPrpslItem
  as select from ptxpi as TaxPropslItem
  association [1..1] to I_CsgnmtAndSTOTaxPrpsl as _TaxProposalHeader on $projection.ProposalTaxPostingIdentifier = _TaxProposalHeader.ProposalTaxPostingIdentifier
{
  key TaxPropslItem.ptxnr                                                as ProposalTaxPostingIdentifier,
  key TaxPropslItem.ptxit                                                as ProposalTaxPostingItem,
      TaxPropslItem.werks                                                as DeliveringPlant,
      TaxPropslItem.umwrk                                                as ReceivingPlant, //
      TaxPropslItem.zeile                                                as MaterialDocumentItem, //
      TaxPropslItem.posnr                                                as OutboundDeliveryItem, //
      TaxPropslItem.charg                                                as Batch, //
      TaxPropslItem.uecha                                                as HigherLvlItmOfBatSpltItm, //
      TaxPropslItem.xchar                                                as MaterialIsIntBatchManaged, //
      TaxPropslItem.smblp                                                as ReversedMaterialDocumentItem, //
      TaxPropslItem.matnr                                                as Material, //
      @Semantics.currencyCode: true
      _TaxProposalHeader.TransactionCurrency                             as TransactionCurrency,
      @Semantics.currencyCode: true
      _TaxProposalHeader.ForeignTradeStstclCurrency                      as ForeignTradeStstclCurrency,
      @Semantics: { quantity : {unitOfMeasure: 'SalesUnit' } }
      TaxPropslItem.fkimg                                                as QuantityInEntryUnit, //
      @Semantics.unitOfMeasure:true
      TaxPropslItem.vrkme                                                as SalesUnit, //
      @Semantics: { quantity : {unitOfMeasure: 'BaseUnit' } }
      TaxPropslItem.fklmg                                                as QuantityInEntryUnitBaseUnit,
      @Semantics.unitOfMeasure:true
      TaxPropslItem.meins                                                as BaseUnit, //
      @Semantics: { quantity : {unitOfMeasure: 'WeightUnit' } }
      TaxPropslItem.ntgew                                                as MaterialNetWeight, //
      @Semantics.unitOfMeasure:true
      TaxPropslItem.gewei                                                as WeightUnit, //
      TaxPropslItem.fbuda                                                as ServicesRenderedDate, //
      cast( TaxPropslItem.kursk as kursk_not_converted preserving type ) as PriceDetnExchangeRate, //
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      TaxPropslItem.netwr                                                as ItemNetAmountOfBillingDoc, //
      TaxPropslItem.vgtyp                                                as PrecdgSDDocCategory,
      TaxPropslItem.aubel                                                as SalesDocument, //
      TaxPropslItem.aupos                                                as SalesDocumentItem,
      TaxPropslItem.arktx                                                as SalesDocumentItemText, //
      TaxPropslItem.pstyv                                                as SalesDocumentItemCategory, //
      TaxPropslItem.autyp                                                as SDDocumentCategory, //
      @Semantics: { amount : {currencyCode: 'TransactionCurrency'} }
      TaxPropslItem.brtwr                                                as ItemGrossAmountOfBillingDoc, //
      @Semantics.amount.currencyCode: 'ForeignTradeStstclCurrency'
      TaxPropslItem.grwrt                                                as ForeignTradeStstclAmt,
      TaxPropslItem.spe_herkl                                            as CountryOfOrigin, //
      TaxPropslItem.spe_herkr                                            as RegionOfOrigin,  //
      TaxPropslItem.itm_comco                                            as CommodityCode, //
      TaxPropslItem.nsdm_kunnr                                           as SpecialStockIdfgCustomer,
      TaxPropslItem.kunag                                                as SoldToParty,
      TaxPropslItem.kunag_adr                                            as SoldToPartyAddressID,
      TaxPropslItem.kunwe                                                as ShipToParty,
      TaxPropslItem.kunwe_adr                                            as ShipToPartyAddressID,
      _TaxProposalHeader.CompanyCode                                     as CompanyCode,
      _TaxProposalHeader
      //TaxPropslItem.PTXPIUUID                                                  as CommodityCode,
      //TaxPropslItem.VERSION                                                    as CommodityCode,


}
```
