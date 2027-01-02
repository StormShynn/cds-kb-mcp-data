---
name: I_CABILLGPLNSTATUS
description: "Cabillgplnstatus"
semantic_vi: "Cung cấp trạng thái hiện tại của kế hoạch thanh toán khách hàng trong hệ thống lập hóa đơn FI-CA, cho phép người dùng xác định xem kế hoạch có đang hoạt động, đang chờ xử lý hay đã đóng lại."
keywords:
  - "billing plan"
  - "status"
  - "customer billing"
  - "fi-ca"
  - "invoice"
  - "plan status"
  - "trạng thái kế hoạch"
  - "hóa đơn khách hàng"
semantic_en: "Provides the current status of a customer billing plan in the FI-CA invoicing system, enabling users to determine whether a plan is active, pending, or closed."
app_component: FI-CA-INV-2CL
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
  - FI-CA-INV
  - interface-view
  - status
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGPLNSTATUS

**Cabillgplnstatus**

| Property | Value |
|---|---|
| App Component | `FI-CA-INV-2CL` |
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
| `CABillgPlnStatus` | ✓ | |  | `cast ( substring( dd07l.domvalue_l,1,1 ) as bip_status_kk preserving type)` | `CHAR(1)` | Status of Billing Plan |
| `_CABillgPlnStatusText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnStatusText` | `I_CABillgPlnStatusText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Status des Abrechnungsplans'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgPlnStatus',
  sapObjectNodeType.name: 'ContrAcctgBillingPlanStatus',
  supportedCapabilities: [
    #ANALYTICAL_DIMENSION,
    #CDS_MODELING_ASSOCIATION_TARGET,
    #CDS_MODELING_DATA_SOURCE,
    #EXTRACTION_DATA_SOURCE,
    #SQL_DATA_SOURCE
  ],
  usageType: {
    dataClass: #CUSTOMIZING,
    serviceQuality: #A,
    sizeCategory: #S
  }
}
@VDM.viewType: #BASIC
define view entity I_CABillgPlnStatus
  as select from dd07l

  association [1..*] to I_CABillgPlnStatusText as _CABillgPlnStatusText on $projection.CABillgPlnStatus = _CABillgPlnStatusText.CABillgPlnStatus
{
      @ObjectModel.text.association: '_CABillgPlnStatusText'
  key cast ( substring( dd07l.domvalue_l,1,1 ) as bip_status_kk preserving type) as CABillgPlnStatus,
      _CABillgPlnStatusText
}
where
      domname  = 'BIP_STATUS_KK'
  and as4local = 'A'
```
