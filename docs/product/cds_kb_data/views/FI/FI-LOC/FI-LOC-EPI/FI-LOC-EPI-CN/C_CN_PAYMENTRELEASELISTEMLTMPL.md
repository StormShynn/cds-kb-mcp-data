---
name: C_CN_PAYMENTRELEASELISTEMLTMPL
description: "CN Paymentreleaselistemltmpl"
semantic_vi: "View C_CN_PAYMENTRELEASELISTEMLTMPL hiển thị các mục danh sách phát hành thanh toán cho các giao dịch cho thuê, cung cấp chi tiết như trạng thái luồng làm việc và số tiền tài chính. Nó được sử dụng để theo dõi và quản lý phát hành thanh toán trong luồng làm việc thanh toán cho thuê."
keywords:
  - "lease payment"
  - "danh sách phát hành thanh toán"
  - "workflow"
  - "payment release"
  - "giao dịch cho thuê"
  - "thanh toán"
  - "luồng làm việc"
  - "fi-loc-epi-cn"
  - "finance"
  - "payment"
semantic_en: "The C_CN_PAYMENTRELEASELISTEMLTMPL view exposes payment release list items for lease transactions, providing details such as workflow status and financial amounts. It is used to track and manage payment releases in a lease payment workflow."
app_component: FI-LOC-EPI-CN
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
  - FI-LOC-EPI
  - consumption-view
  - workflow
  - payment
  - lease
  - component:FI-LOC-EPI-CN
  - lob:Finance
---
# C_CN_PAYMENTRELEASELISTEMLTMPL

**CN Paymentreleaselistemltmpl**

| Property | Value |
|---|---|
| App Component | `FI-LOC-EPI-CN` |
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
| `PaymentReleaseList` |  | |  |  | `NUMC(10)` | Payment Release List ID |
| `Currency` |  | |  |  | `CUKY(5)` | Currency Key |
| `TotActualAmtInDisplayCurrency` |  | |  |  | `CURR(31)` |  |
| `CreatedByUserFullName` |  | |  |  | `CHAR(80)` | User Description |
| `IncgPaytFileTotalNumberOfItems` |  | |  |  | `CHAR(255)` |  |
| `CompanyCode` |  | |  |  | `CHAR(4)` | Company Code |
| `PaymentReleaseListItemIsClosed` |  | |  |  | `CHAR(1)` | Payment Release List Status |
| `PaymentReleaseListDescription` |  | |  |  | `CHAR(80)` | Payment Release List |
| `Processor` |  | |  |  | `CHAR(12)` | Processor |
| `CreatedByUser` |  | |  |  | `CHAR(12)` | Created By |
| `LastChangedByUser` |  | |  |  | `CHAR(12)` | Last Changed By |
| `PaymentReleaseListApplication` |  | |  |  | `CHAR(10)` | Payment Release List Application ID |
| `WorkflowTaskURL` |  | | `_WorkflowTaskURL` | `WorkflowTaskURL` | `SSTR(1333)` | Workflow: Workflow Task URL |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_WorkflowTaskURL` | `I_WorkflowTaskURL` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'CCNFPRLEMLTMPL'
@AbapCatalog.preserveKey: true
@AbapCatalog.compiler.compareFilter: true
@VDM.viewType: #CONSUMPTION
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@AccessControl.authorizationCheck: #CHECK
@AccessControl.personalData.blocking: #NOT_REQUIRED
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations: true
@EndUserText.label: 'CN Email Template for Payt Release List'
@ObjectModel.supportedCapabilities: #OUTPUT_EMAIL_DATA_PROVIDER
@ObjectModel.usageType : {
  sizeCategory: #L,
  serviceQuality: #D,
  dataClass:  #TRANSACTIONAL
}

define view C_CN_PaymentReleaseListEmlTmpl
  as select from            I_WorkflowTask                as _WorkflowTask

    left outer to many join I_WorkflowTaskApplObject      as _WorkflowTaskApplObject on  _WorkflowTaskApplObject.WorkflowTaskInternalID        = _WorkflowTask.WorkflowTaskInternalID
                                                                                     and _WorkflowTaskApplObject.WorkflowObjectRole            = '99'
                                                                                     and _WorkflowTaskApplObject.TechnicalWrkflwObjectCategory = 'CL'
                                                                                     and _WorkflowTaskApplObject.TechnicalWrkflwObjectType     = 'CL_EPIC_WF_PR_APPROVAL'

    left outer to many join C_CN_PaymentReleaseListHeader as _CnPrlHeader            on _CnPrlHeader.PaymentReleaseList = _WorkflowTaskApplObject.TechnicalWrkflwObject

  association [0..1] to I_WorkflowTaskURL as _WorkflowTaskURL on _WorkflowTaskURL.WorkflowTaskInternalID = _WorkflowTask.WorkflowTaskInternalID
{
  key _WorkflowTask.WorkflowTaskInternalID,
      PaymentReleaseList,
      Currency,
      @Semantics.amount.currencyCode: 'Currency'
      TotActualAmtInDisplayCurrency,
      CreatedByUserFullName,
      IncgPaytFileTotalNumberOfItems,
      CompanyCode,
      @Semantics.booleanIndicator:true
      PaymentReleaseListItemIsClosed,
      PaymentReleaseListDescription,
      Processor,
      CreatedByUser,
      LastChangedByUser,
      PaymentReleaseListApplication,
      _WorkflowTaskURL.WorkflowTaskURL
}
```
