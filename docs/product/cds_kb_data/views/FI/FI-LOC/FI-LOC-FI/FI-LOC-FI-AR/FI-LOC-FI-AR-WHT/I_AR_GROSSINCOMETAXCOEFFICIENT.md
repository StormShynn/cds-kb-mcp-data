---
name: I_AR_GROSSINCOMETAXCOEFFICIENT
description: "AR Grossincometaxcoefficient"
semantic_vi: "View AR Grossincometaxcoefficient cung cấp các hệ số thu nhập trước thuế cho từng công ty, năm tài chính, khu vực và loại phân phối thuế lao động. Nó được sử dụng để truy cập hệ số thuế cho mục đích kế toán."
keywords:
  - "gross income tax coefficient"
  - "ar grossincometaxcoefficient"
  - "company code"
  - "fiscal year"
  - "region"
  - "employment tax distribution type"
  - "tax coefficient"
  - "accounting"
  - "thu nhập trước thuế"
  - "hệ số thuế"
  - "mục đích kế toán"
semantic_en: "The AR Grossincometaxcoefficient view provides company-specific gross income tax coefficients for a given fiscal year, region, and employment tax distribution type. It is used to access tax coefficients for accounting purposes."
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
# I_AR_GROSSINCOMETAXCOEFFICIENT

**AR Grossincometaxcoefficient**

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
| `CompanyCode` | ✓ | |  | `bukrs` | `CHAR(4)` | Company Code |
| `FiscalYear` | ✓ | |  | `gjahr` | `NUMC(4)` | Fiscal Year |
| `Region` | ✓ | |  | `regio` | `CHAR(3)` | Region (State, Province, County) |
| `EmploymentTaxDistributionType` | ✓ | |  | `j_1adtyp` | `CHAR(2)` | Distribution Type for Employment Tax |
| `AR_GrossIncomeCoefficientRate` |  | |  | `j_1amacoef` | `DEC(6)` | Gross Income Tax coefficient |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#PROJECTION_LIST]
@AccessControl.authorizationCheck: #NOT_REQUIRED
@EndUserText.label: 'AR Gross Income Tax Coefficient'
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
define view entity I_AR_GrossIncomeTaxCoefficient as select from j_1amacof
{
    key bukrs as CompanyCode,
    key gjahr as FiscalYear,
    key regio as Region,
    key j_1adtyp as EmploymentTaxDistributionType,
    j_1amacoef as AR_GrossIncomeCoefficientRate
}
```
