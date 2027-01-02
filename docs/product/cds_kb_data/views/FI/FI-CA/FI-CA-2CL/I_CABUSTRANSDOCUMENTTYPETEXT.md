---
name: I_CABUSTRANSDOCUMENTTYPETEXT
description: "Cabustransdocumenttypetext"
semantic_vi: "Cung cấp văn bản mô tả địa phương cho các loại tài liệu giao dịch doanh nghiệp tài khoản khách hàng trong FI‑CA, cho phép các ứng dụng hiển thị tên loại tài liệu phù hợp với ngôn ngữ của người dùng."
keywords:
  - "fi-ca"
  - "cabuustransdocumenttype"
  - "text view"
  - "loại tài liệu"
  - "địa phương hóa"
  - "định danh tài liệu"
  - "định danh giao dịch"
  - "định danh khách hàng"
semantic_en: "Provides the localized description text for customer account business transaction document types used in FI‑CA, enabling applications to display the appropriate document type name in the user’s language."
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
  - text-view
  - document
  - text
  - component:FI-CA-2CL
  - lob:Finance
---
# I_CABUSTRANSDOCUMENTTYPETEXT

**Cabustransdocumenttypetext**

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
| `CABusTransDocumentType` | ✓ | |  | `cast( left( dd07t.domvalue_l, 4 ) as evl_doctyp_kk preserving type )` | `CHAR(4)` | Business Transaction: Document Category |
| `Language` | ✓ | |  | `cast( ddlanguage as spras preserving type )` | `LANG(1)` | Language Key |
| `CABusTransDocumentTypeText` |  | |  | `cast( ddtext as evl_doctyp_text_kk preserving type )` | `CHAR(60)` | Description for Document Type of Business Transaction |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED

@EndUserText.label: 'Bus Transaction Document Type - Text'

@Metadata.ignorePropagatedAnnotations: true

@ObjectModel: { dataCategory: #TEXT,
                modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
                representativeKey: 'CABusTransDocumentType',
                supportedCapabilities: [ #CDS_MODELING_ASSOCIATION_TARGET,
                                         #CDS_MODELING_DATA_SOURCE,
                                         #LANGUAGE_DEPENDENT_TEXT,
                                         #SQL_DATA_SOURCE ],
                usageType: { dataClass: #CUSTOMIZING,
                             serviceQuality: #A,
                             sizeCategory: #S } }

@VDM.viewType: #BASIC

define view entity I_CABusTransDocumentTypeText
  as select from dd07t

  association [0..1] to I_Language as _Language on $projection.Language = _Language.Language

{
  key cast( left( dd07t.domvalue_l, 4 ) as evl_doctyp_kk preserving type ) as CABusTransDocumentType,

      @Semantics.language: true
      @ObjectModel.foreignKey.association: '_Language'
  key cast( ddlanguage as spras preserving type )                          as Language,

      @Semantics.text
      cast( ddtext as evl_doctyp_text_kk preserving type )                 as CABusTransDocumentTypeText,

      _Language
}
where
      domname  = 'EVL_DOCTYP_KK'
  and as4local = 'A'
```
