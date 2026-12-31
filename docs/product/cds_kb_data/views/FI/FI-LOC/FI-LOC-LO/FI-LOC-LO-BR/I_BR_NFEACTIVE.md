---
name: I_BR_NFEACTIVE
description: "BR Nfeactive"
semantic_vi: "View I_BR_NFEACTIVE hiển thị các tài liệu NF-e Brazil hoạt động, cung cấp thông tin về trạng thái, hủy bỏ và chi tiết phát hành. Nó được sử dụng để truy xuất và quản lý tài liệu NF-e hoạt động trong thành phần FI-LOC-LO-BR."
keywords:
  - "nf-e"
  - "brazil"
  - "document"
  - "status"
  - "cancellation"
  - "issue"
  - "fi-loc-lo-br"
  - "component"
  - "finance"
  - "brazilian"
  - "tax"
  - "invoice"
semantic_en: "The I_BR_NFEACTIVE view exposes active Brazilian NF-e documents, providing information on their status, cancellation, and issue details. It is used to retrieve and manage active NF-e documents in the FI-LOC-LO-BR component."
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
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFEACTIVE

**BR Nfeactive**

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
| `BR_NFeDocumentStatus` |  | |  | `docsta` | `CHAR(1)` | Document Status |
| `BR_NFIsCanceled` |  | |  | `cancel` | `CHAR(1)` | Canceled |
| `Region` |  | |  | `regio` | `CHAR(2)` | Region of Document Issuer |
| `BR_NFeIssueYear` |  | |  | `cast(NFeActive.nfyear as logbr_year preserving type)` | `CHAR(2)` | Year |
| `BR_NFeIssueMonth` |  | |  | `nfmonth` | `CHAR(2)` | Month of Document Date |
| `BR_NFeAccessKeyCNPJOrCPF` |  | |  | `stcd1` | `CHAR(14)` | CNPJ/CPF Number of Document Issuer |
| `BR_NFeModel` |  | |  | `cast(NFeActive.model as logbr_model preserving type)` | `NUMC(2)` | Nota Fiscal Model |
| `BR_NFeSeries` |  | |  | `cast(NFeActive.serie as logbr_nf_series preserving type)` | `CHAR(3)` | Nota Fiscal Series |
| `BR_NFeNumber` |  | |  | `cast(NFeActive.nfnum9 as logbr_nfnum9 preserving type)` | `CHAR(9)` | Nine-Digit Number |
| `BR_NFeRandomNumber` |  | |  | `cast(ltrim(NFeActive.docnum9, '0') as logbr_docnum9 preserving type)` | `CHAR(9)` | Random Number |
| `BR_NFeCheckDigit` |  | |  | `cast(NFeActive.cdv as logbr_checkdigit preserving type)` | `CHAR(1)` | Check Digit |
| `BR_NFAuthznProtocolNumber` |  | |  | `authcod` | `CHAR(15)` | Protocol Number |
| `BR_NFAuthznProtocolNumber16` |  | |  | `authcod16` | `CHAR(16)` | Protocol Number |
| `BR_NFActionRequestedCode` |  | |  | `action_requ` | `CHAR(1)` | Required Process Step |
| `BR_NFEnvironmentType` |  | |  | `tpamb` | `CHAR(1)` | Type of Environment (Test or Production) |
| `BR_NFAuthenticationDate` |  | |  | `cast(NFeActive.authdate as logbr_authdate preserving type )` | `DATS(8)` | Processing Date |
| `BR_NFAuthenticationTime` |  | |  | `cast(NFeActive.authtime as logbr_authtime preserving type )` | `TIMS(6)` | Processing Time |
| `IssuingType` |  | |  | `cast(NFeActive.tpemis as logbr_nfe_tpemis preserving type)` | `CHAR(1)` | Issuing Type |
| `_BR_IssuingType` | | ✓ | | | | |
| `_BR_NFeModel` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_IssuingType` | `I_BR_IssuingType` | [0..1] |
| `_BR_NFeModel` | `I_BR_NFModel` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFEACTIVE'
@AbapCatalog.compiler.compareFilter: true
@EndUserText.label: 'Brazil Electronic Nota Fiscal Active'
@VDM.viewType: #BASIC
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.personalData.blocking: #NOT_REQUIRED
@AbapCatalog.preserveKey:true 
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@Metadata.ignorePropagatedAnnotations: true

define view I_BR_NFeActive
  as select from j_1bnfe_active as NFeActive
  association [0..1] to I_BR_IssuingType as _BR_IssuingType on _BR_IssuingType.IssuingType = $projection.IssuingType
  association [0..1] to I_BR_NFModel     as _BR_NFeModel on _BR_NFeModel.BR_NFModel = $projection.BR_NFeModel
{
  key NFeActive.docnum as BR_NotaFiscal,
  NFeActive.docsta as BR_NFeDocumentStatus,  
  NFeActive.cancel as BR_NFIsCanceled,  
  NFeActive.regio as Region,  
  cast(NFeActive.nfyear as logbr_year preserving type) as BR_NFeIssueYear,
  NFeActive.nfmonth as BR_NFeIssueMonth,
  NFeActive.stcd1 as BR_NFeAccessKeyCNPJOrCPF,
  cast(NFeActive.model as logbr_model preserving type) as BR_NFeModel,
  cast(NFeActive.serie as logbr_nf_series preserving type)  as BR_NFeSeries, 
  cast(NFeActive.nfnum9 as logbr_nfnum9 preserving type) as BR_NFeNumber,
  cast(ltrim(NFeActive.docnum9, '0') as logbr_docnum9 preserving type) as BR_NFeRandomNumber,
  cast(NFeActive.cdv as logbr_checkdigit preserving type) as BR_NFeCheckDigit,
  NFeActive.authcod as BR_NFAuthznProtocolNumber,
  NFeActive.authcod16 as BR_NFAuthznProtocolNumber16,
  NFeActive.action_requ as BR_NFActionRequestedCode,
  NFeActive.tpamb as BR_NFEnvironmentType,
  cast(NFeActive.authdate as logbr_authdate preserving type ) as BR_NFAuthenticationDate,
  cast(NFeActive.authtime as logbr_authtime preserving type ) as BR_NFAuthenticationTime,
  cast(NFeActive.tpemis as logbr_nfe_tpemis preserving type) as IssuingType,
  _BR_IssuingType,
  _BR_NFeModel
}
```
