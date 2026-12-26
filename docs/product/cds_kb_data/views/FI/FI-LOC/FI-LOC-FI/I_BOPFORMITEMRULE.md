---
name: I_BOPFORMITEMRULE
description: "Bopformitemrule"
semantic_vi: "View Bopformitemrule hiển thị dữ liệu kinh doanh liên quan đến các quy tắc hình thức cho các biểu mẫu BOP (Business Object Processor), được sử dụng để định nghĩa quy tắc xử lý cấp mục cho các giao dịch tài chính."
keywords:
  - "bop"
  - "form item rule"
  - "financial transaction"
  - "đơn vị kinh doanh"
  - "quy tắc hình thức"
  - "biểu mẫu bop"
  - "giao dịch tài chính"
  - "fi-loc-fi"
  - "interface-view"
  - "item-level"
semantic_en: "The Bopformitemrule view exposes business data related to form item rules for BOP (Business Object Processor) forms, which are used to define item-level processing rules for financial transactions."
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
# I_BOPFORMITEMRULE

**Bopformitemrule**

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
| `BOPFormItemRule` | ✓ | |  | `rule_id` | `NUMC(4)` | Form Item Rule |
| `BOPChtAccts` |  | |  | `chartofaccounts` | `CHAR(4)` | Chart of Accounts |
| `BOPLowrBndryGLAcct` |  | |  | `account_from` | `CHAR(10)` | Account Interval Lower Limit |
| `BOPUprBndryGLAcct` |  | |  | `account_to` | `CHAR(10)` | Account Interval Upper Limit |
| `BOPTaxCode` |  | |  | `taxcode` | `CHAR(2)` | Tax on Sales/Purchases Code |
| `BOPAcctgDocType` |  | |  | `doctype` | `CHAR(2)` | Journal Entry Type |
| `BOPTriangularDealRelevancy` |  | |  | `boptriangulardealrelevancy` | `CHAR(1)` | BOP Triangular Deal Relevancy |
| `_BOPRptgCntry` | | ✓ | | | | |
| `_BOPForm` | | ✓ | | | | |
| `_BOPFormItem` | | ✓ | | | | |
| `_BOPTriangularDealRelevancy` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_BOPRptgCntry` | `I_Country` | [0..1] |
| `_BOPForm` | `I_BOPForm` | [0..1] |
| `_BOPFormItem` | `I_BOPFormItem` | [0..1] |
| `_BOPTriangularDealRelevancy` | `I_BOPTriangularDealRelevancy` | [0..1] |

## Source Code

```abap
@EndUserText.label: 'Balance of Payments Form Item Rule'
@AbapCatalog.preserveKey: true
@AbapCatalog.compiler.compareFilter: true 
@AbapCatalog.sqlViewName: 'IBOPRULE' 
@VDM.viewType: #BASIC
@VDM.lifecycle.contract.type: #PUBLIC_LOCAL_API
@Analytics.dataCategory: #DIMENSION
@AccessControl.authorizationCheck: #NOT_REQUIRED 
@ClientHandling: { type: #CLIENT_DEPENDENT, algorithm: #SESSION_VARIABLE }
@ObjectModel.usageType: { dataClass: #CUSTOMIZING, sizeCategory: #S, serviceQuality: #B }
@ObjectModel.representativeKey: 'BOPFormItemRule'
@AccessControl.personalData.blocking: #NOT_REQUIRED
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE,
                                     #CDS_MODELING_ASSOCIATION_TARGET]

define view I_BOPFormItemRule as

select from glo_t_boprule

association [0..1] to I_Country as _BOPRptgCntry    on $projection.BOPRptgCntry = _BOPRptgCntry.Country  
association [0..1] to I_BOPForm as _BOPForm         on $projection.BOPRptgCntry = _BOPForm.BOPRptgCntry and 
                                                       $projection.BOPForm      = _BOPForm.BOPForm 
association [0..1] to I_BOPFormItem as _BOPFormItem on $projection.BOPRptgCntry = _BOPFormItem.BOPRptgCntry and 
                                                       $projection.BOPForm      = _BOPFormItem.BOPForm and
                                                       $projection.BOPFormItem  = _BOPFormItem.BOPFormItem
association [0..1] to I_BOPTriangularDealRelevancy as _BOPTriangularDealRelevancy
                                                    on $projection.BOPTriangularDealRelevancy = _BOPTriangularDealRelevancy.BOPTriangularDealRelevancy                                                       
{
 
  @ObjectModel.foreignKey.association: '_BOPRptgCntry'  
  key country     as BOPRptgCntry,
  @ObjectModel.foreignKey.association: '_BOPForm'     
  key form        as BOPForm,
  @ObjectModel.foreignKey.association: '_BOPFormItem'     
  key item        as BOPFormItem,
  key rule_id     as BOPFormItemRule,

  chartofaccounts as BOPChtAccts,
  account_from    as BOPLowrBndryGLAcct,
  account_to      as BOPUprBndryGLAcct,
  taxcode         as BOPTaxCode,
  doctype         as BOPAcctgDocType,
  @ObjectModel.foreignKey.association: '_BOPTriangularDealRelevancy'  
  boptriangulardealrelevancy as BOPTriangularDealRelevancy,
      
  _BOPRptgCntry,
  _BOPForm,
  _BOPFormItem,
  _BOPTriangularDealRelevancy
      
}
```
