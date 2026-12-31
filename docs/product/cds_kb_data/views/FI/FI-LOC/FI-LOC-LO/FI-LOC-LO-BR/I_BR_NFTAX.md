---
name: I_BR_NFTAX
description: "BR Nftax"
semantic_vi: "View I_BR_NFTAX CDS hiển thị thông tin thuế cho các mục hàng hóa trên hóa đơn fiscals Brazil, được sử dụng khi tính toán số thuế cho hóa đơn hoặc hóa đơn fiscals."
keywords:
  - "tax"
  - "invoice"
  - "note fiscal"
  - "brazil"
  - "fiscal item"
  - "tax amount"
  - "invoice calculation"
  - "fiscal calculation"
  - "brazilian tax"
  - "đơn fiscals brazil"
  - "thông tin thuế"
  - "số thuế"
semantic_en: "The I_BR_NFTAX CDS view exposes tax information for Brazilian notes fiscal items, which is useful when calculating tax amounts for invoices or notes fiscal."
app_component: FI-LOC-LO-BR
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
  - tax
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFTAX

**BR Nftax**

| Property | Value |
|---|---|
| App Component | `FI-LOC-LO-BR` |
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
| `BR_NotaFiscal` | ✓ | |  | `docnum` | `NUMC(10)` | Document Number |
| `BR_NotaFiscalItem` | ✓ | |  | `itmnum` | `NUMC(6)` | Document Item Number |
| `BR_TaxType` | ✓ | |  | `taxtyp` | `CHAR(4)` | Tax Type |
| `TaxGroup` | ✓ | |  | `cast(NFTax.taxgrp as logbr_taxgrp preserving type)` | `CHAR(4)` | Tax Group |
| `BR_NFItemBaseAmount` |  | |  | `base` | `CURR(15)` | Base Amount |
| `BR_NFItemTaxRate` |  | |  | `rate` | `DEC(6)` | Tax Rate |
| `BR_NFItemTaxAmount` |  | |  | `taxval` | `CURR(15)` | Tax value |
| `BR_NFItemExcludedBaseAmount` |  | |  | `cast(NFTax.excbas as logbr_excbas)` | `DEC(15)` | Excluded Base Amount |
| `BR_NFItemOtherBaseAmount` |  | |  | `othbas` | `CURR(15)` | Other base amount |
| `BR_NFItemTaxBasePct1Unit` |  | |  | `cast(' %' as msehi)` | `UNIT(3)` | Unit of Measurement |
| `BR_NFItemTaxBasePct1` |  | |  | `cast(NFTax.basered1 as logbr_taxbase preserving type)` | `DEC(6)` | Tax Base |
| `BR_NFItemTaxBasePct2Unit` |  | |  | `cast(' %' as msehi)` | `UNIT(3)` | Unit of Measurement |
| `BR_NFItemTaxBasePct2` |  | |  | `basered2` | `DEC(6)` | Tax base (%) |
| `BR_NFItemIsStatisticalTax` |  | |  | `cast(NFTax.stattx as logbr_stattx)` | `CHAR(1)` | Statistical Tax Item |
| `BR_NFItemHasFixedMktTariff` |  | |  | `rectype` | `CHAR(1)` | Nota Fiscal tax record type |
| `BR_NFItemFixedMktTariffBaseQty` |  | |  | `pauta_base` | `QUAN(16)` | Pauta Base Four Decimals |
| `BR_NFItemFixedMarketTariffUnit` |  | |  | `unit` | `UNIT(3)` | Pauta Unit |
| `BR_NFItemWhldgCollectionCode` |  | |  | `whtcollcode` | `CHAR(16)` | Official Withholding Tax Collection Code |
| `BR_NFItemFixedMktTariffTaxRate` |  | |  | `rate4dec` | `DEC(8)` | Tax Rate with 4 Decimal Places |
| `BR_NFItemFixedMktTariffQty` |  | |  | `factor4dec` | `DEC(6)` | Number of Units for Pauta with 4 DP (for Reporting Only) |
| `BR_NFItmFxdMktTariffUnit4Dcmls` |  | |  | `unit4dec` | `UNIT(3)` | UoM for Pauta with 4 Decimal Places (for Reporting Only) |
| `TaxesAreIncludedInNetAmount` |  | |  | `taxinnet` | `CHAR(1)` | Tax Already Included in Net Value |
| `BR_NFItemHasWithholdingTax` |  | |  | `cast(NFTax.withhold as logbr_withholdingtax preserving type)` | `CHAR(1)` | Withholding Tax |
| `BR_NFSServiceTypeIncoming` |  | |  | `servtype_in` | `CHAR(16)` | Service Type (Incoming) |
| `BR_NFSServiceTypeOutgoing` |  | |  | `servtype_out` | `CHAR(16)` | Service Type (Outgoing) |
| `TaxJurisdiction` |  | |  | `tax_loc` | `CHAR(15)` | Tax Jurisdiction Code For Brazilian Tax Calculation |
| `AggregateBaseAmount` |  | |  | `(NFTax.base + NFTax.othbas)` | `CURR(16)` |  |
| `SalesDocumentCurrency` |  | | `_BR_NFDocumentCurrency` | `SalesDocumentCurrency` | `CUKY(5)` | SD Document Currency |
| `_BR_NFItemTaxBasePct1Unit` | | ✓ | | | | |
| `_BR_NFItemTaxBasePct2Unit` | | ✓ | | | | |
| `_BR_NFItmFixedMarketTariffUnit` | | ✓ | | | | |
| `_BR_NFItmFxdMktTrifUnit4Dcmls` | | ✓ | | | | |
| `_SalesDocumentCurrency` | | ✓ | | | | |
| `_BR_NotaFiscal` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFItemTaxBasePct1Unit` | `I_UnitOfMeasure` | [0..1] |
| `_BR_NFItemTaxBasePct2Unit` | `I_UnitOfMeasure` | [0..1] |
| `_BR_NFItmFixedMarketTariffUnit` | `I_UnitOfMeasure` | [1..1] |
| `_BR_NFItmFxdMktTrifUnit4Dcmls` | `I_UnitOfMeasure` | [1..1] |
| `_SalesDocumentCurrency` | `I_Currency` | [1..1] |
| `_BR_NFDocumentCurrency` | `I_BR_NFDocumentCurrency` | [1..1] |
| `_BR_NotaFiscal` | `I_BR_NFDocument` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFTAX'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Brazil Nota Fiscal Taxes'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #XXL
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@AccessControl.personalData.blocking: #NOT_REQUIRED
@ObjectModel.modelingPattern: #NONE

define view I_BR_NFTax
  as select from j_1bnfstx as NFTax
  association [0..1] to I_UnitOfMeasure as _BR_NFItemTaxBasePct1Unit on $projection.BR_NFItemTaxBasePct1Unit = _BR_NFItemTaxBasePct1Unit.UnitOfMeasure
  association [0..1] to I_UnitOfMeasure as _BR_NFItemTaxBasePct2Unit on $projection.BR_NFItemTaxBasePct2Unit = _BR_NFItemTaxBasePct2Unit.UnitOfMeasure
  association [1..1] to I_UnitOfMeasure as _BR_NFItmFixedMarketTariffUnit              on  $projection.BR_NFItemFixedMarketTariffUnit = _BR_NFItmFixedMarketTariffUnit.UnitOfMeasure
  association [1..1] to I_UnitOfMeasure as _BR_NFItmFxdMktTrifUnit4Dcmls              on  $projection.BR_NFItemFixedMarketTariffUnit = _BR_NFItmFxdMktTrifUnit4Dcmls.UnitOfMeasure

  association [1..1] to I_Currency      as _SalesDocumentCurrency on  $projection.SalesDocumentCurrency = _SalesDocumentCurrency.Currency
  association [1..1] to I_BR_NFDocumentCurrency as _BR_NFDocumentCurrency    on $projection.BR_NotaFiscal = _BR_NFDocumentCurrency.BR_NotaFiscal
  association [1..1] to I_BR_NFDocument      as _BR_NotaFiscal    on $projection.BR_NotaFiscal = _BR_NotaFiscal.BR_NotaFiscal  

{
  key NFTax.docnum                                                 as  BR_NotaFiscal,
  key NFTax.itmnum                                                 as  BR_NotaFiscalItem,
  key NFTax.taxtyp                                                 as  BR_TaxType,
  key cast(NFTax.taxgrp as logbr_taxgrp preserving type)           as  TaxGroup,
  
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFTax.base                                                   as  BR_NFItemBaseAmount,
      
      NFTax.rate                                                   as  BR_NFItemTaxRate,
      
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFTax.taxval                                                 as  BR_NFItemTaxAmount,
      
      @Aggregation.default:#SUM
      cast(NFTax.excbas as logbr_excbas)                           as  BR_NFItemExcludedBaseAmount,
      
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      NFTax.othbas                                                 as  BR_NFItemOtherBaseAmount,
      
      @Semantics.unitOfMeasure: true
      cast(' %' as msehi)                                          as  BR_NFItemTaxBasePct1Unit,
      @Semantics.quantity.unitOfMeasure: 'BR_NFItemTaxBasePct1Unit'
      @DefaultAggregation: #NONE
      cast(NFTax.basered1 as logbr_taxbase preserving type)        as  BR_NFItemTaxBasePct1,
      
      @Semantics.unitOfMeasure: true
      cast(' %' as msehi)                                          as  BR_NFItemTaxBasePct2Unit,
      @Semantics.quantity.unitOfMeasure: 'BR_NFItemTaxBasePct2Unit'
      @DefaultAggregation: #NONE
      NFTax.basered2                                               as  BR_NFItemTaxBasePct2,
      
      cast(NFTax.stattx as logbr_stattx)                           as  BR_NFItemIsStatisticalTax,
      @Semantics.booleanIndicator 
      NFTax.rectype                                                as  BR_NFItemHasFixedMktTariff,
      
      @Semantics.quantity.unitOfMeasure:'BR_NFItemFixedMarketTariffUnit'
      @Aggregation.default:#SUM
      NFTax.pauta_base                                             as  BR_NFItemFixedMktTariffBaseQty,
      @Semantics.unitOfMeasure: true
      NFTax.unit                                                   as  BR_NFItemFixedMarketTariffUnit,
      
      NFTax.whtcollcode                                            as  BR_NFItemWhldgCollectionCode,
      NFTax.rate4dec                                               as  BR_NFItemFixedMktTariffTaxRate,
      
      @Semantics.quantity.unitOfMeasure:'BR_NFItmFxdMktTariffUnit4Dcmls'
      @Aggregation.default:#SUM
      NFTax.factor4dec                                             as  BR_NFItemFixedMktTariffQty,
      @Semantics.unitOfMeasure: true
      NFTax.unit4dec                                               as  BR_NFItmFxdMktTariffUnit4Dcmls,
      
      NFTax.taxinnet                                               as  TaxesAreIncludedInNetAmount,
      cast(NFTax.withhold as logbr_withholdingtax preserving type) as  BR_NFItemHasWithholdingTax,
      NFTax.servtype_in                                            as  BR_NFSServiceTypeIncoming,
      NFTax.servtype_out                                           as  BR_NFSServiceTypeOutgoing,
      NFTax.tax_loc                                                as  TaxJurisdiction,
      
      @Semantics.amount.currencyCode:'SalesDocumentCurrency'
      @Aggregation.default:#SUM
      (NFTax.base + NFTax.othbas)                                  as  AggregateBaseAmount,
      
      @Semantics.currencyCode:true
      _BR_NFDocumentCurrency.SalesDocumentCurrency as SalesDocumentCurrency,
      
      _BR_NotaFiscal,      
      _SalesDocumentCurrency,
      
      _BR_NFItemTaxBasePct1Unit,
      _BR_NFItemTaxBasePct2Unit,
      _BR_NFItmFixedMarketTariffUnit,
      _BR_NFItmFxdMktTrifUnit4Dcmls 
}
```
