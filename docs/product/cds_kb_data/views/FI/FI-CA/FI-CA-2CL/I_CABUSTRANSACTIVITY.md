---
name: I_CABUSTRANSACTIVITY
description: "Cabustransactivity"
semantic_vi: "Cung cấp thông tin hoạt động của giao dịch tài khoản hợp đồng, bao gồm ghi sổ, thanh toán, và thay đổi trạng thái, để theo dõi và báo cáo."
keywords:
  - "contract account"
  - "business transaction"
  - "fi-ca"
  - "posting"
  - "clearing"
  - "status change"
  - "monitoring"
  - "reporting"
  - "giao dịch tài khoản hợp đồng"
  - "đăng ký giao dịch"
  - "thanh toán"
  - "trạng thái"
semantic_en: "Exposes the activity of contract account business transactions, such as posting, clearing, and status changes, for monitoring and reporting purposes."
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
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSTRANSACTIVITY

**Cabustransactivity**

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
| `CABusinessTransactionActivity` | ✓ | |  | `cast( left( dd07l.domvalue_l, 4 ) as evl_actid_kk preserving type )` | `CHAR(4)` | Business Transaction: Activity |
| `_CABusTransActivityText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABusTransActivityText` | `I_CABusTransActivityText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Transaction Activity'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CABusinessTransactionActivity',
                sapObjectNodeType.name: 'ContrAcctgBusTransActivity',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusTransActivity
  as select from dd07l

  association [1..*] to I_CABusTransActivityText as _CABusTransActivityText on $projection.CABusinessTransactionActivity = _CABusTransActivityText.CABusinessTransactionActivity

{
      @ObjectModel.text.association: '_CABusTransActivityText'
  key cast( left( dd07l.domvalue_l, 4 ) as evl_actid_kk preserving type ) as CABusinessTransactionActivity,
      
      _CABusTransActivityText
}
where
      domname        = 'EVL_ACTID_KK'
  and dd07l.as4local = 'A'
```
