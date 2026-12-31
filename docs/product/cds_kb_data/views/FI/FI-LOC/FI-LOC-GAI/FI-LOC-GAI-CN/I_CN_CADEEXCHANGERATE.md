---
name: I_CN_CADEEXCHANGERATE
description: "CN CADEExchange Rate"
app_component: FI-LOC-GAI-CN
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
  - FI-LOC-GAI
  - interface-view
  - exchange-rate
  - component:FI-LOC-GAI-CN
  - lob:Finance
---
# I_CN_CADEEXCHANGERATE

**CN CADEExchange Rate**

| Property | Value |
|---|---|
| App Component | `FI-LOC-GAI-CN` |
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
| `CompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `CN_CADENatlStdRelVersion` | ✓ | |  | `cade_natl_std_rel_ver` | `CHAR(10)` | National Standard Release Version for CADE |
| `ExchangeRateType` | ✓ | |  | `kurst` | `CHAR(4)` | Exchange Rate Type |
| `CN_CADEExchangeRateTypeName` |  | |  | `cade_er_desc` | `CHAR(60)` | Exchange Rate Type Name for CADE |
| `ExchangeRateTypeName` |  | | `_Text` | `curvw` | `CHAR(40)` | Exchange rate type usage |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `tcurw` | [0..1] |

## Source Code

```abap
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.preserveKey: true
@AbapCatalog.sqlViewName: 'ICADEEXCHRATE'
@VDM.viewType: #BASIC
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass:  #CUSTOMIZING
@ObjectModel.usageType.serviceQuality: #A
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'CN Exchange Rate for CADE'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]

define view I_CN_CADEExchangeRate
  as select from cade_exchrate as ExchangeRate
  association [0..1] to tcurw as _Text on ExchangeRate.kurst = _Text.kurst
                                and _Text.spras = $session.system_language
{
  key ExchangeRate.bukrs                 as CompanyCode,
  key ExchangeRate.cade_natl_std_rel_ver as CN_CADENatlStdRelVersion,
  key ExchangeRate.kurst                 as ExchangeRateType,
      ExchangeRate.cade_er_desc          as CN_CADEExchangeRateTypeName,
      _Text.curvw                         as ExchangeRateTypeName
}
```
