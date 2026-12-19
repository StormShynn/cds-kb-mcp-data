---
name: I_CN_CADEJOURNALENTRYDOCTYPE
description: "CN CADEJournal EntryDOCTYPE"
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
  - journal-entry
  - component:FI-LOC-GAI-CN
  - lob:Finance
  - bo:JournalEntry
---
# I_CN_CADEJOURNALENTRYDOCTYPE

**CN CADEJournal EntryDOCTYPE**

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
| `CN_CADEDocumentTypeUsage` | ✓ | |  | `cade_jrnl_entr_type_ind` | `CHAR(2)` | Journal Entry Type Indicator for CADE |
| `CN_CADEDocumentListType` | ✓ | |  | `cade_jrnl_entr_type_code` | `CHAR(60)` | Journal Entry Type Code for CADE |
| `CN_CADEDocumentListTypeName` |  | |  | `cade_jrnl_entr_type_desc` | `CHAR(60)` | Journal Entry Type Description for CADE |
| `AccountingDocumentTypeName` |  | |  | `cade_jrnl_entr_type_s_desc` | `CHAR(20)` | Journal Entry Type Short Description for CADE |
| `IsDefaultValue` |  | |  | `is_default` | `CHAR(1)` | Checkbox |

## Source Code

```abap
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AbapCatalog.preserveKey: true
@AbapCatalog.sqlViewName: 'ICADEJRNLENTRTYP'
@VDM.viewType: #BASIC
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.usageType.sizeCategory: #L
@ObjectModel.usageType.dataClass:  #CUSTOMIZING
@ObjectModel.usageType.serviceQuality: #A
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'CN Journal Entry Document Type for CADE'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]
define view I_CN_CADEJournalEntryDocType

  as select from cade_jrnltype
{
  key bukrs                      as CompanyCode,
  key cade_natl_std_rel_ver      as CN_CADENatlStdRelVersion,
  key cade_jrnl_entr_type_ind    as CN_CADEDocumentTypeUsage,
  key cade_jrnl_entr_type_code   as CN_CADEDocumentListType,
      cade_jrnl_entr_type_desc   as CN_CADEDocumentListTypeName,
      cade_jrnl_entr_type_s_desc as AccountingDocumentTypeName,
      is_default                 as IsDefaultValue
}
```
