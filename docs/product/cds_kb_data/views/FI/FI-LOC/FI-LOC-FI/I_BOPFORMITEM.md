---
name: I_BOPFORMITEM
description: "Bopformitem"
semantic_vi: "View Bopformitem hiển thị dữ liệu kinh doanh liên quan đến các mục trong biểu mẫu của đối tượng kinh doanh, cung cấp truy cập vào các mục biểu mẫu cụ thể cho một quốc gia báo cáo đối tượng kinh doanh và biểu mẫu. Nó được sử dụng khi làm việc với đối tượng kinh doanh trong thành phần FI-LOC-FI."
keywords:
  - "business object"
  - "đối tượng kinh doanh"
  - "biểu mẫu"
  - "form item"
  - "fi-loc-fi"
  - "financial accounting"
  - "tài chính kế toán"
  - "bopform"
  - "bopformitem"
semantic_en: "The Bopformitem view exposes business data related to form items in a business object, providing access to specific form items for a given business object report country and form. It is used when working with business objects in the FI-LOC-FI component."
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
  - item-level
  - component:FI-LOC-FI
  - lob:Finance
---
# I_BOPFORMITEM

**Bopformitem**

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
| `_text` | | ✓ | | | | |
| `_BOPRptgCntry` | | ✓ | | | | |
| `_BOPForm` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_text` | `I_BOPFormItemText` | [0..*] |
| `_BOPRptgCntry` | `I_Country` | [0..1] |
| `_BOPForm` | `I_BOPForm` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Balance of Payments Form Item' 
@AbapCatalog.sqlViewName: 'IBOPITEM' 
@AbapCatalog.preserveKey: true
@AbapCatalog.compiler.compareFilter: true
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@Analytics.dataCategory: #DIMENSION
@AccessControl.authorizationCheck: #NOT_REQUIRED 
@ClientHandling: { type: #CLIENT_DEPENDENT, algorithm: #SESSION_VARIABLE }
@ObjectModel.usageType: { dataClass: #CUSTOMIZING, sizeCategory: #S, serviceQuality: #B }
@ObjectModel.representativeKey: 'BOPFormItem'
@AccessControl.personalData.blocking: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE,
                                     #CDS_MODELING_ASSOCIATION_TARGET]

define view I_BOPFormItem as

select from glo_t_bopitem
association [0..*] to I_BOPFormItemText as _text on $projection.BOPRptgCntry = _text.BOPRptgCntry and 
                                                    $projection.BOPForm      = _text.BOPForm and
                                                    $projection.BOPFormItem      = _text.BOPFormItem
association [0..1] to I_Country as _BOPRptgCntry on $projection.BOPRptgCntry = _BOPRptgCntry.Country  
association [0..1] to I_BOPForm as _BOPForm      on $projection.BOPRptgCntry = _BOPForm.BOPRptgCntry and 
                                                    $projection.BOPForm      = _BOPForm.BOPForm 

{
 
  @ObjectModel.foreignKey.association: '_BOPRptgCntry'  
  key country as BOPRptgCntry,
  @ObjectModel.foreignKey.association: '_BOPForm'    
  key form    as BOPForm,
  @ObjectModel.text.association: '_Text'
  key item    as BOPFormItem,   
  _BOPRptgCntry,
  _BOPForm,
  _text
   
}
```
