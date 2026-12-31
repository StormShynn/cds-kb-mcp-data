---
name: I_BR_COLLECTIONPAYMENTFORMTEXT
description: "BR Collectionpaymentformtext"
semantic_vi: "View I_BR_COLLECTIONPAYMENTFORMTEXT cung cấp một bộ sưu tập văn bản hình thức thanh toán trong các ngôn ngữ khác nhau. Nó được sử dụng để lấy văn bản hình thức thanh toán cho một hình thức thanh toán cụ thể và ngôn ngữ."
keywords:
  - "payment form"
  - "collection"
  - "text"
  - "language"
  - "payment form description"
  - "collection payment form text"
  - "fi-loc-lo-br"
  - "finance"
  - "sap cds view"
semantic_en: "The I_BR_COLLECTIONPAYMENTFORMTEXT view provides a collection of payment form texts in different languages. It is used to retrieve payment form descriptions for a specific payment form and language."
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
  - text-view
  - payment
  - text
  - collection
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_COLLECTIONPAYMENTFORMTEXT

**BR Collectionpaymentformtext**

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
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `PaymentForm` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_indpag preserving type )` | `CHAR(1)` | Form |
| `PaymentFormDescription` |  | |  | `cast ( substring ( ddtext, 1, 60 ) as logbr_indpagdesc preserving type )` | `CHAR(60)` | Payment Form |
| `_PaymentForm` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_PaymentForm` | `I_BR_CollectionPaymentForm` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Brazil Payment Form Indicator - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRCOLINDPAGTEXT'
@ObjectModel.representativeKey: 'PaymentForm'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE, #LANGUAGE_DEPENDENT_TEXT]
@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@AbapCatalog.preserveKey:true
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #MANDATORY
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true


define view I_BR_CollectionPaymentFormText as select from dd07t
  association [1..1] to I_BR_CollectionPaymentForm as _PaymentForm on $projection.PaymentForm = _PaymentForm.PaymentForm
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
    @Semantics.language: true
    key cast( ddlanguage as spras preserving type ) as Language,
    @ObjectModel.foreignKey.association: '_PaymentForm'
    key cast ( substring( domvalue_l, 1, 1 ) as logbr_indpag preserving type ) as PaymentForm,
    @Semantics.text: true
    cast ( substring ( ddtext, 1, 60 ) as logbr_indpagdesc preserving type ) as PaymentFormDescription,
    _PaymentForm,
    _Language
}
where domname = 'J_1B_PAY_FORM_IND' 
  and as4local = 'A'
```
