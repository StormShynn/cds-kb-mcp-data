---
name: C_CN_PAYREQNWRKFLWNOTIFTMPL
description: "CN Payreqnwrkflwnotiftmpl"
semantic_vi: "View CN Payreqnwrkflwnotiftmpl hiển thị dữ liệu thông báo luồng công việc yêu cầu thanh toán, được sử dụng khi quản lý yêu cầu thanh toán và thông báo luồng công việc liên quan."
keywords:
  - "payment requisition"
  - "yêu cầu thanh toán"
  - "workflow notification"
  - "luồng công việc thông báo"
  - "fi-loc-cm-cn"
  - "fi"
  - "fi-loc"
  - "fi-loc-cm"
  - "consumption-view"
  - "workflow"
  - "component:fi-loc-cm-cn"
  - "lob:finance"
semantic_en: "The CN Payreqnwrkflwnotiftmpl view exposes payment requisition workflow notification data, used when managing payment requisitions and their associated workflow notifications."
app_component: FI-LOC-CM-CN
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
  - FI-LOC-CM
  - consumption-view
  - workflow
  - component:FI-LOC-CM-CN
  - lob:Finance
---
# C_CN_PAYREQNWRKFLWNOTIFTMPL

**CN Payreqnwrkflwnotiftmpl**

| Property | Value |
|---|---|
| App Component | `FI-LOC-CM-CN` |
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
| `WorkflowTaskInternalID` | ✓ | | `_WorkflowTask` | `WorkflowTaskInternalID` | `NUMC(12)` | Work item ID |
| `PaymentRequisitionNumber` |  | | `_CnPayRequisition` | `PaymentRequisitionNumber` | `NUMC(10)` | Payment Requisition Number |
| `CompanyCode` |  | | `_CnPayRequisition` | `CompanyCode` | `CHAR(4)` | Company Code |
| `PaymentRequisitionStatus` |  | | `_CnPayRequisition` | `PaymentRequisitionStatus` | `CHAR(2)` | Payment Requisition Status |
| `Supplier` |  | | `_CnPayRequisition` | `Supplier` | `CHAR(10)` | Account Number of Supplier |
| `PaymentRequisitionPriority` |  | | `_CnPayRequisition` | `PaymentRequisitionPriority` | `CHAR(1)` | Priority |
| `PaytRequisitionAmtInTransCrcy` |  | | `_CnPayRequisition` | `PaytRequisitionAmtInTransCrcy` | `CURR(23)` | Payment Requisition Amount |
| `Currency` |  | | `_CnPayRequisition` | `Currency` | `CUKY(5)` | Currency Key |
| `PaymentRequisitionType` |  | | `_CnPayRequisition` | `PaymentRequisitionType` | `CHAR(1)` | Payment Requisition Type |
| `PaymentMethod` |  | | `_CnPayRequisition` | `PaymentMethod` | `CHAR(1)` | Preferred Payment Method |
| `WorkflowApproverNote` |  | | `_CnPayRequisition` | `WorkflowApproverNote` | `CHAR(200)` | Reject Reason |
| `PlannedPaymentDate` |  | | `_CnPayRequisition` | `PlannedPaymentDate` | `DATS(8)` | Planned Payment Date |
| `PaymentDifferenceReason` |  | | `_CnPayRequisition` | `PaymentDifferenceReason` | `CHAR(3)` | Reason Code for Payment Differences |
| `CreatedByUser` |  | | `_CnPayRequisition` | `CreatedByUser` | `CHAR(12)` | Created By User |
| `CreatedByUserDescription` |  | | `_User` | `UserDescription` | `CHAR(80)` | User Description |
| `PayReqnWrkflwTskCrtnUTCDate` |  | |  | `cast(tstmp_to_dats( cast(_WorkflowTask.WrkflwTskCreationUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lsd )` | `DATS(8)` | Latest Start Date for Work Item |
| `PayReqnWrkflwTskCrtnUTCTime` |  | |  | `cast(tstmp_to_tims( cast(_WorkflowTask.WrkflwTskCreationUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lst )` | `TIMS(6)` | Latest start time for work item |
| `PayReqnWrkflwTskDuUTCDte` |  | |  | `cast(tstmp_to_dats( cast(_WorkflowTask._TaskDueDate.WorkflowTaskDueUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lsd )` | `DATS(8)` | Latest Start Date for Work Item |
| `PayReqnWrkflwTskDuUTCTme` |  | |  | `cast(tstmp_to_tims( cast(_WorkflowTask._TaskDueDate.WorkflowTaskDueUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lst )` | `TIMS(6)` | Latest start time for work item |
| `CreationDateTime` |  | | `_CnPayRequisition` | `CreationDateTime` | `DEC(21)` | Creation Date and Time |
| `LastChangedByUser` |  | | `_CnPayRequisition` | `LastChangedByUser` | `CHAR(12)` | Changed By |
| `ChangedOnDateTime` |  | | `_CnPayRequisition` | `ChangedOnDateTime` | `DEC(21)` | Change Date and Time |
| `WorkflowTaskURL` |  | | `_WorkflowTaskURL` | `WorkflowTaskURL` | `SSTR(1333)` | Workflow: Workflow Task URL |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_WorkflowTaskURL` | `I_WorkflowTaskURL` | [0..1] |

## Source Code

```abap
@VDM.viewType:#CONSUMPTION
@VDM.lifecycle.contract.type:#PUBLIC_LOCAL_API
@AccessControl.authorizationCheck:#MANDATORY
@AccessControl.personalData.blocking:#NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations:true
@EndUserText.label:'Payment Requisiton Notification Email'
@ObjectModel.supportedCapabilities: [ #OUTPUT_EMAIL_DATA_PROVIDER ]
@ObjectModel.usageType:{
sizeCategory:#L,
serviceQuality:#D,
dataClass:#TRANSACTIONAL
}


define view entity C_CN_PayReqnWrkflwNotifTmpl
  as select from            I_WorkflowTask                as _WorkflowTask

    inner join I_WorkflowTaskApplObject      as _WorkflowTaskApplObject on  _WorkflowTaskApplObject.WorkflowTaskInternalID        = _WorkflowTask.WorkflowTaskInternalID
                                                                                     and _WorkflowTaskApplObject.WorkflowObjectRole            = '99'
                                                                                     and _WorkflowTaskApplObject.TechnicalWrkflwObjectCategory = 'CL'
                                                                                     and _WorkflowTaskApplObject.TechnicalWrkflwObjectType     = 'CL_PAYREQN_WF_PR_APPROVAL'

    inner join I_PaymentRequisition as _CnPayRequisition            on _WorkflowTaskApplObject.TechnicalWrkflwObject = bintohex(
      _CnPayRequisition.PaymentRequisitionUUID
    )
    
    left outer to one join I_User                       as _User                       on _User.UserID = _CnPayRequisition.CreatedByUser
    
  association [0..1] to I_WorkflowTaskURL as _WorkflowTaskURL on _WorkflowTaskURL.WorkflowTaskInternalID = _WorkflowTask.WorkflowTaskInternalID

{
  key _WorkflowTask.WorkflowTaskInternalID,
  _CnPayRequisition.PaymentRequisitionNumber,
  _CnPayRequisition.CompanyCode,
  _CnPayRequisition.PaymentRequisitionStatus,
  _CnPayRequisition.Supplier,
  _CnPayRequisition.PaymentRequisitionPriority,
  @Semantics.amount.currencyCode: 'Currency'
  _CnPayRequisition.PaytRequisitionAmtInTransCrcy,
  _CnPayRequisition.Currency, 
  _CnPayRequisition.PaymentRequisitionType,
  _CnPayRequisition.PaymentMethod,
  _CnPayRequisition.WorkflowApproverNote,//reject reason
  _CnPayRequisition.PlannedPaymentDate,
  _CnPayRequisition.PaymentDifferenceReason,
  @Semantics.user.createdBy: true
  _CnPayRequisition.CreatedByUser,
  _User.UserDescription                                                                                         as CreatedByUserDescription,
  //Creation Time
  cast(tstmp_to_dats( cast(_WorkflowTask.WrkflwTskCreationUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lsd ) as PayReqnWrkflwTskCrtnUTCDate,
  cast(tstmp_to_tims( cast(_WorkflowTask.WrkflwTskCreationUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lst ) as PayReqnWrkflwTskCrtnUTCTime,
  //Deadline Due Time
  cast(tstmp_to_dats( cast(_WorkflowTask._TaskDueDate.WorkflowTaskDueUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lsd ) as PayReqnWrkflwTskDuUTCDte,
  cast(tstmp_to_tims( cast(_WorkflowTask._TaskDueDate.WorkflowTaskDueUTCDateTime as abap.dec( 15, 0 )), 'UTC', $session.client, 'NULL' ) as sww_lst ) as PayReqnWrkflwTskDuUTCTme,
  @Semantics.systemDateTime.createdAt: true
  _CnPayRequisition.CreationDateTime,
  _CnPayRequisition.LastChangedByUser,
  _CnPayRequisition.ChangedOnDateTime,  
  _WorkflowTaskURL.WorkflowTaskURL
}
```
