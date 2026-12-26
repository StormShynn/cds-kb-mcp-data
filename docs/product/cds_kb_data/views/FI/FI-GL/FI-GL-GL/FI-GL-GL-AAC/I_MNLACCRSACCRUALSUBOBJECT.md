---
name: I_MNLACCRSACCRUALSUBOBJECT
description: "Mnlaccrsaccrualsubobject"
app_component: FI-GL-GL-AAC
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
  - FI-GL
  - FI-GL-GL
  - interface-view
  - component:FI-GL-GL-AAC
  - lob:Finance
---
# I_MNLACCRSACCRUALSUBOBJECT

**Mnlaccrsaccrualsubobject**

| Property | Value |
|---|---|
| App Component | `FI-GL-GL-AAC` |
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
| `AccrualEngineAccrualObjectType` | ✓ | | `_Accrual` | `AccrualEngineAccrualObjectType` | `CHAR(4)` | Accrual Engine Application Component |
| `AccrualObjectLogicalSystem` | ✓ | | `_Accrual` | `AccrualObjectLogicalSystem` | `CHAR(10)` | Logical System of Accrual Object |
| `CompanyCode` | ✓ | | `_Accrual` | `CompanyCode` | `CHAR(4)` | Company Code |
| `AccrualObject` | ✓ | | `_Accrual` | `AccrualObject` | `CHAR(32)` | Identifier of the Accrual Object |
| `AccrualSubobject` | ✓ | | `_ManualAccrual` | `ref_subkey` | `CHAR(32)` | Unique Reference for an Accrual Subobject |
| `ManualAccrualsAccrObjectType` |  | |  | `acac_objtype` | `CHAR(10)` | Accrual Object Category for Manual Accruals |
| `ManualAccrualsAccrSubobjType` |  | |  | `acac_subobjtype` | `CHAR(10)` | Accrual Object Subcategory for Manual Accruals |
| `ManualAccrualsAccrObject` |  | |  | `acac_objnumber` | `CHAR(22)` | Object Number of an Accrual Object |
| `AccrualObjectDescription` |  | |  | `text` | `CHAR(75)` | Descriptive Text for Accrual Objects |
| `PersonResponsible` |  | |  | `acac_resperson` | `CHAR(12)` | Person Responsible for Accrual Object |
| `PersonResponsibleName` |  | |  | `acac_resperson` | `CHAR(12)` | Person Responsible for Accrual Object |
| `AccrualObjectInternalID` |  | | `_Accrual` | `AccrualObjectInternalID` | `RAW(16)` | Accrual Object (Internal Display in Form of a GUID) |
| `AccrualSubobjectInternalID` |  | | `_Accrual` | `AccrualSubobjectInternalID` | `NUMC(5)` | Accrual Subobject (Internal Display, Sequence Number) |
| `AccrSubobjPrematureFinishDate` |  | | `_Accrual` | `AccrSubobjPrematureFinishDate` | `DATS(8)` | Premature Finish Date |
| `AccrSubobjPauseDate` |  | | `_Accrual` | `AccrSubobjPauseDate` | `DATS(8)` | Pause Date |
| `AccrSubobjSuspensionDate` |  | | `_Accrual` | `AccrSubobjSuspensionDate` | `DATS(8)` | Suspension Date |
| `AccrSubobjectLifeCycleStatus` |  | | `_Accrual` | `AccrSubobjectLifeCycleStatus` | `CHAR(1)` | Lifecycle Status of an Accrual Subobject |
| `AccrualSubobjectCreatedByUser` |  | | `_Accrual` | `AccrualSubobjectCreatedByUser` | `CHAR(12)` | Created By |
| `AccrualSubobjectCreationDate` |  | | `_Accrual` | `AccrualSubobjectCreationDate` | `DATS(8)` | Created On |
| `AccrualSubobjectCreationTime` |  | | `_Accrual` | `AccrualSubobjectCreationTime` | `TIMS(6)` | Created At |
| `AccrSubobjLastChangedByUser` |  | | `_Accrual` | `AccrSubobjLastChangedByUser` | `CHAR(12)` | Changed By |
| `AccrualSubobjectLastChangeDate` |  | | `_Accrual` | `AccrualSubobjectLastChangeDate` | `DATS(8)` | Changed On |
| `AccrualSubobjectLastChangeTime` |  | | `_Accrual` | `AccrualSubobjectLastChangeTime` | `TIMS(6)` | Changed At |
| `AccrSubobjLastChangeDateTime` |  | | `_Accrual` | `AccrSubobjLastChangeDateTime` | `DEC(15)` | Subobject Last Changed Time Stamp |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IACACSO'
@AbapCatalog.compiler.compareFilter: true
@AbapCatalog.preserveKey:true
@AccessControl.authorizationCheck: #CHECK
@ClientHandling.algorithm: #SESSION_VARIABLE
@EndUserText.label: 'Manual Accruals Accrual Subobject'
@ObjectModel: {
  usageType: {
    serviceQuality: #C,
    sizeCategory: #L,
    dataClass: #MIXED
  },
   supportedCapabilities: [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ],
   modelingPattern: [ #NONE ]
}
@Metadata.ignorePropagatedAnnotations: true
@VDM.viewType: #BASIC
define view I_MnlAccrsAccrualSubobject
  as select from acac_objects                 as _ManualAccrual
    inner join   I_AccrEngineAccrualSubobject as _Accrual on  _Accrual.AccrualObjectLogicalSystem     = ''
                                                          and _Accrual.AccrualEngineAccrualObjectType = 'ACAC'
                                                          and _ManualAccrual.bukrs                    = _Accrual.CompanyCode
                                                          and _ManualAccrual.ref_key                  = _Accrual.AccrualObject
                                                          and _ManualAccrual.ref_subkey               = _Accrual.AccrualSubobject
{
      @ObjectModel.foreignKey.association: '_AccrObjectType'
  key _Accrual.AccrualEngineAccrualObjectType,
      @ObjectModel.foreignKey.association: '_AccrLogicalSystem'
  key _Accrual.AccrualObjectLogicalSystem,
      @ObjectModel.foreignKey.association: '_AccrCompanyCode'
  key _Accrual.CompanyCode      as CompanyCode,
      @ObjectModel.foreignKey.association: '_AccrObj'
  key _Accrual.AccrualObject    as AccrualObject,
  key _ManualAccrual.ref_subkey as AccrualSubobject,
      acac_objtype              as ManualAccrualsAccrObjectType,
      acac_subobjtype           as ManualAccrualsAccrSubobjType,
      acac_objnumber            as ManualAccrualsAccrObject,
      text                      as AccrualObjectDescription,
      acac_resperson            as PersonResponsible,
      acac_resperson            as PersonResponsibleName,
      _Accrual.AccrualObjectInternalID,
      _Accrual.AccrualSubobjectInternalID,
      _Accrual.AccrSubobjPrematureFinishDate,
      _Accrual.AccrSubobjPauseDate,
      _Accrual.AccrSubobjSuspensionDate,
      @ObjectModel.foreignKey.association: '_AccrLifeCycleStatus'
      _Accrual.AccrSubobjectLifeCycleStatus,

      /* admin infor */
      @Semantics.user.createdBy: true
      _Accrual.AccrualSubobjectCreatedByUser,
      @Semantics.systemDate.createdAt: true
      _Accrual.AccrualSubobjectCreationDate,
      @Semantics.systemTime.createdAt: true
      _Accrual.AccrualSubobjectCreationTime,
      @Semantics.user.lastChangedBy: true
      _Accrual.AccrSubobjLastChangedByUser,
      @Semantics.systemDate.lastChangedAt: true
      _Accrual.AccrualSubobjectLastChangeDate,
      @Semantics.systemDate.lastChangedAt: true
      _Accrual.AccrualSubobjectLastChangeTime,
      /*Etag */
      @Semantics.systemDateTime.lastChangedAt: true
      _Accrual.AccrSubobjLastChangeDateTime,

      //Association
      _Accrual._AccrLifeCycleStatus,
      _Accrual._AccrObjectType,
      _Accrual._AccrLogicalSystem,
      _Accrual._AccrCompanyCode,
      _Accrual._AccrObj
}
```
