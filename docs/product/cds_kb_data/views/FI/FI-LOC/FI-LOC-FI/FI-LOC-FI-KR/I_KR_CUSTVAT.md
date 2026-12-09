---
name: I_KR_CUSTVAT
description: "KR Custvat"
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
  - component:FI-LOC-FI-KR
  - lob:Finance
---
# I_KR_CUSTVAT

**KR Custvat**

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
| `Customer` | ✓ | |  | `kunnr` | `CHAR(10)` | Customer Number |
| `TaxInvcNmbrValidityStartDate` | ✓ | |  | `datab` | `DATS(8)` | Valid-From Date |
| `TaxNumber1` |  | |  | `stcd1` | `CHAR(16)` | Tax Number 1 |
| `TaxNumber2` |  | |  | `stcd2` | `CHAR(11)` | Tax Number 2 |
| `BusinessType` |  | |  | `gestyp` | `CHAR(100)` | Type of Business |
| `IndustryType` |  | |  | `indtyp` | `CHAR(100)` | Type of Industry |
| `TaxInvoiceRepresentativeName` |  | |  | `repres` | `CHAR(100)` | Name of Representative |
| `CustomerBusinessPlace` |  | |  | `business_place` | `CHAR(4)` | Business Place in VAT for South Korean Customers |
| `ResponsibleDepartmentName1` |  | |  | `department_name` | `CHAR(100)` | Responsible Department Name for Electronic Tax Invoice |
| `ResponsibleDepartmentName2` |  | |  | `rdepname2` | `CHAR(100)` | Department of Person Responsible 2 |
| `ResponsiblePersonName1` |  | |  | `person_name` | `CHAR(100)` | Name of Person Responsible |
| `ResponsiblePersonName2` |  | |  | `rpername2` | `CHAR(100)` | Name of Person Responsible 2 |
| `ResponsiblePersonEmailAddress1` |  | |  | `person_email1` | `CHAR(100)` | Email Address of Person Responsible |
| `ResponsiblePersonEmailAddress2` |  | |  | `person_email2` | `CHAR(100)` | Email Address of Person Responsible 2 |
| `ResponsiblePersonPhoneNumber1` |  | |  | `person_phone1` | `CHAR(100)` | Telephone Number of Person Responsible |
| `ResponsiblePersonPhoneNumber2` |  | |  | `person_phone2` | `CHAR(100)` | Telephone Number of Person Responsible 2 |
| `CustomerIsSelfBilling` |  | |  | `selfbilling` | `CHAR(1)` | Self-Billing Customer |
| `CustomerIsMonthlyTaxInvcCust` |  | |  | `monthtax` | `CHAR(1)` | Monthly Tax Invoice Customer |

## Source Code

```abap
@AbapCatalog.sqlViewName: 'IKRCUSTVAT'
@AbapCatalog.compiler.compareFilter: true
@EndUserText.label: 'VAT registration by time'
@VDM.viewType: #BASIC
@ClientHandling.algorithm: #SESSION_VARIABLE
@AccessControl.authorizationCheck: #CHECK
@AbapCatalog.preserveKey:true
//@AccessControl.personalData.blocking: #REQUIRED   //CE2005
@AccessControl.personalData.blocking: #BLOCKED_DATA_INCLUDED   //CE2005
@ObjectModel.usageType.sizeCategory: #L
@ObjectModel.usageType.dataClass:  #MIXED
@ObjectModel.usageType.serviceQuality: #C
@Metadata.ignorePropagatedAnnotations:true
@ObjectModel.supportedCapabilities: 
   [  #SQL_DATA_SOURCE, #CDS_MODELING_DATA_SOURCE, #UI_PROVIDER_PROJECTION_SOURCE ]     //CE2011
define view I_KR_CustVAT
  as select from idkr_custvat
{
  key kunnr           as  Customer,
  key datab           as  TaxInvcNmbrValidityStartDate,
      stcd1           as  TaxNumber1,
      stcd2           as  TaxNumber2,
      @Consumption.valueHelpDefinition:[ 
          { entity:{ name: 'I_BusinessTypeVH', element: 'BusinessType'} } 
      ]
      gestyp          as  BusinessType,
      @Consumption.valueHelpDefinition:[ 
          { entity:{ name: 'I_IndustryTypeVH', element: 'IndustryType'} } 
      ]
      indtyp          as  IndustryType,
      repres          as  TaxInvoiceRepresentativeName,
      business_place  as  CustomerBusinessPlace,
      department_name as  ResponsibleDepartmentName1,
      rdepname2       as  ResponsibleDepartmentName2,
      person_name     as  ResponsiblePersonName1,
      rpername2       as  ResponsiblePersonName2,
      person_email1   as  ResponsiblePersonEmailAddress1,
      person_email2   as  ResponsiblePersonEmailAddress2,
      person_phone1   as  ResponsiblePersonPhoneNumber1,
      person_phone2   as  ResponsiblePersonPhoneNumber2,
      selfbilling     as  CustomerIsSelfBilling,
      monthtax        as  CustomerIsMonthlyTaxInvcCust
}
```
