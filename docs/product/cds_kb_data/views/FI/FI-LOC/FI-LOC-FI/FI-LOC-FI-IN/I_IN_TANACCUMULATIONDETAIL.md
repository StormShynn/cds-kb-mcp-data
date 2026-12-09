---
name: I_IN_TANACCUMULATIONDETAIL
description: "IN Tanaccumulationdetail"
app_component: FI-LOC-FI-IN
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
  - component:FI-LOC-FI-IN
  - lob:Finance
---
# I_IN_TANACCUMULATIONDETAIL

**IN Tanaccumulationdetail**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI-IN` |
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
| `CustomerSupplierAccount` | ✓ | |  | `accno` | `CHAR(10)` | Vendor/Customer Account Number |
| `WithholdingTaxType` | ✓ | |  | `witht` | `CHAR(2)` | Indicator for Withholding Tax Type |
| `WithholdingTaxCode` | ✓ | |  | `wt_withcd` | `CHAR(2)` | Withholding Tax Code |
| `TaxSection` | ✓ | |  | `secco` | `CHAR(4)` | Section Code |
| `ExemptionDateBegin` | ✓ | |  | `wt_date` | `DATS(8)` | Valid From |
| `FinancialAccountType` | ✓ | |  | `koart` | `CHAR(1)` | Account Type |
| `BusinessPartnerPanNumber` | ✓ | |  | `pan_no` | `CHAR(40)` | Permanent Account Number |
| `IN_AccumulationAmount` |  | |  | `acc_amt` | `CURR(23)` | Withholding Tax Base Amount (Local Currency) |
| `CompanyCodeCurrency` |  | |  | `cast (abap.cuky'INR' as fis_hwaer)` | `CUKY(5)` | Company Code Currency |

## Source Code

```abap
@AbapCatalog.viewEnhancementCategory: [#NONE]
@AccessControl.authorizationCheck: #MANDATORY
@AccessControl.personalData.blocking: #REQUIRED
@EndUserText.label: 'TAN Exemption Accumulation Detail'
@Metadata.ignorePropagatedAnnotations: true
@VDM.viewType: #BASIC
@ObjectModel.supportedCapabilities: [#SQL_DATA_SOURCE,
                                     #CDS_MODELING_DATA_SOURCE]
@ObjectModel.modelingPattern:#NONE
@ObjectModel.usageType:{
  serviceQuality: #A,
  sizeCategory: #L,
  dataClass: #TRANSACTIONAL
}

define view entity I_IN_TANAccumulationDetail

    as select from fiwtin_acc_exem
{
    key bukrs       as CompanyCode,
    key accno       as CustomerSupplierAccount,
    key witht       as WithholdingTaxType,
    key wt_withcd   as WithholdingTaxCode,
    key secco       as TaxSection,
    key wt_date     as ExemptionDateBegin,
    key koart       as FinancialAccountType,
    key pan_no      as BusinessPartnerPanNumber,
    @Semantics.amount.currencyCode: 'CompanyCodeCurrency'
    acc_amt         as IN_AccumulationAmount,
    @EndUserText.label: 'CompanyCodeCurrency'
    cast (abap.cuky'INR' as fis_hwaer) as CompanyCodeCurrency
}
```
