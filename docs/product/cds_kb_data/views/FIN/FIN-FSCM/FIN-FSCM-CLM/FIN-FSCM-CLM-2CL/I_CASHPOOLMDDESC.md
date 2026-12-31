---
name: I_CASHPOOLMDDESC
description: "Cashpoolmddesc"
app_component: FIN-FSCM-CLM-2CL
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
  - FIN
  - FIN-FSCM
  - FIN-FSCM-CLM
  - interface-view
  - component:FIN-FSCM-CLM-2CL
  - lob:Other
---
# I_CASHPOOLMDDESC

**Cashpoolmddesc**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-CLM-2CL` |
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
| `CashPoolName` | ✓ | |  | `pool_name` | `CHAR(10)` | Cash Pool Name |
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `CashPoolDesc` |  | |  | `pool_desc` | `CHAR(50)` | Cash Pool Description |
| `CashPoolRefTxt` |  | |  | `ref_text` | `CHAR(255)` | Reference Text |
| `LocalLastChangeDateTime` |  | |  | `local_last_changed_at` | `DEC(15)` | Change Timestamp |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICPLMDDESC'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'Cash Pool Master Data Description'
@VDM.viewType: #BASIC
@ObjectModel.dataCategory: #TEXT
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #MASTER
@ObjectModel.usageType.serviceQuality: #X
@ObjectModel.representativeKey: 'CashPoolName'
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]  
define view I_CashPoolMDDesc
  as select from fclm_cpl_txt
association [0..1] to I_Language as _Language on $projection.Language = _Language.Language
{
  key pool_name    as CashPoolName,
      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key langu        as Language,
      @Semantics.text: true
      pool_desc    as CashPoolDesc,
      @Semantics.text: true
      ref_text     as CashPoolRefTxt,
      local_last_changed_at as  LocalLastChangeDateTime,
      _Language
}
```
