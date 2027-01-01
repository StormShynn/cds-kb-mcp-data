---
name: I_CABILLGLOCKEDFORINVCG
description: "Cabillglockedforinvcg"
semantic_vi: "Hiển thị các tài liệu lập hóa đơn đã bị khóa cho việc lập hóa đơn, dùng để xác định những hóa đơn không thể xử lý tiếp."
keywords:
  - "billing"
  - "invoice"
  - "locked"
  - "invoicing"
  - "cobilling"
  - "đơn lập hóa đơn"
  - "đã khóa"
  - "hóa đơn"
  - "sap fi-ca"
  - "fi-ca-inv"
semantic_en: "Shows billing documents that are locked for invoicing, used to determine which invoices cannot be processed further."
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
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGLOCKEDFORINVCG

**Cabillglockedforinvcg**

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
| `CABillgLockedForInvoicing` | ✓ | |  | `cast ( substring( dd07l.domvalue_l,1,1 ) as invlock_kk preserving type )` | `CHAR(1)` | Billing Document Is Locked for Invoicing |
| `_CABillgLockedForInvcgText` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgLockedForInvcgText` | `I_CABillgLockedForInvcgText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics: {
  dataCategory: #DIMENSION,
  dataExtraction.enabled: true,
  internalName: #LOCAL
}
@EndUserText.label: 'Abrechnungsbeleg Fakturierungssperre'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  modelingPattern: #ANALYTICAL_DIMENSION,
  representativeKey: 'CABillgLockedForInvoicing',
  sapObjectNodeType.name: 'ContrAcctgBillgDocInvcgLock',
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
define view entity I_CABillgLockedForInvcg
  as select from dd07l

  association [1..*] to I_CABillgLockedForInvcgText as _CABillgLockedForInvcgText on $projection.CABillgLockedForInvoicing = _CABillgLockedForInvcgText.CABillgLockedForInvoicing
{
      @ObjectModel.text.association: '_CABillgLockedForInvcgText'
  key cast ( substring( dd07l.domvalue_l,1,1 ) as invlock_kk preserving type ) as CABillgLockedForInvoicing,
      _CABillgLockedForInvcgText
}
where
      domname  = 'INVLOCK_KK'
  and as4local = 'A'
```
