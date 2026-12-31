---
name: I_BOPFORMITEMTEXT
description: "Bopformitemtext"
semantic_vi: "View Bopformitemtext cung cấp dữ liệu văn bản chi tiết cho các đối tượng kinh doanh, chẳng hạn như các mục trong biểu mẫu, trong lĩnh vực tài chính và kế toán. Nó được sử dụng để lấy dữ liệu văn bản mô tả cho các mục cụ thể trong một ngôn ngữ nhất định."
keywords:
  - "bopformitemtext"
  - "finance"
  - "accounting"
  - "form item"
  - "text data"
  - "language"
  - "item-level"
  - "fi-loc-fi"
  - "lob:finance"
semantic_en: "The Bopformitemtext view provides item-level text data for business objects, such as form items, in the finance and accounting domain. It is used to retrieve text descriptions for specific form items in a particular language."
app_component: FI-LOC-FI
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
  - FI-LOC
  - FI-LOC-FI
  - interface-view
  - text-view
  - text
  - item-level
  - component:FI-LOC-FI
  - lob:Finance
---
# I_BOPFORMITEMTEXT

**Bopformitemtext**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI` |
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
| `BOPRptgCntry` | ✓ | |  | `country` | `CHAR(3)` | Reporting Country/Region |
| `BOPForm` | ✓ | |  | `form` | `CHAR(6)` | Form |
| `BOPFormItem` | ✓ | |  | `item` | `CHAR(10)` | Form Item |
| `Language` | ✓ | |  | `langu` | `LANG(1)` | Language Key |
| `BOPFormItemDescription` |  | |  | `description` | `CHAR(60)` | Description |
| `_BOPRptgCntry` | | ✓ | | | | |
| `_BOPForm` | | ✓ | | | | |
| `_BOPFormItem` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BOPRptgCntry` | `I_Country` | [1..1] |
| `_BOPForm` | `I_BOPForm` | [1..1] |
| `_BOPFormItem` | `I_BOPFormItem` | [1..1] |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IBOPITEMT' 
@AbapCatalog.preserveKey: true
@AbapCatalog.compiler.compareFilter: true
@ObjectModel.dataCategory: #TEXT
@VDM.viewType: #BASIC
@Search.searchable: true
@AccessControl.authorizationCheck: #NOT_REQUIRED 
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.usageType: { dataClass: #CUSTOMIZING, sizeCategory: #S, serviceQuality: #B }
@ObjectModel.representativeKey: 'BOPFormItem'
@AccessControl.personalData.blocking: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE,
                                     #CDS_MODELING_ASSOCIATION_TARGET]
@EndUserText.label: 'Balance of Payments Form Item - Text'
define view I_BOPFormItemText
as select from glo_t_bopitem_t 
  association [1..1] to I_Country as _BOPRptgCntry on $projection.BOPRptgCntry = _BOPRptgCntry.Country  
  association [1..1] to I_BOPForm as _BOPForm on $projection.BOPRptgCntry = _BOPForm.BOPRptgCntry
                                                     and $projection.BOPForm = _BOPForm.BOPForm
  association [1..1] to I_BOPFormItem as _BOPFormItem on $projection.BOPRptgCntry = _BOPFormItem.BOPRptgCntry
                                                     and $projection.BOPForm = _BOPFormItem.BOPForm
                                                     and $projection.BOPFormItem = _BOPFormItem.BOPFormItem
 {
  @ObjectModel.foreignKey.association: '_BOPRptgCntry' 
  key country as BOPRptgCntry,  
  @ObjectModel.foreignKey.association: '_BOPForm'  
  key form    as BOPForm,
  key item    as BOPFormItem,
  @Semantics.language: true
  key langu as Language,
  @Semantics.text: true
  @Search.defaultSearchElement: true
  @Search.fuzzinessThreshold: 0.8
  @Search.ranking: #HIGH
      description as BOPFormItemDescription,
      _BOPFormItem,
      _BOPForm,
      _BOPRptgCntry
}
```
