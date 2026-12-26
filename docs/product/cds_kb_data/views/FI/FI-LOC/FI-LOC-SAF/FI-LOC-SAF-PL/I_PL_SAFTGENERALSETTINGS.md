---
name: I_PL_SAFTGENERALSETTINGS
description: "PL Saftgeneralsettings"
app_component: FI-LOC-SAF-PL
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
  - FI-LOC-SAF
  - interface-view
  - component:FI-LOC-SAF-PL
  - lob:Finance
---
# I_PL_SAFTGENERALSETTINGS

**PL Saftgeneralsettings**

| Property | Value |
|---|---|
| App Component | `FI-LOC-SAF-PL` |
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
| `ValidityEndDate` | ✓ | |  | `endda` | `DATS(8)` | End Date |
| `ValidityStartDate` |  | |  | `begda` | `DATS(8)` | Start Date |
| `PL_SAFTAccountSelectCriterion` |  | |  | `main_alt_acct` | `CHAR(1)` | SAF-T PL : Show Main Acccount account or Alternate account |
| `PL_SAFTAccountingViewType` |  | |  | `fi_view` | `CHAR(1)` | SAF-T PL : FI View |
| `EmailAddress` |  | |  | `cast(file_email as abap.char(241))` | `CHAR(241)` |  |
| `PL_OfficialEntityRegistration` |  | |  | `regon` | `NUMC(14)` | Company Tax Number for Poland (REGON) |
| `PL_CompanyDistrictName` |  | |  | `district` | `CHAR(40)` | District for Poland |
| `PL_CompanySubDistrictName` |  | |  | `sub_district` | `CHAR(40)` | Sub District for Poland |
| `PL_TaxOfficeCode` |  | |  | `tax_office` | `CHAR(4)` | SAF-T PL : Tax Office Code |
| `BusinessType` |  | |  | `cast(business_type as abap.char(30))` | `CHAR(30)` |  |
| `PL_EstonianCITIsUsedForSAFT` |  | |  | `cit` | `CHAR(1)` | Estonian CIT |
| `PL_EstonianCITText` |  | |  | `cast(case when cit = 'X' then '1' else ' ' end as abap.char(1))` | `CHAR(1)` |  |
| `PL_IFRSForSAFTIsUsed` |  | |  | `ifrs` | `CHAR(1)` | Entity Uses IFRS |
| `PL_IFRSText` |  | |  | `cast (case when ifrs = 'X' then '1' else ' ' end as abap.char(1))` | `CHAR(1)` |  |

## Source Code

```abap
@AbapCatalog: {
  sqlViewName: 'IPLSAFTGENSET',
  compiler.compareFilter: true,
  preserveKey: true
}
@AccessControl: {
  authorizationCheck: #NOT_REQUIRED,
  personalData.blocking: #NOT_REQUIRED
}
@ObjectModel: {
  usageType: {
    serviceQuality: #A,
    sizeCategory: #S,
    dataClass: #CUSTOMIZING
  },
  supportedCapabilities: [#SQL_DATA_SOURCE,#CDS_MODELING_DATA_SOURCE,#CDS_MODELING_ASSOCIATION_TARGET]
}
@VDM: {
  viewType: #BASIC,
  lifecycle.contract.type:#PUBLIC_LOCAL_API
}
@Metadata.ignorePropagatedAnnotations: true
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'SAFT PL General Settings'
define view I_PL_SAFTGeneralSettings
  as select from snc_pl_bc
{
  key bukrs                                as CompanyCode,
      @Semantics.businessDate.to: true
  key endda                                as ValidityEndDate,
      @Semantics.businessDate.from: true
      begda                                as ValidityStartDate,

      main_alt_acct                        as PL_SAFTAccountSelectCriterion,
      fi_view                              as PL_SAFTAccountingViewType,
      cast(file_email as abap.char(241))   as EmailAddress,
      regon                                as PL_OfficialEntityRegistration,
      district                             as PL_CompanyDistrictName,
      sub_district                         as PL_CompanySubDistrictName,
      tax_office                           as PL_TaxOfficeCode,
      cast(business_type as abap.char(30)) as BusinessType,
      cit                                  as PL_EstonianCITIsUsedForSAFT,
      cast(case
          when cit = 'X'
              then  '1'
          else
               ' '
      end as abap.char(1))                 as PL_EstonianCITText,
      ifrs                                 as PL_IFRSForSAFTIsUsed,
      cast (case
          when ifrs  = 'X'
              then  '1'
          else
               ' '
      end as abap.char(1))                 as PL_IFRSText
}
```
