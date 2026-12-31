---
name: I_BR_NFISSUER
description: "BR Nfissuer"
semantic_vi: "View BR Nfissuer hiển thị thông tin về người phát hành của một tài liệu thuế Brazil, có liên quan khi xử lý và xác minh tài liệu thuế ở Brazil."
keywords:
  - "brazilian tax document"
  - "tài liệu thuế brazil"
  - "issuer"
  - "người phát hành"
  - "tax processing"
  - "xử lý thuế"
  - "validation"
  - "xác minh"
  - "sap fi-loc-lo-br"
  - "fi-loc-lo-br"
semantic_en: "The BR Nfissuer view exposes information about the issuer of a Brazilian tax document, which is relevant when processing and validating tax documents in Brazil."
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
# I_BR_NFISSUER

**BR Nfissuer**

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
| `BR_NFIssuedBy` | ✓ | |  | `cast( substring(domvalue_l, 1, 1 ) as logbr_nfissuer preserving type)` | `CHAR(1)` | Nota Fiscal Issued By |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_NFIssuerText` | [0..*] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBRNFISSUER'
@EndUserText.label: 'Brazil Nota Fiscal Issuer'
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.representativeKey: 'BR_NFIssuedBy'
@ObjectModel.compositionRoot: true
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.resultSet.sizeCategory: #XS
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]

define view I_BR_NFIssuer
  as select from dd07l
  association [0..*] to I_BR_NFIssuerText as _Text on $projection.BR_NFIssuedBy = _Text.BR_NFIssuedBy
{
  @ObjectModel.text.association: '_Text'
  key cast( substring(domvalue_l, 1, 1 ) as logbr_nfissuer preserving type) as BR_NFIssuedBy,
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
  _Text
}
where domname  = 'J_1B_FISC_DOC_ISSUER'
  and as4local = 'A'
```
