---
name: I_KR_SUPPLIERVATINFORMATION
description: "KR Suppliervatinformation"
app_component: FI-LOC-FI-KR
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
  - supplier
  - component:FI-LOC-FI-KR
  - lob:Finance
  - bo:Supplier
---
# I_KR_SUPPLIERVATINFORMATION

**KR Suppliervatinformation**

| Property | Value |
|---|---|
| App Component | `FI-LOC-FI-KR` |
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
| `Supplier` | ✓ | |  | `lifnr` | `CHAR(10)` | Account Number of Supplier |
| `TaxInvcNmbrValidityStartDate` | ✓ | |  | `datab` | `DATS(8)` | Valid-From Date |
| `TaxNumber1` |  | |  | `stcd1` | `CHAR(16)` | Tax Number 1 |
| `TaxNumber2` |  | |  | `stcd2` | `CHAR(11)` | Tax Number 2 |
| `BusinessType` |  | |  | `gestyp` | `CHAR(100)` | Type of Business |
| `IndustryType` |  | |  | `indtyp` | `CHAR(100)` | Type of Industry |
| `TaxInvoiceRepresentativeName` |  | |  | `repres` | `CHAR(100)` | Name of Representative |
| `BusinessPlace` |  | |  | `business_place` | `CHAR(4)` | Business Place in VAT for South Korean Vendors |
| `ResponsibleDepartmentName` |  | |  | `department_name` | `CHAR(100)` | Department of Person Responsible |
| `ResponsiblePersonName` |  | |  | `person_name` | `CHAR(100)` | Name of Person Responsible |
| `ResponsiblePersonEmailAddress1` |  | |  | `person_email1` | `CHAR(100)` | Email Address of Person Responsible |
| `ResponsiblePersonEmailAddress2` |  | |  | `person_email2` | `CHAR(100)` | Email Address of Person Responsible 2 |
| `_I_Supplier` | | ✓ | | | | |

## Associations

| Alias | Target View | Cardinality |
|---|---|---|
| `_I_Supplier` | `I_Supplier` | [1..1] |

## Source Code

```abap
@EndUserText.label: 'KR Time-Dependent VAT Info for Supplier'    //CE2011
@AbapCatalog.sqlViewName: 'IKRSUPVATINFO'
@AbapCatalog.compiler.compareFilter: true
@AccessControl.authorizationCheck: #CHECK
@ObjectModel.usageType.serviceQuality: #D
@ObjectModel.usageType.dataClass:  #MIXED
@ObjectModel.usageType.sizeCategory: #L
@VDM.viewType: #BASIC
//@AccessControl.personalData.blocking: #REQUIRED
@AccessControl.personalData.blocking: #BLOCKED_DATA_EXCLUDED
@AbapCatalog.preserveKey:true
@Metadata.ignorePropagatedAnnotations:true 
@ClientHandling.algorithm: #SESSION_VARIABLE
@ObjectModel.supportedCapabilities: 
   [ #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE ]     //CE2011

@Consumption.dbHints: [ 'USE_HEX_PLAN' ]

define view I_KR_SupplierVATInformation
  as select from idkr_venvat
  association [1..1] to I_Supplier as _I_Supplier on idkr_venvat.lifnr = _I_Supplier.Supplier
{
  key lifnr           as Supplier,
  key datab           as TaxInvcNmbrValidityStartDate,
      stcd1           as TaxNumber1,
      stcd2           as TaxNumber2,
      gestyp          as BusinessType,
      indtyp          as IndustryType,
      repres          as TaxInvoiceRepresentativeName,
      business_place  as BusinessPlace,
      department_name as ResponsibleDepartmentName,
      person_name     as ResponsiblePersonName,
      person_email1   as ResponsiblePersonEmailAddress1,
      person_email2   as ResponsiblePersonEmailAddress2,
      _I_Supplier
}
```
