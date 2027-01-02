---
name: I_CABILLGPLNITMTYPETEXT
description: "Cabillgplnitmtypetext"
semantic_vi: "Cung cấp mô tả văn bản địa phương hóa cho loại mục kế hoạch thanh toán được sử dụng trong lập hoá đơn FI‑CA. Nó được truy vấn khi hiển thị hoặc in tên loại mục trong giao diện người dùng hoặc báo cáo."
keywords:
  - "billing plan"
  - "item type"
  - "text view"
  - "fi-ca"
  - "invoice"
  - "localized text"
  - "các mục kế hoạch thanh toán"
  - "định danh"
  - "hoá đơn"
  - "định dạng văn bản"
semantic_en: "Provides the localized text description for a billing plan item type used in FI‑CA invoicing. It is queried when displaying or printing item type names in the user interface or reports."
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
  - text-view
  - text
  - component:FI-CA-INV-2CL
  - lob:Finance
---
# I_CABILLGPLNITMTYPETEXT

**Cabillgplnitmtypetext**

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
| `CABillgPlnItmType` | ✓ | |  | `bipitemtype` | `CHAR(5)` | Billing Plan Item Type |
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `CABillgPlnItmTypeText` |  | |  | `cast( text as bipitemtype_txt_gfn_kk preserving type )` | `CHAR(50)` | Text for Billing Plan Item Type |
| `_CABillgPlnItmType` | | ✓ | | | | |
| `_Language` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_CABillgPlnItmType` | `I_CABillgPlnItmType` | [0..1] |
| `_Language` | `I_Language` | [0..1] |

## Source Code

```abap
@AccessControl.authorizationCheck: #NOT_REQUIRED
@Analytics.dataExtraction.enabled: true
@EndUserText.label: 'Art der Abrechnungsplanposition Texte'
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel: {
  dataCategory: #TEXT,
  modelingPattern: #LANGUAGE_DEPENDENT_TEXT,
  representativeKey: 'CABillgPlnItmType',
  sapObjectNodeType.name: 'ContrAcctgBillgPlnItemTypeText',
  supportedCapabilities: [
    #CDS_MODELING_ASSOCIATION_TARGET,
    #CDS_MODELING_DATA_SOURCE,
    #EXTRACTION_DATA_SOURCE,
    #LANGUAGE_DEPENDENT_TEXT,
    #SQL_DATA_SOURCE
  ],
  usageType: {
    dataClass: #CUSTOMIZING,
    serviceQuality: #A,
    sizeCategory: #S
  }
}
@VDM.viewType: #BASIC

define view entity I_CABillgPlnItmTypeText
  as select from tfk8213t
  association [0..1] to I_CABillgPlnItmType as _CABillgPlnItmType on $projection.CABillgPlnItmType = _CABillgPlnItmType.CABillgPlnItmType
  association [0..1] to I_Language          as _Language          on $projection.Language = _Language.Language
{
      @ObjectModel.foreignKey.association: '_CABillgPlnItmType'
  key tfk8213t.bipitemtype                                   as CABillgPlnItmType,
      @Semantics.language
      @ObjectModel.foreignKey.association: '_Language'
  key langu                                                  as Language,
      @Semantics.text
      cast( text as bipitemtype_txt_gfn_kk preserving type ) as CABillgPlnItmTypeText,

      _CABillgPlnItmType,
      _Language

}
```
