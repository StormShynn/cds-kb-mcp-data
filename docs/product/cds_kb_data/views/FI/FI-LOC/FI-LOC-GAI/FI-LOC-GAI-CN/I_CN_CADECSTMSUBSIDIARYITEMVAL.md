---
name: I_CN_CADECSTMSUBSIDIARYITEMVAL
description: "CN Cadecstmsubsidiaryitemval"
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
  - item-level
  - component:FI-LOC-GAI-CN
  - lob:Finance
---
# I_CN_CADECSTMSUBSIDIARYITEMVAL

**CN Cadecstmsubsidiaryitemval**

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
| `CN_CADEArchive` | ✓ | |  | `cade_archive_code` | `CHAR(60)` | Subsidiary Item Code for CADE |
| `CN_CADEArchiveVal` | ✓ | |  | `cade_archive_value_code` | `CHAR(60)` | Subsidiary Item Value Code for CADE |
| `CN_CADEArchiveValName` |  | |  | `cade_archive_value_name` | `CHAR(200)` | Subsidiary Item Value Name for CADE |
| `CN_CADEArchiveValDesc` |  | |  | `cade_archive_value_desc` | `CHAR(1000)` | Subsidiary Item Value Description for CADE |
| `CN_CADEArchiveValUprNode` |  | |  | `cade_archive_value_upper_node` | `CHAR(60)` | Subsidiary Item Value Upper Node for CADE |
| `CN_CADEArchiveValLvl` |  | |  | `cade_archive_value_level` | `CHAR(2)` | Subsidiary Item Value Level for CADE |

## Source Code

```abap
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.preserveKey: true
@AbapCatalog.sqlViewName: 'ICADECSTMSUBITMV'
@VDM.viewType: #BASIC
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass:  #CUSTOMIZING
@ObjectModel.usageType.serviceQuality: #B
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'CN Custmzd Subsdry Items Value for CADE'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
define view I_CN_CADECstmSubsidiaryItemVal 

  as select from cade_custsubval
{
  key bukrs                         as CompanyCode,
  key cade_natl_std_rel_ver         as CN_CADENatlStdRelVersion,
  key cade_archive_code             as CN_CADEArchive,
  key cade_archive_value_code       as CN_CADEArchiveVal,
      cade_archive_value_name       as CN_CADEArchiveValName,
      cade_archive_value_desc       as CN_CADEArchiveValDesc,
      cade_archive_value_upper_node as CN_CADEArchiveValUprNode,
      cade_archive_value_level      as CN_CADEArchiveValLvl


}
```
