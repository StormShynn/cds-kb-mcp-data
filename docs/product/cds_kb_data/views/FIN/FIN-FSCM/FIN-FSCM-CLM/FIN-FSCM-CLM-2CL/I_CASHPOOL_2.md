---
name: I_CASHPOOL_2
description: "Cashpool 2"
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
# I_CASHPOOL_2

**Cashpool 2**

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
| `CashPool` | ✓ | |  |  | `CHAR(10)` | Cash Pool Name |
| `CashPoolIsDeleted` |  | |  |  | `CHAR(1)` | Marked for Deletion |
| `CashPoolType` |  | |  |  | `CHAR(1)` | Cash Pool Type |
| `CashPoolTransfDrctn` |  | |  |  | `CHAR(1)` | Allowed Directions of Transfer Postings in Cash Pool |
| `CashPoolSrvcPrvdr` |  | |  |  | `CHAR(1)` | Service Provider |
| `CashPoolBalCalcPrfl` |  | |  |  | `CHAR(10)` | Balance Calculation Profile Name |
| `PlanningLevel` |  | |  |  | `CHAR(2)` | Planning Level |
| `BankManagedCashPoolAuthGrp` |  | |  |  | `CHAR(4)` | Authorization Group for Time-Dependent Cash Pools |
| `CashPoolLastChangeDateTime` |  | |  |  | `DEC(15)` | Change Timestamp |
| `CashPoolCreatedByUser` |  | |  |  | `CHAR(12)` | Cash Pool Created By |
| `CashPoolLastChangedByUser` |  | |  |  | `CHAR(12)` | Cash Pool Changed By |
| `CashPoolCreationDateTime` |  | |  |  | `DEC(21)` | Cash Pool Created At |
| `IHBBusinessPartner` |  | |  |  | `CHAR(10)` | Bank Area Owner (Business Partner) |
| `IHBBankKey` |  | |  |  | `CHAR(15)` | In-House Banking: Bank Key |
| `IHBBankAreaCountry` |  | |  |  | `CHAR(3)` | IHB Bank Area Country/Region |
| `CashConcentrationGroup` |  | |  |  | `CHAR(4)` | Cash Concentration Group |
| `LocalLastChangeDateTime` |  | |  |  | `DEC(21)` | Cash Pool Changed At |
| `_DrctnText` | | ✓ | | | | |
| `_SrvcPrvdrText` | | ✓ | | | | |
| `_IsDeletedText` | | ✓ | | | | |
| `_TypeText` | | ✓ | | | | |
| `_BalCalcProfText` | | ✓ | | | | |
| `_PlanLevelText` | | ✓ | | | | |
| `_AuthGrpText` | | ✓ | | | | |
| `_IHBBankAreaOwner` | | ✓ | | | | |
| `_CashConcentrationGrpText` | | ✓ | | | | |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'ICSHPL2'
@Metadata.ignorePropagatedAnnotations: true
@AbapCatalog.compiler.compareFilter: true
@Analytics: {
dataCategory: #DIMENSION
}
@Metadata.allowExtensions:true
@AccessControl.authorizationCheck: #MANDATORY
@Analytics.internalName:#LOCAL 
@EndUserText.label: 'Manage Cash Pools'
@VDM.viewType: #BASIC
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #MASTER
@ObjectModel.usageType.serviceQuality: #A
@ObjectModel.representativeKey: 'CashPool'
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.supportedCapabilities: [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #ANALYTICAL_DIMENSION, #CDS_MODELING_ASSOCIATION_TARGET ]  
define view I_CashPool_2
  as select from    I_CashPoolBasic     as cashpool
{
  key CashPool,
      CashPoolIsDeleted,
      CashPoolType,
      CashPoolTransfDrctn,
      CashPoolSrvcPrvdr,
      CashPoolBalCalcPrfl,
      PlanningLevel,
      BankManagedCashPoolAuthGrp,  
      CashPoolLastChangeDateTime,       
      CashPoolCreatedByUser, 
      CashPoolLastChangedByUser, 
      CashPoolCreationDateTime,
      IHBBusinessPartner, 
      IHBBankKey, 
      IHBBankAreaCountry, 
      CashConcentrationGroup,
      LocalLastChangeDateTime,      
      
      _DrctnText,
      _SrvcPrvdrText,
      _IsDeletedText,
      _TypeText,
      _BalCalcProfText,
      _PlanLevelText,
      _AuthGrpText,
      _IHBBankAreaOwner,
      _CashConcentrationGrpText      
} where ( CashPoolSrvcPrvdr = 'T' or CashPoolSrvcPrvdr = 'I' or CashPoolSrvcPrvdr = 'C' )
    and CashPoolIsDeleted <> 'Y';
```
