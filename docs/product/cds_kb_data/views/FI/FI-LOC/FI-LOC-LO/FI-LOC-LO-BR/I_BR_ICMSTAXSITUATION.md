---
name: I_BR_ICMSTAXSITUATION
description: "BR Icmstaxsituation"
semantic_vi: "View I_BR_ICMSTAXSITUATION cung cấp thông tin về tình huống thuế cho các giao dịch kinh doanh quốc tế. Nó được sử dụng để truy cập và quản lý dữ liệu thuế cho các giao dịch xuyên biên giới."
keywords:
  - "tax situation"
  - "tình huống thuế"
  - "international business transaction"
  - "giao dịch kinh doanh quốc tế"
  - "cross-border transaction"
  - "giao dịch xuyên biên giới"
  - "sap fi"
  - "fi-loc-lo-br"
  - "lob finance"
semantic_en: "The I_BR_ICMSTAXSITUATION view provides information about tax situations for international business transactions. It is used to access and manage tax data for cross-border transactions."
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
# I_BR_ICMSTAXSITUATION

**BR Icmstaxsituation**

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
| `BR_ICMSTaxSituation` | ✓ | |  | `cast(case substring( domvalue_l, 1, 1 ) when 'A' then '41' when 'B' then '51' else concat(substring( domvalue_l, 1, 1 ), '0') end as logbr_taxsit)` | `CHAR(2)` | ICMS Tax Situation |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_BR_ICMSTaxSituationText` | [0..*] |

## Source Code

```abap
@EndUserText.label: 'Brazil ICMS Tax Situation'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IBRICMSTAXSIT'
@ObjectModel.representativeKey: 'BR_ICMSTaxSituation'
@ObjectModel.compositionRoot: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE]
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@AbapCatalog.compiler.compareFilter: true
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType.dataClass: #META
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.serviceQuality: #A
@AbapCatalog.preserveKey:true

define view I_BR_ICMSTaxSituation
  as select from dd07l
  association [0..*] to I_BR_ICMSTaxSituationText as _Text on $projection.BR_ICMSTaxSituation = _Text.BR_ICMSTaxSituation
{
      @ObjectModel.text.association: '_Text'
  key cast(case substring( domvalue_l, 1, 1 )
    when 'A' then '41'
    when 'B' then '51'
    else concat(substring( domvalue_l, 1, 1 ), '0')
  end as logbr_taxsit) as BR_ICMSTaxSituation,
      //cast( substring( domvalue_l, 1, 1 ) as logbr_taxsit preserving type ) as BR_ICMSTaxSituation,
      @ObjectModel.association.type: [#TO_COMPOSITION_CHILD]
      _Text
}
where
      domname  = 'J_1BTAXSIT'
  and as4local = 'A'
```
