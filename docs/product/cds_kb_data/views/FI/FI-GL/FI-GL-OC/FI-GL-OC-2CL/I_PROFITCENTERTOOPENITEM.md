---
name: I_PROFITCENTERTOOPENITEM
description: "Profit CenterTOOPENITEM"
app_component: FI-GL-OC-2CL
software_component: SAPSCORE
release_state: released
dev_ext_status: released
key_user_ext_status: released
extensible_key_user: yes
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
  - profit-center
  - item-level
  - component:FI-GL-OC-2CL
  - lob:Finance
  - bo:ProfitCenter
---
# I_PROFITCENTERTOOPENITEM

**Profit CenterTOOPENITEM**

| Property | Value |
|---|---|
| App Component | `FI-GL-OC-2CL` |
| Software Component | `SAPSCORE` |
| Release State | Released (Level A) |
| Release State (Developer Extensibility) | Released — separate from "Release State" above; see [dev-ext check procedure](https://github.com/StormShynn/cds-kb-data-kit/blob/main/docs/product/cds_kb_data/hook/quy-trinh-check-cds-released-developer-extensibility.md) before `association to`/`select from` this entity in custom ABAP Developer Extensibility CDS views |
| Release State (Key User Extensibility) | Released — can this entity be used as a data source when building a new custom CDS view via the no-code/low-code "Custom CDS Views" app; independent from the Developer Extensibility row above |
| Extensible (Key User Extensibility) | Yes — can custom fields be added directly to THIS entity itself via Key User Extensibility (a different question from "used as a data source" above) |
| Extensible (Developer Extensibility) | No — can custom fields be added directly to THIS entity itself via ABAP Developer Extensibility |
| System Type | S/4HANA Cloud Public Edition |

## Fields

| Field | Key | Association | Via | Source | Type | Description |
|---|---|---|---|---|---|---|
| `SplitOpenItemKey` | ✓ | |  | `open_item_id` | `CHAR(30)` | OrgChange: Open Item ID |
| `ValidityStartDate` | ✓ | |  | `valid_from` | `DATS(8)` | Valid from |
| `ValidityEndDate` |  | |  | `valid_to` | `DATS(8)` | Valid to |
| `ControllingArea` |  | |  | `kokrs` | `CHAR(4)` | Controlling Area |
| `CompanyCode` |  | |  | `bukrs` | `CHAR(4)` | Company Code |
| `ProfitCenterBeforeOrglChange` |  | |  | `prctr_old` | `CHAR(10)` | Old Profit Center |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | New Profit Center |
| `OrganizationalChange` |  | |  | `orgl_change` | `CHAR(10)` | Orgl Change |
| `OrglChangeReassignmentStatus` |  | |  | `reassgmt_status` | `CHAR(4)` | Reassgmt Status |
| `ProfitCenterDerivationSrceType` |  | |  | `prctr_drvtn_source_type` | `CHAR(2)` | Profit Center Derivation Source |
| `AccountingDocument` |  | |  | `cast( belnr as farp_belnr_d preserving type )` | `CHAR(10)` | Journal Entry |
| `FiscalYear` |  | |  | `cast( gjahr as fis_gjahr_no_conv preserving type )` | `NUMC(4)` | Fiscal Year |
| `AccountingDocumentItem` |  | |  | `buzei` | `NUMC(3)` | Number of Line Item Within Accounting Document |
| `SplitInformationSequenceNumber` |  | |  | `spl_no` | `NUMC(6)` | Sequence Number of Splitting Information |
| `_OrglChgReassignmentStatus` | | ✓ | | | | |
| `_ProfitCtrDerivationSrceType` | | ✓ | | | | |
| `_OrglChange` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_ControllingArea` | | ✓ | | | | |
| `_ProfitCtr` | | ✓ | | | | |
| `_ProfitCenterBeforeOrglChange` | | ✓ | | | | |
| `_FiscalYear` | | ✓ | | | | |
| `_JournalEntry` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_OrglChgReassignmentStatus` | `I_OrglChangeReassignmentStatus` | [1] |
| `_ProfitCtrDerivationSrceType` | `I_ProfitCtrDerivationSrceType` | [0..1] |
| `_OrglChange` | `I_OrganizationalChange` | [0..1] |
| `_CompanyCode` | `I_CompanyCode` | [0..1] |
| `_ControllingArea` | `I_ControllingArea` | [1] |
| `_ProfitCtr` | `I_ProfitCenter` | [0..1] |
| `_ProfitCenterBeforeOrglChange` | `I_ProfitCenter` | [0..1] |
| `_FiscalYear` | `I_FiscalYearForCompanyCode` | [0..1] |
| `_JournalEntry` | `I_JournalEntry` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IFINOCRTOI'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@EndUserText.label: 'Assgmt of PrftCtr to Open Item'
@VDM.viewType: #BASIC
@Analytics: {
  dataCategory: #DIMENSION
}
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.representativeKey: 'SplitOpenItemKey'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.usageType: {
  dataClass: #TRANSACTIONAL,
  serviceQuality: #C,
  sizeCategory: #L
}
@Analytics.internalName:#LOCAL

@ObjectModel:{
  supportedCapabilities: [ #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ],
  modelingPattern:  #ANALYTICAL_DIMENSION 
}
@Metadata.allowExtensions:true

define view I_ProfitCenterToOpenItem
  as select from finoc_rt_oi
  association [1]    to I_OrglChangeReassignmentStatus as _OrglChgReassignmentStatus    on  $projection.OrglChangeReassignmentStatus = _OrglChgReassignmentStatus.OrglChangeReassignmentStatus
  association [0..1] to I_ProfitCtrDerivationSrceType  as _ProfitCtrDerivationSrceType  on  $projection.ProfitCenterDerivationSrceType = _ProfitCtrDerivationSrceType.ProfitCenterDerivationSrceType
  association [0..1] to I_OrganizationalChange         as _OrglChange                   on  $projection.OrganizationalChange = _OrglChange.OrganizationalChange
  association [0..1] to I_CompanyCode                  as _CompanyCode                  on  $projection.CompanyCode = _CompanyCode.CompanyCode
  association [1]    to I_ControllingArea              as _ControllingArea              on  $projection.ControllingArea = _ControllingArea.ControllingArea
  association [0..1] to I_ProfitCenter                 as _ProfitCtr                    on  $projection.ControllingArea   =  _ProfitCtr.ControllingArea
                                                                                        and $projection.ProfitCenter      =  _ProfitCtr.ProfitCenter
                                                                                        and $projection.ValidityStartDate >= _ProfitCtr.ValidityStartDate
                                                                                        and $projection.ValidityStartDate <= _ProfitCtr.ValidityEndDate
  association [0..1] to I_ProfitCenter                 as _ProfitCenterBeforeOrglChange on  $projection.ControllingArea              =  _ProfitCenterBeforeOrglChange.ControllingArea
                                                                                        and $projection.ProfitCenterBeforeOrglChange =  _ProfitCenterBeforeOrglChange.ProfitCenter
                                                                                        and $projection.ValidityStartDate            >= _ProfitCenterBeforeOrglChange.ValidityStartDate
                                                                                        and $projection.ValidityStartDate            <= _ProfitCenterBeforeOrglChange.ValidityEndDate
  association [0..1] to I_FiscalYearForCompanyCode     as _FiscalYear                   on  $projection.FiscalYear  = _FiscalYear.FiscalYear
                                                                                        and $projection.CompanyCode = _FiscalYear.CompanyCode
  association [0..1] to I_JournalEntry                 as _JournalEntry                 on  $projection.CompanyCode        = _JournalEntry.CompanyCode
                                                                                        and $projection.FiscalYear         = _JournalEntry.FiscalYear
                                                                                        and $projection.AccountingDocument = _JournalEntry.AccountingDocument
{
  key    open_item_id                                       as SplitOpenItemKey,
         @Semantics.businessDate.from:true
  key    valid_from                                         as ValidityStartDate,
         @Semantics.businessDate.to:true
         valid_to                                           as ValidityEndDate,
         kokrs                                              as ControllingArea,
         @ObjectModel.foreignKey.association: '_CompanyCode'
         bukrs                                              as CompanyCode,
         prctr_old                                          as ProfitCenterBeforeOrglChange,
         prctr                                              as ProfitCenter,
         orgl_change                                        as OrganizationalChange,
         reassgmt_status                                    as OrglChangeReassignmentStatus,
         prctr_drvtn_source_type                            as ProfitCenterDerivationSrceType,
         @ObjectModel.foreignKey.association: '_JournalEntry'
         cast( belnr as farp_belnr_d preserving type )      as AccountingDocument,
         @ObjectModel.foreignKey.association: '_FiscalYear'
         cast( gjahr as fis_gjahr_no_conv preserving type ) as FiscalYear,
         buzei                                              as AccountingDocumentItem,
         spl_no                                             as SplitInformationSequenceNumber,
         _OrglChgReassignmentStatus,
         _ProfitCtrDerivationSrceType,
         _OrglChange,
         _CompanyCode,
         _ControllingArea,
         _ProfitCtr,
         _ProfitCenterBeforeOrglChange,
         _JournalEntry,
         _FiscalYear
}
```
