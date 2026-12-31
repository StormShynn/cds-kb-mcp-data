---
name: I_CNSLDTNUNITTASKRUN
description: "Cnsldtnunittaskrun"
app_component: FIN-CS-COR-MON-2CL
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
  - FIN-CS
  - FIN-CS-COR
  - interface-view
  - component:FIN-CS-COR-MON-2CL
  - lob:Other
---
# I_CNSLDTNUNITTASKRUN

**Cnsldtnunittaskrun**

| Property | Value |
|---|---|
| App Component | `FIN-CS-COR-MON-2CL` |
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
| `ConsolidationChartOfAccounts` | ✓ | |  | `cast( tf261.itclg as fincs_conschartofaccounts preserving type )` | `CHAR(2)` | Consolidation Chart of Accounts |
| `ConsolidationVersion` | ✓ | |  | `cast( tf261.rvers as fincs_consolidationversion preserving type )` | `CHAR(3)` | Consolidation Version |
| `FiscalYear` | ✓ | |  | `cast( tf261.ryear as fincs_fiscalyear preserving type )` | `NUMC(4)` | Fiscal Year |
| `FiscalPeriod` | ✓ | |  | `cast( tf261.perid as fincs_period preserving type )` | `NUMC(3)` | Consolidation Fiscal Period |
| `ConsolidationTask` | ✓ | |  | `cast( tf261.cacti as fincs_tsk preserving type )` | `CHAR(10)` | Consolidation Task |
| `ConsolidationUnit` | ✓ | |  | `cast( tf261.bunit as fincs_consolidationunit preserving type )` | `CHAR(18)` | Consolidation Unit |
| `CnsldtnTskRunNmbrOfErrMessages` |  | |  | `cast( tf261.error as fincs_taskrun_err_no preserving type )` | `NUMC(4)` | Consolidation Task Run Number Of Errors |
| `CnsldtnTskRunNmbrOfWrngMsgs` |  | |  | `cast( tf261.warng as fincs_taskrun_warn_no preserving type )` | `NUMC(4)` | Consolidation Task Run Number Of Warnings |
| `CnsldtnTaskRunChangedByUser` |  | |  | `cast( tf261.usr as fincs_taskrun_changeby preserving type )` | `CHAR(12)` | Consolidation Task Run Changed By User |
| `CnsldtnTaskRunChangedDate` |  | |  | `cast( tf261.datum as fincs_taskrun_changedat preserving type )` | `DATS(8)` | Consolidation Task Run Date Of Change |
| `CnsldtnTaskRunChangedTime` |  | |  | `cast( tf261.time as fincs_taskrun_changetime preserving type )` | `TIMS(6)` | Consolidation Task Run Change Time |
| `ConsolidationTaskRunStatus` |  | |  | `cast( tf261.status as fincs_taskrun_status preserving type )` | `CHAR(2)` | Consolidation Task Run Status |
| `_CnsldtnChartOfAccounts` | | ✓ | | | | |
| `_CnsldtnVersion` | | ✓ | | | | |
| `_CnsldtnTask` | | ✓ | | | | |
| `_CnsldtnUnit` | | ✓ | | | | |
| `_CnsldtnTaskRunStatus` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CnsldtnChartOfAccounts` | `I_CnsldtnChartOfAccounts` | [1..1] |
| `_CnsldtnVersion` | `I_CnsldtnVersion` | [1..1] |
| `_CnsldtnTask` | `I_CnsldtnTask` | [1..1] |
| `_CnsldtnUnit` | `I_CnsldtnUnit_4` | [1..1] |
| `_CnsldtnTaskRunStatus` | `I_CnsldtnTaskRunStatus` | [1..1] |

## Source Code

```abap
@AbapCatalog:{
  sqlViewName: 'ICSUNITTSKRUN',
  compiler.compareFilter: true,
  preserveKey: true
}
@Analytics: {
  dataExtraction.enabled: true
}
@AccessControl:{
  authorizationCheck: #MANDATORY,
  personalData.blocking: #REQUIRED,
  personalData.blockingIndicator: ['CnsldtnTaskRunChangedByUser']
}
@Metadata.ignorePropagatedAnnotations:true
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel:{
  usageType: {
    dataClass: #MASTER,
    serviceQuality: #C,
    sizeCategory: #L
  },
  modelingPattern: #NONE,
  supportedCapabilities: [#CDS_MODELING_DATA_SOURCE,
                          #CDS_MODELING_ASSOCIATION_TARGET,
                          #EXTRACTION_DATA_SOURCE,
                          #SQL_DATA_SOURCE 
                          ],
  sapObjectNodeType.name: 'ConsolidationUnitTaskRun'
}
@VDM:{
  viewType: #BASIC,
  lifecycle.contract.type: #PUBLIC_LOCAL_API
}
@EndUserText.label: 'Consolidation Unit Task Run'
define view I_CnsldtnUnitTaskRun as 
  select from tf261 as tf261
    
    join I_CnsldtnUnit_4 as CnsldtnUnit on tf261.bunit = CnsldtnUnit.ConsolidationUnit
  
    association [1..1] to I_CnsldtnChartOfAccounts  as _CnsldtnChartOfAccounts   on $projection.ConsolidationChartOfAccounts = _CnsldtnChartOfAccounts.ConsolidationChartOfAccounts
    association [1..1] to I_CnsldtnVersion          as _CnsldtnVersion           on $projection.ConsolidationVersion = _CnsldtnVersion.ConsolidationVersion
    association [1..1] to I_CnsldtnTask             as _CnsldtnTask              on $projection.ConsolidationTask = _CnsldtnTask.ConsolidationTask
    association [1..1] to I_CnsldtnUnit_4           as _CnsldtnUnit              on $projection.ConsolidationUnit = _CnsldtnUnit.ConsolidationUnit
    association [1..1] to I_CnsldtnTaskRunStatus    as _CnsldtnTaskRunStatus     on $projection.ConsolidationTaskRunStatus = _CnsldtnTaskRunStatus.ConsolidationTaskRunStatus
{ 
      @ObjectModel.foreignKey.association: '_CnsldtnChartOfAccounts'
      @ObjectModel.sapObjectNodeTypeReference: 'ConsolidationChartOfAccounts'
  key cast( tf261.itclg as fincs_conschartofaccounts preserving type )           as ConsolidationChartOfAccounts, 
  
      @ObjectModel.foreignKey.association: '_CnsldtnVersion'
      @ObjectModel.sapObjectNodeTypeReference: 'ConsolidationVersion'
  key cast( tf261.rvers as fincs_consolidationversion preserving type )          as ConsolidationVersion,
      
      @Semantics.fiscal.year: true
  key cast( tf261.ryear as fincs_fiscalyear preserving type )                    as FiscalYear,
  
      @Semantics.fiscal.period: true
  key cast( tf261.perid as fincs_period preserving type )                        as FiscalPeriod,
  
      @ObjectModel.foreignKey.association: '_CnsldtnTask'
      @ObjectModel.sapObjectNodeTypeReference: 'ConsolidationTask'
  key cast( tf261.cacti as fincs_tsk preserving type )                           as ConsolidationTask,
      
      @ObjectModel.foreignKey.association: '_CnsldtnUnit'
      @ObjectModel.sapObjectNodeTypeReference: 'ConsolidationUnit'
  key cast( tf261.bunit as fincs_consolidationunit preserving type )             as ConsolidationUnit,
      
      cast( tf261.error as fincs_taskrun_err_no preserving type )                as CnsldtnTskRunNmbrOfErrMessages,
      
      cast( tf261.warng as fincs_taskrun_warn_no preserving type )               as CnsldtnTskRunNmbrOfWrngMsgs,
      
      @Semantics.user.lastChangedBy: true
      cast( tf261.usr as fincs_taskrun_changeby preserving type )                as CnsldtnTaskRunChangedByUser,

      cast( tf261.datum as fincs_taskrun_changedat preserving type )             as CnsldtnTaskRunChangedDate,
      
      @Semantics.time: true
      cast( tf261.time as fincs_taskrun_changetime preserving type )             as CnsldtnTaskRunChangedTime,
      
      @ObjectModel.foreignKey.association: '_CnsldtnTaskRunStatus'
      @ObjectModel.sapObjectNodeTypeReference: 'ConsolidationTaskRunStatus'
      cast( tf261.status as fincs_taskrun_status preserving type )               as ConsolidationTaskRunStatus,
      
      _CnsldtnChartOfAccounts,
      _CnsldtnVersion,
      _CnsldtnTask,
      _CnsldtnUnit,
      _CnsldtnTaskRunStatus
} 
  where tf261.dimen = 'Y1'
```
