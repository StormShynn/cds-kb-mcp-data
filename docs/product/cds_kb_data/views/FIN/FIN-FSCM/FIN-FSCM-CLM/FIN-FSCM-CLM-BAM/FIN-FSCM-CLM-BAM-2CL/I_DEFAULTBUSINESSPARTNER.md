---
name: I_DEFAULTBUSINESSPARTNER
description: "DEFAULTBusiness Partner"
app_component: FIN-FSCM-CLM-BAM-2CL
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
  - FIN
  - FIN-FSCM
  - FIN-FSCM-CLM
  - interface-view
  - business-partner
  - partner
  - component:FIN-FSCM-CLM-BAM-2CL
  - lob:Other
  - bo:BusinessPartner
---
# I_DEFAULTBUSINESSPARTNER

**DEFAULTBusiness Partner**

| Property | Value |
|---|---|
| App Component | `FIN-FSCM-CLM-BAM-2CL` |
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
| `BankCountry` | ✓ | |  | `banks` | `CHAR(3)` | Bank Country/Region Key |
| `BankInternalID` | ✓ | |  | `bankl` | `CHAR(15)` | Bank Keys |
| `BusinessPartnerNumber` | ✓ | |  | `partner` | `CHAR(10)` | Business Partner Number |
| `ValidTo` | ✓ | |  | `valid_to` | `DATS(8)` | Valid To |
| `ValidFrom` |  | |  | `valid_from` | `DATS(8)` | Valid From |
| `CreatedByUser` |  | |  | `created_by` | `CHAR(12)` | Created By |
| `CreationDate` |  | |  | `created_at_dat` | `DATS(8)` | Created On |
| `CreationTime` |  | |  | `created_at_tim` | `TIMS(6)` | Created At |
| `LastChangedByUser` |  | |  | `last_changed_by` | `CHAR(12)` | Changed By |
| `LastChangeDate` |  | |  | `last_changed_at_dat` | `DATS(8)` | Changed On |
| `LastChangeTime` |  | |  | `last_changed_at_tim` | `TIMS(6)` | Last Changed Time |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IDEFAULTABLEBP'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@VDM.viewType: #BASIC
@ObjectModel.usageType.dataClass: #MASTER
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.serviceQuality:#C
@AccessControl.personalData.blocking: #REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'Bank Netting Business Partner'
@Metadata.ignorePropagatedAnnotations:true
@ObjectModel.supportedCapabilities: [#CDS_MODELING_DATA_SOURCE]
define view I_DefaultBusinessPartner
  as select from fclm_bnka_bp_fs     as DefaultableBp 
 {
  key DefaultableBp.banks             as BankCountry,
  key DefaultableBp.bankl             as BankInternalID,
  key DefaultableBp.partner           as BusinessPartnerNumber,
  key DefaultableBp.valid_to          as ValidTo, 
  DefaultableBp.valid_from            as ValidFrom, 
  DefaultableBp.created_by            as CreatedByUser,
  DefaultableBp.created_at_dat        as CreationDate,
  DefaultableBp.created_at_tim        as CreationTime,
  DefaultableBp.last_changed_by       as LastChangedByUser,
  DefaultableBp.last_changed_at_dat   as LastChangeDate,
  DefaultableBp.last_changed_at_tim   as LastChangeTime
  }
```
