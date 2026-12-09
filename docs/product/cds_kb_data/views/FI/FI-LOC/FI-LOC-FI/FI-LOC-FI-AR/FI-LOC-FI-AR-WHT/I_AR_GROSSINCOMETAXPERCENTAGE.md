---
name: I_AR_GROSSINCOMETAXPERCENTAGE
description: "AR Grossincometaxpercentage"
semantic_vi: "View AR Grossincometaxpercentage cung cấp tỷ lệ thuế cho thu nhập gross trong các khu vực và quốc gia khác nhau, dựa trên các mã hoạt động cụ thể. Nó được sử dụng để xác định tỷ lệ thuế cho các giao dịch thu nhập phải thu."
keywords:
  - "gross income tax rate"
  - "tỷ lệ thuế thu nhập gross"
  - "accounts receivable"
  - "thu nhập phải thu"
  - "tax rate"
  - "tỷ lệ thuế"
  - "fi-loc-fi-ar-wht"
  - "finance"
  - "tài chính"
  - "sap"
  - "fi"
  - "fi-loc"
semantic_en: "The AR Grossincometaxpercentage view provides tax rates for gross income in different regions and countries, based on specific activity codes. It is used to determine tax rates for accounts receivable transactions."
app_component: FI-LOC-FI-AR-WHT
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
  - tax
  - component:FI-LOC-FI-AR-WHT
  - lob:Finance
---
# I_AR_GROSSINCOMETAXPERCENTAGE

**AR Grossincometaxpercentage**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI-AR-WHT` |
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
| `Country` | ✓ | |  | `land1` | `CHAR(3)` | Country/Region Key |
| `Region` | ✓ | |  | `regio` | `CHAR(3)` | Region (State, Province, County) |
| `GrossIncomeTaxActivityCode` | ✓ | |  | `j_1agicd` | `CHAR(2)` | Activity Code for Gross Income Tax |
| `AR_ActivityCodeValidityAsText` | ✓ | |  | `cast( ( 99999999 - cast( j_1avaldat as abap.int4) ) as abap.char( 12 ) )` | `CHAR(12)` |  |
| `AR_ActivityCodeTaxRate` |  | |  | `j_1agiper` | `DEC(4)` | Gross Income Tax Rate |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#PROJECTION_LIST]
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'AR Gross Income Tax Percentage'
@VDM.viewType: #BASIC
@Metadata.ignorePropagatedAnnotations: true
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,
                                     #CDS_MODELING_DATA_SOURCE]
@ObjectModel.modelingPattern:#NONE
@AccessControl.personalData.blocking: #REQUIRED
@ObjectModel.usageType:{
  serviceQuality: #A,
  sizeCategory: #S,
  dataClass: #MIXED
}
define view entity I_AR_GrossIncomeTaxPercentage as select from j_1agiper
{
  key land1 as Country,
  key regio as Region,
  key j_1agicd as GrossIncomeTaxActivityCode,
  @EndUserText.label: 'Activity Code Validity'
  key cast( ( 99999999 - cast( j_1avaldat as abap.int4) ) as abap.char( 12 ) ) as AR_ActivityCodeValidityAsText,
  j_1agiper as AR_ActivityCodeTaxRate
}
```
