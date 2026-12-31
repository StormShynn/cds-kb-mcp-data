---
name: I_PROFITCENTERTOORDER
description: "Profit CenterTOORDER"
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
  - component:FI-GL-OC-2CL
  - lob:Finance
  - bo:ProfitCenter
---
# I_PROFITCENTERTOORDER

**Profit CenterTOORDER**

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
| `OrderID` | ✓ | |  | `aufnr` | `CHAR(12)` | Order Number |
| `ValidityStartDate` | ✓ | |  | `valid_from` | `DATS(8)` | Valid from |
| `ValidityEndDate` |  | |  | `valid_to` | `DATS(8)` | Valid to |
| `ControllingArea` |  | |  | `kokrs` | `CHAR(4)` | Controlling Area |
| `CompanyCode` |  | |  | `bukrs` | `CHAR(4)` | Company Code |
| `ProfitCenterBeforeOrglChange` |  | |  | `prctr_old` | `CHAR(10)` | Old Profit Center |
| `ProfitCenter` |  | |  | `prctr` | `CHAR(10)` | New Profit Center |
| `OrganizationalChange` |  | |  | `orgl_change` | `CHAR(10)` | Orgl Change |
| `OrglChangeReassignmentStatus` |  | |  | `reassgmt_status` | `CHAR(4)` | Reassgmt Status |
| `ProfitCenterDerivationSrceType` |  | |  | `prctr_drvtn_source_type` | `CHAR(2)` | Profit Center Derivation Source |
| `OrderCategory` |  | |  | `autyp` | `NUMC(2)` | Order Category |
| `SourceProduct` |  | |  | `srce_matnr` | `CHAR(40)` | Source Product |
| `SourcePlant` |  | |  | `srce_werks` | `CHAR(4)` | Source Plant |
| `SourceCostCenter` |  | |  | `srce_kostl` | `CHAR(10)` | Source Cost Center |
| `SourceWBSElementInternalID` |  | |  | `cast( srce_ps_psp_pnr as ps_s4_pspnr preserving type)` | `NUMC(8)` | WBS Element |
| `SourceProjectInternalID` |  | |  | `cast (srce_ps_prj_pnr as ps_s4_proj_pspnr preserving type)` | `NUMC(8)` | Project (internal) |
| `_Order` | | ✓ | | | | |
| `_OrglChgReassignmentStatus` | | ✓ | | | | |
| `_ProfitCtrDerivationSrceType` | | ✓ | | | | |
| `_OrglChange` | | ✓ | | | | |
| `_CompanyCode` | | ✓ | | | | |
| `_ControllingArea` | | ✓ | | | | |
| `_ProfitCtr` | | ✓ | | | | |
| `_ProfitCenterBeforeOrglChange` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Order` | `I_Order` | [1] |
| `_OrglChgReassignmentStatus` | `I_OrglChangeReassignmentStatus` | [1] |
| `_ProfitCtrDerivationSrceType` | `I_ProfitCtrDerivationSrceType` | [0..1] |
| `_OrglChange` | `I_OrganizationalChange` | [0..1] |
| `_CompanyCode` | `I_CompanyCode` | [0..1] |
| `_ControllingArea` | `I_ControllingArea` | [1] |
| `_ProfitCtr` | `I_ProfitCenter` | [0..1] |
| `_ProfitCenterBeforeOrglChange` | `I_ProfitCenter` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IFINOCRTORD'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey: true
@AccessControl.authorizationCheck: #CHECK
@VDM.viewType: #BASIC
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType.dataClass: #TRANSACTIONAL
@ObjectModel.usageType.serviceQuality: #C
@ObjectModel.usageType.sizeCategory: #L
@Metadata.ignorePropagatedAnnotations: true
@EndUserText.label: 'Assgmt of PrftCtr to Order'
/*+[hideWarning] { "IDS" : [ "CARDINALITY_CHECK" ] }*/

@ObjectModel:{
  supportedCapabilities: [ #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET, #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ],
  modelingPattern:  #ANALYTICAL_DIMENSION
}
@Analytics: {
  dataCategory: #DIMENSION
}
@Metadata.allowExtensions:true
@ObjectModel.representativeKey:'OrderID'
@Analytics.internalName:#LOCAL
define view I_ProfitCenterToOrder
  as select from finoc_rt_ord
  association [1]    to I_Order                        as _Order                        on  $projection.OrderID = _Order.OrderID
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
{
  key aufnr                                                      as OrderID,
      @Semantics.businessDate.from:true
  key valid_from                                                 as ValidityStartDate,
      @Semantics.businessDate.to:true
      valid_to                                                   as ValidityEndDate,
      kokrs                                                      as ControllingArea,
      bukrs                                                      as CompanyCode,
      prctr_old                                                  as ProfitCenterBeforeOrglChange,
      prctr                                                      as ProfitCenter,
      orgl_change                                                as OrganizationalChange,
      reassgmt_status                                            as OrglChangeReassignmentStatus,
      prctr_drvtn_source_type                                    as ProfitCenterDerivationSrceType,
      autyp                                                      as OrderCategory,
      srce_matnr                                                 as SourceProduct,
      srce_werks                                                 as SourcePlant,
      srce_kostl                                                 as SourceCostCenter,
      cast( srce_ps_psp_pnr as ps_s4_pspnr preserving type)      as SourceWBSElementInternalID,
      cast (srce_ps_prj_pnr as ps_s4_proj_pspnr preserving type) as SourceProjectInternalID,
      _OrglChgReassignmentStatus,
      _ProfitCtrDerivationSrceType,
      _OrglChange,
      _CompanyCode,
      _ControllingArea,
      _ProfitCtr,
      _ProfitCenterBeforeOrglChange,
      _Order
}
```
