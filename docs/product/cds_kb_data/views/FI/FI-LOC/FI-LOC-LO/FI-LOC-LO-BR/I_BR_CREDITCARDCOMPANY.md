---
name: I_BR_CREDITCARDCOMPANY
description: "BR Creditcardcompany"
semantic_vi: "View I_BR_CREDITCARDCOMPANY CDS hiển thị thông tin công ty thẻ tín dụng, có thể được sử dụng khi xử lý các giao dịch tài chính liên quan đến thẻ tín dụng."
keywords:
  - "credit card company"
  - "thông tin công ty thẻ tín dụng"
  - "financial transactions"
  - "giao dịch tài chính"
  - "credit card"
  - "thẻ tín dụng"
  - "sap fi"
  - "fi-loc-lo-br"
semantic_en: "The I_BR_CREDITCARDCOMPANY CDS view exposes credit card company information, which can be used when processing financial transactions involving credit cards."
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
  - credit
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_CREDITCARDCOMPANY

**BR Creditcardcompany**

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
| `CreditCardBrand` | ✓ | |  | `cast (t_band as logbr_tband preserving type )` | `CHAR(2)` | Credit Card Company |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_CreditCardCompanyText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Brazil Credit Card Company Name'
@AbapCatalog.sqlViewName: 'IBRTBAND'
@VDM.viewType: #BASIC
@ObjectModel.representativeKey: 'CreditCardBrand'
@AccessControl.authorizationCheck: #MANDATORY
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.compositionRoot: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE, #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET]
@ObjectModel.modelingPattern: #ANALYTICAL_DIMENSION
@Analytics.dataCategory: #DIMENSION 
@AbapCatalog.preserveKey:true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true
@Metadata.allowExtensions:true

define view I_BR_CreditCardCompany as select from j_1bband
  association [0..*] to I_BR_CreditCardCompanyText as _Text on $projection.CreditCardBrand = _Text.CreditCardBrand
{
  @ObjectModel.text.association: '_Text'
  key cast (t_band as logbr_tband preserving type ) as CreditCardBrand,
  @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
  _Text
}
```
