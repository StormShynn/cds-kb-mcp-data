---
name: I_BANKACCTCHANGEREQUEST
description: "Bankacctchangerequest"
semantic_vi: "View Bank Account Change Request cung cấp thông tin về yêu cầu thay đổi tài khoản ngân hàng, bao gồm trạng thái và hạn chót. Nó được sử dụng để quản lý và theo dõi các thay đổi của tài khoản ngân hàng."
keywords:
  - "bank account change request"
  - "yêu cầu thay đổi tài khoản ngân hàng"
  - "bank account management"
  - "quản lý tài khoản ngân hàng"
  - "sap cds view"
  - "view tài khoản ngân hàng"
  - "bank account status"
  - "trạng thái tài khoản ngân hàng"
  - "bank account due date"
  - "hạn chót tài khoản ngân hàng"
  - "fin-fscm-clm-bam-2cl"
semantic_en: "The Bank Account Change Request view provides information about bank account change requests, including their status and due dates. It is used to manage and track changes to bank accounts."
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
  - bank
  - component:FIN-FSCM-CLM-BAM-2CL
  - lob:Other
  - bo:Bank
---
# I_BANKACCTCHANGEREQUEST

**Bankacctchangerequest**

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
| `BankAccountChangeRequest` | ✓ | |  | `request_id` | `NUMC(12)` | Change Request ID |
| `BankAcctChangeReqHeadingText` |  | |  | `title` | `CHAR(60)` | Title |
| `BankAccountAction` |  | |  | `account_action` | `CHAR(2)` | Action Performed on Bank Account |
| `BankAccountActionText` |  | | `_actionText` | `BankAccountActionText` | `CHAR(60)` | Bank Statement Status Description |
| `BankAccountChangeRequestStatus` |  | |  | `request_status` | `CHAR(2)` | Change Request Status |
| `BankAccountReqStatusText` |  | | `_requestStatusText` | `BankAccountReqStatusText` | `CHAR(60)` | Change Request Status |
| `CreatedByUser` |  | |  | `created_by` | `CHAR(12)` | Created By |
| `CreationDate` |  | |  | `created_on` | `DATS(8)` | Bank Account Created On |
| `BankAcctChangeRequestDueDate` |  | |  | `duedate` | `DATS(8)` | Due Date |
| `LastChangedByUser` |  | |  | `lastchged_by` | `CHAR(12)` | Last Changed By |
| `BankAcctRequestProcess` |  | |  | `request_process` | `CHAR(2)` | Change Request Process |
| `BankAccountChangeRequestStep` |  | |  | `request_step` | `CHAR(2)` | Change Request Step |
| `LastChangeDate` |  | |  | `lastchged_on` | `DATS(8)` | Date of the Last Change |
| `LastChangeTime` |  | |  | `lastchged_tm` | `TIMS(6)` | Time of Entry |
| `CreationTime` |  | |  | `created_tm` | `TIMS(6)` | Time of Entry |
| `ChangeRequestIsBypassCheck` |  | |  | `bypass_check_mass` | `CHAR(1)` | Bypass Check when Mass Change Payment Signatories |
| `ChgReqBypassChkIsHidn` |  | |  | `cast ( case when bypass_check_mass = 'X' then '' else 'X' end as boolean preserving type )` | `CHAR(1)` | Boolean Variable (X = True, - = False, Space = Unknown) |
| `_Bankaccount` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Bankaccount` | `I_RequestWithBankAccount` | [1..*] |
| `_requestStatusText` | `I_BankAcctReqStatusText` | [0..1] |
| `_actionText` | `I_ActionOnBankAcctText` | [0..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBAMREQ'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@EndUserText.label: 'Bank Account Change Request'
@VDM.viewType: #BASIC
@ObjectModel.usageType.sizeCategory: #M
@ObjectModel.usageType.dataClass: #MIXED
@ObjectModel.usageType.serviceQuality: #B
@ClientHandling.algorithm: #SESSION_VARIABLE
@Metadata.ignorePropagatedAnnotations:true
@ObjectModel.supportedCapabilities: ['SQL_DATA_SOURCE','CDS_MODELING_DATA_SOURCE']

define view I_BankAcctChangeRequest
  as select from fclm_bam_req as cr
  association [1..*] to I_RequestWithBankAccount as _Bankaccount       on  $projection.BankAccountChangeRequest = _Bankaccount.BankAccountChangeRequest
  association [0..1] to I_BankAcctReqStatusText  as _requestStatusText on  $projection.BankAccountChangeRequestStatus = _requestStatusText.BankAccountChangeRequestStatus
                                                                       and _requestStatusText.Language                = $session.system_language
  association [0..1] to I_ActionOnBankAcctText   as _actionText        on  $projection.BankAccountAction = _actionText.BankAccountAction
                                                                       and _actionText.Language          = $session.system_language
{

  key   cr.request_id                                                                              as BankAccountChangeRequest,
        cr.title                                                                                   as BankAcctChangeReqHeadingText,
        cr.account_action                                                                          as BankAccountAction,
        _actionText.BankAccountActionText                                                          as BankAccountActionText,

        cr.request_status                                                                          as BankAccountChangeRequestStatus,
        _requestStatusText.BankAccountReqStatusText                                                as BankAccountReqStatusText,

        cr.created_by                                                                              as CreatedByUser,
        cr.created_on                                                                              as CreationDate,
        cr.duedate                                                                                 as BankAcctChangeRequestDueDate,
        cr.lastchged_by                                                                            as LastChangedByUser,
        cr.request_process                                                                         as BankAcctRequestProcess,

        cr.request_step                                                                            as BankAccountChangeRequestStep,
        cr.lastchged_on                                                                            as LastChangeDate,
        cr.lastchged_tm                                                                            as LastChangeTime,
        cr.created_tm                                                                              as CreationTime,
        cr.bypass_check_mass                                                                       as ChangeRequestIsBypassCheck,
        cast ( case when bypass_check_mass = 'X' then '' else 'X' end as boolean preserving type ) as ChgReqBypassChkIsHidn,

        _Bankaccount

}
```
