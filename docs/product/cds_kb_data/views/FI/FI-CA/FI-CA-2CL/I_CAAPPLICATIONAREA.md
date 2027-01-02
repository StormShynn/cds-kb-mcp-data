---
name: I_CAAPPLICATIONAREA
description: "Caapplicationarea"
semantic_vi: "Cung cấp danh sách các vùng ứng dụng được sử dụng trong thành phần FI‑CA 2CL, chỉ ra những vùng đang hoạt động cho việc xử lý tài khoản khách hàng và kịch bản lập hóa đơn."
keywords:
  - "fi-ca"
  - "application area"
  - "billing"
  - "customer accounts"
  - "đơn vị ứng dụng"
  - "hoạt động"
  - "kịch bản lập hóa đơn"
  - "2cl"
  - "sap fi"
  - "financial accounting"
semantic_en: "Provides the list of application areas used in the FI‑CA 2CL component, indicating which areas are active for processing customer accounts and billing scenarios."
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
# I_CAAPPLICATIONAREA

**Caapplicationarea**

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
| `CAApplicationArea` | ✓ | |  | `applk` | `CHAR(1)` | Application Area |
| `CAApplicationAreaIsActive` |  | |  | `aktiv` | `CHAR(1)` | Application Area Is Active |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CAApplicationAreaText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@Analytics : { dataCategory: #DIMENSION, 
               dataExtraction.enabled: true }

@EndUserText.label: 'Application Area'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #ANALYTICAL_DIMENSION,
                representativeKey: 'CAApplicationArea',
                sapObjectNodeType.name: 'ContrAcctgApplicationArea',
                supportedCapabilities: [ #ANALYTICAL_DIMENSION, 
                                         #CDS_MODELING_ASSOCIATION_TARGET, 
                                         #CDS_MODELING_DATA_SOURCE,
                                         #EXTRACTION_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CAApplicationArea
  as select from tfk000

  association [1..*] to I_CAApplicationAreaText as _Text on $projection.CAApplicationArea = _Text.CAApplicationArea

{
  key applk as CAApplicationArea,
      
      @Semantics.booleanIndicator: true
      aktiv as CAApplicationAreaIsActive,
      
      _Text
}
```
