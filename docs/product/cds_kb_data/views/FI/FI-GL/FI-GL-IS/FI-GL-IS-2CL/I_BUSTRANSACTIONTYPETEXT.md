---
name: I_BUSTRANSACTIONTYPETEXT
description: "Bustransactiontypetext"
semantic_vi: "View I_BUSTRANSACTIONTYPETEXT cung cấp mô tả văn bản cho các loại giao dịch kinh doanh, có thể được sử dụng để hiển thị thông tin chi tiết về giao dịch tài chính trong SAP FI-GL-IS-2CL."
keywords:
  - "business transaction type"
  - "transaction type text"
  - "fi-gl-is-2cl"
  - "financial transaction"
  - "giao dịch kinh doanh"
  - "loại giao dịch"
  - "mô tả văn bản"
  - "sap fi-gl-is-2cl"
semantic_en: "The I_BUSTRANSACTIONTYPETEXT view provides text descriptions for business transaction types, which can be used to display detailed information about financial transactions in SAP FI-GL-IS-2CL."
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
  - text-view
  - text
  - component:FI-GL-IS-2CL
  - lob:Finance
---
# I_BUSTRANSACTIONTYPETEXT

**Bustransactiontypetext**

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
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `BusinessTransactionType` | ✓ | |  | `cast(cbttype as fis_custbttype preserving type )` | `CHAR(4)` | Business Transaction Type |
| `BusinessTransactionTypeName` |  | |  | `cast(txt as fins_custbttype_text preserving type)` | `CHAR(30)` | Business Transaction Type Name |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@ObjectModel.dataCategory: #TEXT //Inserted by VDM CDS Suite Plugin
@ObjectModel.representativeKey: 'BusinessTransactionType'
@EndUserText.label: 'Business Transaction Type - Text'
@Analytics: { dataExtraction.enabled: true }
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IFIBUSTXTYPET'
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK //NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE

@ObjectModel.modelingPattern: #LANGUAGE_DEPENDENT_TEXT
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_DATA_SOURCE, #CDS_MODELING_ASSOCIATION_TARGET, #LANGUAGE_DEPENDENT_TEXT, #EXTRACTION_DATA_SOURCE ]
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@Search.searchable: true
@Metadata.ignorePropagatedAnnotations: true

define view I_BusTransactionTypeText
as
select from finsc_custbttypt
association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  @Semantics.language
  @ObjectModel.foreignKey.association: '_Language' //Inserted by VDM CDS Suite Plugin
  key langu as Language,
  key cast(cbttype as fis_custbttype preserving type )  as BusinessTransactionType,
  @Semantics.text
  @Search.defaultSearchElement:true
  @Search.fuzzinessThreshold:0.8
  @Search.ranking:#LOW  
  cast(txt as fins_custbttype_text preserving type) as BusinessTransactionTypeName,
  _Language
}
```
