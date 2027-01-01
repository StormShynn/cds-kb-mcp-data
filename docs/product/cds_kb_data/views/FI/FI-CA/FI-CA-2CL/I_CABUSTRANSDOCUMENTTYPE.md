---
name: I_CABUSTRANSDOCUMENTTYPE
description: "Cabustransdocumenttype"
semantic_vi: "Cung cấp danh sách các loại tài liệu cabustrans được sử dụng trong thành phần FI‑CA 2CL, cho phép người dùng tham chiếu các loại giao dịch hợp lệ khi tạo hoặc xử lý tài liệu cabustrans."
keywords:
  - "cabustrans"
  - "document type"
  - "fi-ca"
  - "2cl"
  - "transaction type"
  - "loại tài liệu"
  - "định danh"
  - "giá trị hợp lệ"
semantic_en: "Provides the list of cabustrans document types used in the FI‑CA 2CL component, enabling users to reference valid transaction types when creating or processing cabustrans documents."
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
  - document
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSTRANSDOCUMENTTYPE

**Cabustransdocumenttype**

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
| `CABusTransDocumentType` | ✓ | |  | `cast ( left( dd07l.domvalue_l, 4 ) as evl_doctyp_kk preserving type )` | `CHAR(4)` | Business Transaction: Document Category |
| `_Text` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Text` | `I_CABusTransDocumentTypeText` | [1..*] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Business Transaction Document Type'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { modelingPattern: #NONE,
                representativeKey: 'CABusTransDocumentType',
                sapObjectNodeType.name: 'ContrAcctgBusTransDocType',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusTransDocumentType
  as select from dd07l

  association [1..*] to I_CABusTransDocumentTypeText as _Text on $projection.CABusTransDocumentType = _Text.CABusTransDocumentType

{
      @ObjectModel.text.association: '_Text'
  key cast ( left( dd07l.domvalue_l, 4 ) as evl_doctyp_kk preserving type ) as CABusTransDocumentType,

      _Text
}
where
      domname  = 'EVL_DOCTYP_KK'
  and as4local = 'A'
```
