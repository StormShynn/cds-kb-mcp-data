---
name: I_PRFTCTRDRVTNSRCETYPEVH
description: "Prftctrdrvtnsrcetypevh"
app_component: FI-GL-OC-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: not_released
extensible_key_user: no
extensible_dev_ext: no
atc_state: released
clean_core_level: A
system_type: public_cloud
source_available: true
tags:
  - FI
  - FI-GL
  - FI-GL-OC
  - interface-view
  - value-help
  - component:FI-GL-OC-2CL
  - lob:Finance
---
# I_PRFTCTRDRVTNSRCETYPEVH

**Prftctrdrvtnsrcetypevh**

| Property | Value |
|---|---|
| App Component | `FI-GL-OC-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Not Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | No — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `ProfitCenterDerivationSrceType` | ✓ | |  |  | `CHAR(2)` | Profit Center Derivation Source |
| `ProfitCenterDrvtnSrceTypeName` | ✓ | |  | `case when _Text[1:Language=$session.system_language].ProfitCenterDrvtnSrceTypeName is null then _Text[1:Language='E'].ProfitCenterDrvtnSrceTypeName else _Text[1:Language=$session.system_language].ProfitCenterDrvtnSrceTypeName end` | `CHAR(60)` | Short Text for Fixed Values |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IFINOCRGLTWBSDST'
@EndUserText.label: 'ProfitCtrDerivationSrceType'
@AbapCatalog.compiler.compareFilter: true
@VDM.viewType: #COMPOSITE
@ObjectModel.dataCategory: #VALUE_HELP
@ObjectModel.representativeKey: 'ProfitCenterDerivationSrceType'
@ObjectModel.usageType: {
  dataClass: #MASTER,
  serviceQuality: #B,
  sizeCategory: #S
}
@ObjectModel.supportedCapabilities: [#VALUE_HELP_PROVIDER, #SEARCHABLE_ENTITY]
@ObjectModel.resultSet.sizeCategory:      #XS

@AccessControl.authorizationCheck: #NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
//@Search.searchable: true
@Metadata.ignorePropagatedAnnotations: true
@AbapCatalog.preserveKey:true
@Consumption.ranked: true

define view I_PrftCtrDrvtnSrceTypeVH
  as select from I_ProfitCtrDerivationSrceType
{
       @UI.textArrangement: #TEXT_ONLY
       @ObjectModel.text.element:    ['ProfitCenterDrvtnSrceTypeName']

  key  ProfitCenterDerivationSrceType,
       @Semantics.text:true
       //      @Search.defaultSearchElement: true
       //      @Search.fuzzinessThreshold: 0.8
       //      @Search.ranking: #HIGH
  key  case when _Text[1:Language=$session.system_language].ProfitCenterDrvtnSrceTypeName is null
          then  _Text[1:Language='E'].ProfitCenterDrvtnSrceTypeName
          else  _Text[1:Language=$session.system_language].ProfitCenterDrvtnSrceTypeName
   end as ProfitCenterDrvtnSrceTypeName
}
```
