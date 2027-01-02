---
name: I_CACASHSECURITYDEPOSITSTATUS
description: "Cacashsecuritydepositstatus"
semantic_vi: "Hiển thị trạng thái hiện tại của tiền bảo lãnh tiền mặt cho khách hàng, bao gồm liệu tiền bảo lãnh có đang hoạt động, đang chờ xử lý hoặc đã được giải ngân, cùng với các chi tiết tài khoản liên quan trong FI‑CA 2‑CL."
keywords:
  - "cash security deposit"
  - "deposit status"
  - "fi-ca"
  - "2-cl"
  - "customer account"
  - "active"
  - "pending"
  - "released"
  - "bảo lãnh tiền mặt"
  - "trạng thái"
  - "tài khoản khách hàng"
semantic_en: "Shows the current status of a cash security deposit for a customer, including whether the deposit is active, pending, or released, and the related account details used in FI‑CA 2‑CL."
app_component: FI-CA-2CL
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
  - FI-CA
  - interface-view
  - status
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CACASHSECURITYDEPOSITSTATUS

**Cacashsecuritydepositstatus**

| Property | Value |
|---|---|
| App Component | `FI-CA-2CL` |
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
| `CACashSecurityDepositStatus` | ✓ | |  | `cast( left( domvalue_l,2 ) as c_status_kk )` | `NUMC(2)` | Cash security deposit status |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CACashSecurityDepositStsText` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics.technicalName: 'ICACASHSDSTS'

@EndUserText.label: 'Cash Security Deposit Status'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CACashSecurityDepositStatus',
                sapObjectNodeType.name: 'ContrAcctgCashScrtyDepStatus',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #B,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CACashSecurityDepositStatus
  as select from dd07l

  association [0..*] to I_CACashSecurityDepositStsText as _Text on $projection.CACashSecurityDepositStatus = _Text.CACashSecurityDepositStatus

{
      @ObjectModel.text.association: '_Text'
  key cast( left( domvalue_l,2 ) as c_status_kk ) as CACashSecurityDepositStatus,

      _Text
}
where
      dd07l.domname  = 'C_STATUS_KK'
  and dd07l.as4local = 'A'
```
