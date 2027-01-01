---
name: I_CABUSPARTINVOICEITEMSTATUS
description: "CABusiness PartnerINVOICEITEMSTATUS"
semantic_vi: "Cung cấp trạng thái của từng mục hoá đơn cho đối tác kinh doanh trong thành phần FI‑CA 2CL, dùng để theo dõi và báo cáo quá trình xử lý hoá đơn ở cấp độ mục."
keywords:
  - "invoice item"
  - "status"
  - "business partner"
  - "fi-ca"
  - "2cl"
  - "invoice processing"
  - "trạng thái hoá đơn"
  - "đối tác kinh doanh"
  - "fi-ca 2cl"
semantic_en: "Provides the status of individual invoice items for a business partner in the FI‑CA 2CL component, used to monitor and report on invoice processing at the item level."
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
  - business-partner
  - status
  - item-level
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSPARTINVOICEITEMSTATUS

**CABusiness PartnerINVOICEITEMSTATUS**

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
| `CABusPartnerInvoiceItemStatus` | ✓ | |  | `cast( left( dd07l.domvalue_l,2 ) as inv_item_status_dc_kk preserving type )` | `CHAR(2)` | Status of Item of an Invoice |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CABusPartInvoiceItemStatusT` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Partner Invoice Item Status'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CABusPartnerInvoiceItemStatus',
                sapObjectNodeType.name: 'ContrAcctgBusPrtnInvcItemSts',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusPartInvoiceItemStatus
  as select from dd07l
  
  association [1..*] to I_CABusPartInvoiceItemStatusT as _Text on $projection.CABusPartnerInvoiceItemStatus = _Text.CABusPartnerInvoiceItemStatus

{
      @ObjectModel.text.association: '_Text'
  key cast( left( dd07l.domvalue_l,2 ) as inv_item_status_dc_kk preserving type ) as CABusPartnerInvoiceItemStatus,

      //associations
      _Text

}
where
      domname  = 'INV_ITEM_STATUS_DC_KK'
  and as4local = 'A'
```
