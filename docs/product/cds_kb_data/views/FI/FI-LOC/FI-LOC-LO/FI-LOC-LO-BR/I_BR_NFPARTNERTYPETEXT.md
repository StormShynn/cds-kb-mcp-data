---
name: I_BR_NFPARTNERTYPETEXT
description: "BR Nfpartnertypetext"
semantic_vi: "View BR Nfpartnertypetext cung cấp mô tả văn bản của loại đối tác kinh doanh trong một cách độc lập ngôn ngữ, có ích cho việc hiển thị thông tin loại đối tác trong nhiều ngôn ngữ."
keywords:
  - "business partner"
  - "đối tác kinh doanh"
  - "partner type"
  - "loại đối tác"
  - "text view"
  - "view text"
  - "language independent"
  - "tự do ngôn ngữ"
  - "sap fi-loc-lo-br"
  - "finance"
semantic_en: "The BR Nfpartnertypetext view provides text descriptions of business partner types in a language-independent manner, useful for displaying partner type information in various languages."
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
  - text
  - partner
  - component:FI-LOC-LO-BR
  - lob:Finance
---
# I_BR_NFPARTNERTYPETEXT

**BR Nfpartnertypetext**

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
| `BR_NFPartnerType` | ✓ | |  | `cast ( substring( domvalue_l, 1, 1 ) as logbr_nfpartnertype preserving type )` | `CHAR(1)` | Type |
| `BR_NFPartnerTypeDesc` |  | |  | `cast(ddtext as logbr_nfpartnertypedescription preserving type )` | `CHAR(60)` | Partner Type Description |
| `_BR_NFPartnerType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BR_NFPartnerType` | `I_BR_NFPartnerType` | [1..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Brazil Nota Fiscal Partner Type - Text'
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRNFPARTTYPET'
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.representativeKey: 'BR_NFPartnerType'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@AbapCatalog.preserveKey:true 
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true

/*+[hideWarning] { "IDS" : [ "KEY_CHECK", "CALCULATED_FIELD_CHECK" ]  } */
define view I_BR_NFPartnerTypeText as select from dd07t
  association [1..1] to I_BR_NFPartnerType as _BR_NFPartnerType on $projection.BR_NFPartnerType = _BR_NFPartnerType.BR_NFPartnerType
  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  @Semantics.language
  key cast( ddlanguage as spras preserving type ) as Language,
  @ObjectModel.foreignKey.association: '_BR_NFPartnerType'
  key cast ( substring( domvalue_l, 1, 1 ) as logbr_nfpartnertype preserving type ) as BR_NFPartnerType,  
  @Semantics.text
  cast(ddtext as logbr_nfpartnertypedescription preserving type ) as BR_NFPartnerTypeDesc,
  @ObjectModel.association.type: [#TO_COMPOSITION_PARENT, #TO_COMPOSITION_ROOT]  
  _BR_NFPartnerType,
  _Language 
}
where domname = 'J_1BPARTYP' 
  and as4local = 'A'
```
