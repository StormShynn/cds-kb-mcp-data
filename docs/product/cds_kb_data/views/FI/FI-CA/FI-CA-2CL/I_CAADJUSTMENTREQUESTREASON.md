---
name: I_CAADJUSTMENTREQUESTREASON
description: "Caadjustmentrequestreason"
semantic_vi: "Cung cấp lý do yêu cầu điều chỉnh trong tài khoản hợp đồng phải thu và phải trả, được sử dụng khi truy vấn hoặc báo cáo về lý do yêu cầu điều chỉnh."
keywords:
  - "caadjustmentrequestreason"
  - "adjustment request"
  - "contract accounts receivable"
  - "contract accounts payable"
  - "lý do điều chỉnh"
  - "điều chỉnh tài khoản"
  - "sap cds view"
  - "fi-ca"
  - "finance"
  - "interface view"
semantic_en: "Exposes the reasons for adjustment requests in contract accounts receivable and payable, used when querying or reporting on why adjustments were requested."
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
# I_CAADJUSTMENTREQUESTREASON

**Caadjustmentrequestreason**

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
| `CAAdjustmentRequestReason` | ✓ | |  | `argrd` | `CHAR(2)` | Adjustment Request Reason |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CAAdjustmentRequestReasonT` | [0..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Adjustment Request Reason'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CAAdjustmentRequestReason',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAAdjustmentRequestReason
  as select from tfk069
  
  association [0..*] to I_CAAdjustmentRequestReasonT as _Text on $projection.CAAdjustmentRequestReason = _Text.CAAdjustmentRequestReason

{
      @ObjectModel.text.association: '_Text'
  key argrd as CAAdjustmentRequestReason,

      _Text
}
```
