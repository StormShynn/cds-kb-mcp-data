---
name: I_RU_ASSETDEPRECIATIONGROUPT
description: "RU Assetdepreciationgroupt"
app_component: FI-LOC-AA-RU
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
  - FI-LOC-AA
  - interface-view
  - component:FI-LOC-AA-RU
  - lob:Finance
  - bo:Asset
---
# I_RU_ASSETDEPRECIATIONGROUPT

**RU Assetdepreciationgroupt**

| Property | Value |
|---|---|
| App Component | `FI-LOC-AA-RU` |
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
| `Country` | ✓ | |  | `land1` | `CHAR(3)` | Country/Region Key |
| `RU_AssetOKOF` | ✓ | |  | `okof` | `CHAR(16)` | OKOF Code |
| `RU_AssetDepreciationGroup` | ✓ | |  | `depr_group` | `CHAR(4)` | Depreciation Group |
| `Language` | ✓ | |  | `sprsl` | `LANG(1)` | Language Key |
| `RU_AssetDepreciationGroupDesc` |  | |  | `description` | `CHAR(255)` | Comment for the OKOF Code/Depreciation Group Combination |
| `_Country` | | ✓ | | | | |
| `_RU_AssetOKOF` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Country` | `I_Country` | [0..1] |
| `_RU_AssetOKOF` | `I_RU_AssetOKOF` | [1..1] |
| `_CompanyCode` | `I_CompanyCode` | [0..*] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Russia Asset Depreciation Group - Text'
@VDM.viewType: #BASIC
@AbapCatalog.sqlViewName: 'IRUASSETDEPRGRT'
@AbapCatalog.compiler.compareFilter: true
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: false
@ObjectModel.dataCategory: #TEXT
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass: #CUSTOMIZING
@ObjectModel.representativeKey: 'RU_AssetDepreciationGroup'
@ObjectModel.supportedCapabilities: [#CDS_MODELING_DATA_SOURCE]
@Metadata.ignorePropagatedAnnotations: true
@Search.searchable: true
define view I_RU_AssetDepreciationGroupT
  as select from j_3rokof16_dgrt

  association [0..1] to I_Country                    as _Country      on  $projection.Country = _Country.Country

  association [1..1] to I_RU_AssetOKOF               as _RU_AssetOKOF on  $projection.RU_AssetOKOF = _RU_AssetOKOF.RU_AssetOKOF
                                                                      and $projection.Country      = _RU_AssetOKOF.Country

  association [0..*] to I_CompanyCode as _CompanyCode on $projection.Country = _CompanyCode.Country

  association [0..1] to I_Language    as _Language    on $projection.Language = _Language.Language

{
      @ObjectModel.foreignKey.association: '_Country'
  key land1                                                 as Country,
      @ObjectModel.foreignKey.association: '_RU_AssetOKOF'
  key okof                                                  as RU_AssetOKOF,
  key depr_group                                            as RU_AssetDepreciationGroup,
      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
  key sprsl                                                 as Language,
      @Semantics.text
      @Search: { defaultSearchElement: true, fuzzinessThreshold: 0.8 }
      description                                           as RU_AssetDepreciationGroupDesc,

      _Country,
      _RU_AssetOKOF,
      _CompanyCode,
      _Language
}
```
