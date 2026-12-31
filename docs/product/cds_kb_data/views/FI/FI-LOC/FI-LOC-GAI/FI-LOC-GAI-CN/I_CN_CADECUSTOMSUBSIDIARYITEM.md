---
name: I_CN_CADECUSTOMSUBSIDIARYITEM
description: "CN Cadecustomsubsidiaryitem"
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
  - customs
  - item-level
  - component:FI-LOC-GAI-CN
  - lob:Finance
---
# I_CN_CADECUSTOMSUBSIDIARYITEM

**CN Cadecustomsubsidiaryitem**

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
| `CN_CADEArchiveDesc` |  | |  | `cade_archive_desc` | `CHAR(1000)` | Subsidiary Item Description for CADE |
| `CN_CADEArchiveHasHier` |  | |  | `cast ( cade_archive_hierarchy as abap_boolean )` | `CHAR(1)` | Truth Value: True/False |
| `CN_CADEArchiveCodeRule` |  | |  | `cade_archive_num_rule` | `CHAR(200)` | Subsidiary Item Numbering Rule for CADE |
| `CN_CADESubsidiaryItemSqncValue` |  | |  | `cade_archive_sqnc_nmbr` | `CHAR(60)` | Subsidiary Item Sequence Number for CADE |

## Source Code

```abap
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.preserveKey: true
@AbapCatalog.sqlViewName: 'ICADECSTMSUBITM'
@VDM.viewType: #BASIC
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.usageType.sizeCategory: #S
@ObjectModel.usageType.dataClass:  #CUSTOMIZING
@ObjectModel.usageType.serviceQuality: #A
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'CN Customized Subsidiary Items for CADE'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
define view I_CN_CADECustomSubsidiaryItem 

  as select from cade_custsubitm
{
  key bukrs                  as CompanyCode,
  key cade_natl_std_rel_ver  as CN_CADENatlStdRelVersion,
  key cade_archive_code      as CN_CADEArchive,
      cade_archive_desc      as CN_CADEArchiveDesc,
      cast ( cade_archive_hierarchy as abap_boolean  ) as CN_CADEArchiveHasHier,
      cade_archive_num_rule  as CN_CADEArchiveCodeRule,
      cade_archive_sqnc_nmbr as CN_CADESubsidiaryItemSqncValue


}
```
