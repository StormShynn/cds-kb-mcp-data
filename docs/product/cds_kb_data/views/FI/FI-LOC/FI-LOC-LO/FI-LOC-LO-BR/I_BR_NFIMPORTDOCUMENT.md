---
name: I_BR_NFIMPORTDOCUMENT
description: "BR Nfimportdocument"
semantic_vi: "View BR Nfimportdocument hiển thị thông tin về các tài liệu nhập khẩu ở Brazil, bao gồm thông tin về hải quan và khai báo. Nó được sử dụng để lấy dữ liệu cho các mục đích tài chính và logistics."
keywords:
  - "imported document"
  - "tài liệu nhập khẩu"
  - "brazil"
  - "brazilian customs"
  - "hải quan brazil"
  - "financial data"
  - "dữ liệu tài chính"
  - "logistics"
  - "loại hình vận tải"
  - "ekko"
  - "fi-loc-lo-br"
semantic_en: "The BR Nfimportdocument view exposes information about imported documents in Brazil, such as customs clearance and declaration details. It is used to retrieve data for financial and logistics purposes."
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
  - document
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFIMPORTDOCUMENT

**BR Nfimportdocument**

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
| `BR_NFImportDocument` | ✓ | |  | `cast(NFImportDocument.ndi as logbr_nfimportdocument preserving type)` | `CHAR(20)` | Import Document |
| `BR_NFImportDocRegistrationDate` |  | |  | `cast(NFImportDocument.ddi as logbr_nfregistrationdate preserving type)` | `DATS(8)` | Registration Date |
| `BR_NFCustomsClearanceDesc` |  | |  | `cast(NFImportDocument.xlocdesemb as logbr_customsclearance preserving type)` | `CHAR(60)` | Customs Clearance Place |
| `BR_NFCustomsClearanceTaxRegion` |  | |  | `cast(NFImportDocument.ufdesemb as logbr_impdoc_clearance_region preserving type)` | `CHAR(3)` | Customs Clearance Region |
| `BR_NFCustomsClearanceDate` |  | |  | `cast(NFImportDocument.ddesemb as logbr_impdoc_clearance_date preserving type)` | `DATS(8)` | Customs Clearance Date |
| `BR_NFExporter` |  | |  | `cast(NFImportDocument.cexportador as logbr_nfe_exporter_code preserving type)` | `CHAR(60)` | Exporter code |
| `BR_NFImportDeclarationType` |  | |  | `cast(NFImportDocument.cod_doc_imp as logbr_declarationtype preserving type)` | `CHAR(1)` | Import Document Declaration Type |
| `BR_NFImpDocMeansOfTransport` |  | |  | `transport_mode` | `NUMC(2)` | Means of Transport |
| `BR_NFMaritimeFreightAmount` |  | |  | `maritime_freight` | `DEC(13)` | Maritime Freight |
| `BR_NFIntermediateMode` |  | |  | `intermediate_mode` | `CHAR(1)` | Intermediate mode |
| `BR_NFBuyerRequesterCNPJ` |  | |  | `cast(case when NFImportDocument.cnpj > '99999999999999' then '00000000000000' else NFImportDocument.cnpj end as logbr_cnpj_numc )` | `NUMC(14)` | [DEPRECATED] CNPJ Numeric |
| `BR_NFBuyerRequesterCNPJ_2` |  | |  | `cast(NFImportDocument.cnpj as logbr_imp_cnpj preserving type)` | `CHAR(14)` | CNPJ of the Buyer or Requester |
| `BR_NFThirdPartyRegion` |  | |  | `regio` | `CHAR(2)` | Region of Third Party |
| `BR_NFIsMaritimeFrtInTotalAmt` |  | |  | `cast(NFImportDocument.mfreight_nftotal as logbr_nfmaritimefreightnntotal preserving type)` | `CHAR(1)` | Maritime Freight in Total |
| `BR_CPFBuyer` |  | |  | `cast(NFImportDocument.cpf as logbr_imp_cpf preserving type)` | `NUMC(11)` | CPF number |
| `SalesDocumentCurrency` |  | | `_BR_NFDocumentCurrency` | `SalesDocumentCurrency` | `CUKY(5)` | SD Document Currency |
| `_SalesDocumentCurrency` | | ✓ | | | | |
| `_BR_NotaFiscal` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_SalesDocumentCurrency` | `I_Currency` | [1..1] |
| `_BR_NFDocumentCurrency` | `I_BR_NFDocumentCurrency` | [1..1] |
| `_BR_NotaFiscal` | `I_BR_NFDocument` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRIMPORTDOC'
@AbapCatalog.compiler.compareFilter: true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #MANDATORY
@EndUserText.label: 'Brazil Nota Fiscal Import Document'
@VDM.viewType: #BASIC
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #XL
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@AccessControl.personalData.blocking: #NOT_REQUIRED
@ObjectModel.modelingPattern: #NONE

define view I_BR_NFImportDocument
  as select from j_1bnfimport_di as NFImportDocument

  association [1..1] to I_Currency              as _SalesDocumentCurrency on $projection.SalesDocumentCurrency = _SalesDocumentCurrency.Currency
  association [1..1] to I_BR_NFDocumentCurrency as _BR_NFDocumentCurrency on $projection.BR_NotaFiscal = _BR_NFDocumentCurrency.BR_NotaFiscal
  association [1..1] to I_BR_NFDocument         as _BR_NotaFiscal         on $projection.BR_NotaFiscal = _BR_NotaFiscal.BR_NotaFiscal
{
  key NFImportDocument.docnum                                                                   as BR_NotaFiscal,
  key cast(NFImportDocument.ndi as logbr_nfimportdocument preserving type)                      as BR_NFImportDocument,
      cast(NFImportDocument.ddi as logbr_nfregistrationdate preserving type)                    as BR_NFImportDocRegistrationDate,
      cast(NFImportDocument.xlocdesemb as logbr_customsclearance preserving type)               as BR_NFCustomsClearanceDesc,
      cast(NFImportDocument.ufdesemb as logbr_impdoc_clearance_region preserving type)          as BR_NFCustomsClearanceTaxRegion,
      cast(NFImportDocument.ddesemb as logbr_impdoc_clearance_date preserving type)             as BR_NFCustomsClearanceDate,
      cast(NFImportDocument.cexportador as logbr_nfe_exporter_code preserving type)             as BR_NFExporter,
      cast(NFImportDocument.cod_doc_imp as logbr_declarationtype preserving type)               as BR_NFImportDeclarationType,
      NFImportDocument.transport_mode                                                           as BR_NFImpDocMeansOfTransport,

      @Aggregation.default:#SUM
      NFImportDocument.maritime_freight                                                         as BR_NFMaritimeFreightAmount,
      NFImportDocument.intermediate_mode                                                        as BR_NFIntermediateMode,
      @API.element.releaseState: #DEPRECATED
      @API.element.successor: 'BR_NFBuyerRequesterCNPJ_2'
      @API.element.decommissioningPlannedForYearMonth: '2026-07'
      cast(case
        when NFImportDocument.cnpj > '99999999999999'
          then '00000000000000'
        else NFImportDocument.cnpj end as logbr_cnpj_numc )                                     as BR_NFBuyerRequesterCNPJ,      
      cast(NFImportDocument.cnpj as logbr_imp_cnpj preserving type)                             as BR_NFBuyerRequesterCNPJ_2,
      NFImportDocument.regio                                                                    as BR_NFThirdPartyRegion,
      cast(NFImportDocument.mfreight_nftotal as logbr_nfmaritimefreightnntotal preserving type) as BR_NFIsMaritimeFrtInTotalAmt,
      cast(NFImportDocument.cpf as logbr_imp_cpf preserving type)                               as BR_CPFBuyer,

      @Semantics.currencyCode:true
      _BR_NFDocumentCurrency.SalesDocumentCurrency                                                      as SalesDocumentCurrency,
      _BR_NotaFiscal,
      _SalesDocumentCurrency
}
```
